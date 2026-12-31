/**
 * app.js — Espace Pro SOPROCACAM COOP-CA.
 * Application logic: session, routing, data store, grids, forms,
 * dashboards, receipts, audit, account management, demo sandbox.
 * Comments in English per project rule; UI strings in French.
 */
(function () {
  'use strict';

  var API = 'api/espace-pro/endpoints/';

  /* ------------------------------------------------------------ utils */

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function el(html) {
    var t = document.createElement('template');
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  }
  function fmtNumber(v, decimals) {
    if (v === null || v === undefined || v === '' || !isFinite(v)) return '';
    return Number(v).toLocaleString('fr-FR', { minimumFractionDigits: 0, maximumFractionDigits: decimals == null ? 2 : decimals });
  }
  function fmtFCFA(v) {
    if (v === null || v === undefined || v === '' || !isFinite(v)) return '';
    return Math.round(Number(v)).toLocaleString('fr-FR', { maximumFractionDigits: 0 }) + ' FCFA';
  }
  function fmtPct(v) {
    if (v === null || v === undefined || v === '' || !isFinite(v)) return '';
    return (Number(v) * 100).toLocaleString('fr-FR', { maximumFractionDigits: 1 }) + ' %';
  }
  function fmtDate(iso) {
    if (!iso || typeof iso !== 'string') return '';
    var m = iso.match(/^(\d{4})-(\d{2})-(\d{2})/);
    return m ? m[3] + '/' + m[2] + '/' + m[1] : iso;
  }
  function isoFromInput(fr) {
    if (!fr) return null;
    var m = String(fr).match(/^(\d{1,2})[\/.](\d{1,2})[\/.](\d{4})$/);
    if (m) {
      return m[3] + '-' + m[2].padStart(2, '0') + '-' + m[1].padStart(2, '0');
    }
    if (/^\d{4}-\d{2}-\d{2}$/.test(fr)) return fr;
    return null;
  }
  function todayIso() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function deepCopy(o) { return JSON.parse(JSON.stringify(o)); }
  function uuid() {
    if (crypto.randomUUID) return crypto.randomUUID();
    return 'xxxxxxxx-xxxx-4xxx'.replace(/x/g, function () { return (Math.random() * 16 | 0).toString(16); });
  }

  /* --------------------------------------------------------- api client */

  var session = null; // {role,label,csrf,schemas}

  function api(endpoint, method, body) {
    var opts = { method: method || 'GET', headers: {} };
    if (body !== undefined) {
      opts.headers['Content-Type'] = 'application/json';
      opts.body = JSON.stringify(body);
    }
    if (session && method && method !== 'GET') {
      opts.headers['X-CSRF-Token'] = session.csrf;
    }
    return fetch(API + endpoint, opts).then(function (res) {
      return res.json().then(function (data) {
        if (res.status === 401 && endpoint !== 'session.php' && endpoint !== 'login.php') {
          onSessionExpired();
        }
        if (!res.ok) {
          var err = new Error(data.error || 'Erreur serveur');
          err.status = res.status;
          err.fields = data.fields;
          throw err;
        }
        return data;
      });
    });
  }

  function onSessionExpired() {
    if (!session) return;
    session = null;
    showLogin('Session expirée. Reconnectez-vous.');
  }

  /* ------------------------------------------------------------- state */

  var state = {
    mode: 'vierge',          // 'vierge' (real data) | 'demo' (sandbox)
    nav: 'qualite',
    tools: {},               // per tool runtime store
    schemas: null,
    readOnly: false
  };

  function toolState(tool) {
    if (!state.tools[tool]) {
      state.tools[tool] = {
        settings: null, settingsVersion: 0,
        sheets: {},          // sheet -> [{id,data,version}]
        loaded: false,
        sheet: null,         // current tab
        view: 'sheet'        // 'sheet' | 'settings' | 'dashboard'
      };
    }
    return state.tools[tool];
  }

  function isDemo() { return state.mode === 'demo'; }

  function sheetRows(tool, sheet) {
    return toolState(tool).sheets[sheet] || [];
  }

  /** Rows shaped for the calc engine: plain data objects. */
  function calcInput(tool) {
    var ts = toolState(tool);
    var sheets = {};
    Object.keys(ts.sheets).forEach(function (name) {
      sheets[name] = ts.sheets[name].map(function (r) { return r.data; });
    });
    return sheets;
  }

  function compute(tool) {
    var ts = toolState(tool);
    var sheets = calcInput(tool);
    if (tool === 'qualite') return EPCalc.computeQualite(ts.settings || {}, sheets);
    return EPCalc.computeAchats(ts.settings || {}, sheets);
  }

  /* ------------------------------------------------------- data loading */

  function loadTool(tool) {
    var ts = toolState(tool);
    if (isDemo()) {
      return fetch('espace-pro-assets/demo-' + tool + '.json')
        .then(function (r) { return r.json(); })
        .then(function (demo) {
          ts.settings = demo.settings;
          ts.settingsVersion = 0;
          ts.sheets = {};
          Object.keys(demo.sheets).forEach(function (name) {
            ts.sheets[name] = demo.sheets[name].map(function (row) {
              return { id: uuid(), data: deepCopy(row), version: 1 };
            });
          });
          // ensure every schema sheet exists even if empty in the demo file
          Object.keys(state.schemas[tool].sheets).forEach(function (name) {
            if (!ts.sheets[name]) ts.sheets[name] = [];
          });
          ts.loaded = true;
        });
    }
    var loads = [api('settings.php?tool=' + tool).then(function (res) {
      ts.settings = res.data;
      ts.settingsVersion = res.version;
    })];
    Object.keys(state.schemas[tool].sheets).forEach(function (name) {
      loads.push(api('rows.php?tool=' + tool + '&sheet=' + name).then(function (res) {
        ts.sheets[name] = res.rows;
      }));
    });
    return Promise.all(loads).then(function () { ts.loaded = true; });
  }

  /* ------------------------------------------------------- save status */

  var saveTimer = null;
  function saveStatus(msg, isError) {
    var n = document.getElementById('save-status');
    n.textContent = msg;
    n.classList.add('show');
    n.classList.toggle('error', !!isError);
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () { n.classList.remove('show'); }, 2600);
  }

  /* ------------------------------------------------------ row mutations */

  function nextLocalSequence(tool, sheet) {
    var def = state.schemas[tool].sheets[sheet];
    if (!def.sequence) return null;
    var max = 0;
    sheetRows(tool, sheet).forEach(function (r) {
      var m = String(r.data.numero || '').match(/(\d+)$/);
      if (m) max = Math.max(max, parseInt(m[1], 10));
    });
    return def.sequence.prefix + String(max + 1).padStart(def.sequence.pad, '0');
  }

  function createRow(tool, sheet, data) {
    if (isDemo()) {
      var row = { id: uuid(), data: deepCopy(data), version: 1 };
      if (state.schemas[tool].sheets[sheet].sequence) {
        row.data.numero = nextLocalSequence(tool, sheet);
      }
      toolState(tool).sheets[sheet].push(row);
      saveStatus('Ajouté (démonstration — non enregistré)');
      return Promise.resolve(row);
    }
    return api('rows.php', 'POST', { tool: tool, sheet: sheet, data: data }).then(function (res) {
      var row = { id: res.id, data: res.data, version: 1 };
      toolState(tool).sheets[sheet].push(row);
      saveStatus('Enregistré ✓');
      return row;
    });
  }

  function updateRow(tool, sheet, row, data) {
    if (isDemo()) {
      Object.keys(data).forEach(function (k) { row.data[k] = data[k]; });
      row.version++;
      saveStatus('Modifié (démonstration — non enregistré)');
      return Promise.resolve(row);
    }
    return api('rows.php', 'PUT', { id: row.id, tool: tool, sheet: sheet, data: data, version: row.version }).then(function (res) {
      row.data = res.data;
      row.version++;
      saveStatus('Enregistré ✓');
      return row;
    });
  }

  function deleteRow(tool, sheet, row) {
    if (isDemo()) {
      var arr = toolState(tool).sheets[sheet];
      arr.splice(arr.indexOf(row), 1);
      saveStatus('Supprimé (démonstration — non enregistré)');
      return Promise.resolve();
    }
    return api('rows.php', 'DELETE', { id: row.id, tool: tool, sheet: sheet, version: row.version }).then(function () {
      var arr = toolState(tool).sheets[sheet];
      arr.splice(arr.indexOf(row), 1);
      saveStatus('Supprimé ✓');
    });
  }

  /* ------------------------------------------------------------ rendering */

  var main = null;

  function render() {
    main = document.getElementById('main');
    if (state.nav === 'audit') return renderAudit();
    if (state.nav === 'comptes') return renderComptes();
    renderTool(state.nav);
  }

  function renderTool(tool) {
    var ts = toolState(tool);
    if (!ts.loaded) {
      main.innerHTML = '<p>Chargement…</p>';
      loadTool(tool).then(render).catch(function (e) {
        main.innerHTML = '<p class="login-error">' + esc(e.message) + '</p>';
      });
      return;
    }
    var schema = state.schemas[tool];
    var sheets = schema.sheets;
    if (!ts.sheet) ts.sheet = Object.keys(sheets).sort(function (a, b) { return sheets[a].order - sheets[b].order; })[0];

    var tabs = Object.keys(sheets).sort(function (a, b) { return sheets[a].order - sheets[b].order; })
      .map(function (name) {
        var active = ts.view === 'sheet' && ts.sheet === name;
        return '<button type="button" class="sheet-tab" data-sheet="' + name + '"' + (active ? ' aria-current="page"' : '') + '>' + esc(sheets[name].label) + '</button>';
      }).join('');
    tabs += '<button type="button" class="sheet-tab" data-view="dashboard"' + (ts.view === 'dashboard' ? ' aria-current="page"' : '') + '>Tableau de bord</button>';
    tabs += '<button type="button" class="sheet-tab" data-view="settings"' + (ts.view === 'settings' ? ' aria-current="page"' : '') + '>Paramètres</button>';

    main.innerHTML =
      '<div class="tool-header"><h2>' + esc(schema.label) + '</h2><span class="spacer"></span>' +
      (ts.view === 'sheet' && !state.readOnly ? '<button type="button" class="btn btn-primary" id="btn-add-row">+ Ajouter une ligne</button>' : '') +
      '</div>' +
      '<div class="sheet-tabs">' + tabs + '</div>' +
      '<div id="tool-content"></div>';

    main.querySelectorAll('.sheet-tab').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (btn.dataset.sheet) { ts.sheet = btn.dataset.sheet; ts.view = 'sheet'; }
        else { ts.view = btn.dataset.view; }
        render();
      });
    });
    var addBtn = document.getElementById('btn-add-row');
    if (addBtn) addBtn.addEventListener('click', function () { openRowForm(tool, ts.sheet, null); });

    var content = document.getElementById('tool-content');
    if (ts.view === 'settings') renderSettings(tool, content);
    else if (ts.view === 'dashboard') renderDashboard(tool, content);
    else renderGrid(tool, ts.sheet, content);
  }

  /* -------------------------------------------------------------- grid */

  function ctlClass(v) {
    if (v === 'OK' || v === 'Accepté' || v === 'Payée' || v === 'Soldé' || v === 'Qualifié') return 'ctl-ok';
    if (v === '' || v == null) return '';
    if (v === 'À compléter' || v === 'À contrôler' || v === 'À géolocaliser' || v === 'Partielle' || v === 'Non payée' || v === 'À payer' || v === 'Avance en cours' || v === 'En attente') return 'ctl-warn';
    return 'ctl-err';
  }

  function displayValue(field, v) {
    if (v === null || v === undefined || v === '') return '';
    switch (field.type) {
      case 'integer': return fmtNumber(v, 0);
      case 'number': return fmtNumber(v, 2);
      case 'percent': return fmtPct(v);
      case 'date': return fmtDate(v);
      default: return String(v);
    }
  }

  function renderGrid(tool, sheet, container) {
    var def = state.schemas[tool].sheets[sheet];
    var rows = sheetRows(tool, sheet);
    var computed = compute(tool)[sheet] || [];

    // index computed rows parallel to stored rows (same order)
    var headInput = def.fields.filter(function (f) { return f.input; });
    var headComputed = def.fields.filter(function (f) { return !f.input; });

    var html = '<div class="grid-wrap"><table class="grid"><thead><tr>';
    headInput.forEach(function (f) {
      html += '<th' + (f.help ? ' title="' + esc(f.help) + '"' : '') + '>' + esc(f.label) + '</th>';
    });
    headComputed.forEach(function (f) {
      html += '<th class="computed"' + (f.help ? ' title="' + esc(f.help) + '"' : '') + '>' + esc(f.label) + '</th>';
    });
    if (!state.readOnly || (tool === 'achats' && sheet === 'pesees')) html += '<th class="no-print"></th>';
    html += '</tr></thead><tbody>';

    if (!rows.length) {
      html += '<tr><td colspan="60"><div class="grid-empty">Aucune ligne. ' +
        (state.readOnly ? '' : 'Cliquez sur « + Ajouter une ligne » pour commencer.') + '</div></td></tr>';
    }

    rows.forEach(function (row, i) {
      var comp = computed[i] || {};
      html += '<tr data-idx="' + i + '">';
      headInput.forEach(function (f) {
        var v = row.data[f.key];
        var cls = (f.type === 'integer' || f.type === 'number') ? ' class="num"' : '';
        html += '<td' + cls + '>' + esc(displayValue(f, v)) + '</td>';
      });
      headComputed.forEach(function (f) {
        var v = comp[f.key];
        var cls = 'computed';
        if (f.type === 'integer' || f.type === 'number') cls += ' num';
        if (f.key === 'controle' || f.key === 'statut' || f.key === 'decision_entree' || f.key === 'controle_gps') cls += ' ' + ctlClass(v);
        var cell = esc(displayValue(f, v));
        if (f.key === 'carte' && v) cell = '<a href="' + esc(v) + '" target="_blank" rel="noopener">Voir sur la carte</a>';
        html += '<td class="' + cls + '">' + cell + '</td>';
      });
      if (!state.readOnly || (tool === 'achats' && sheet === 'pesees')) {
        html += '<td class="no-print"><span class="row-actions">';
        if (tool === 'achats' && sheet === 'pesees') {
          html += '<button type="button" class="btn" data-act="recu" data-idx="' + i + '">Reçu</button>';
        }
        if (!state.readOnly) {
          html += '<button type="button" class="btn" data-act="edit" data-idx="' + i + '">Modifier</button>' +
                  '<button type="button" class="btn btn-danger" data-act="del" data-idx="' + i + '">Suppr.</button>';
        }
        html += '</span></td>';
      }
      html += '</tr>';
    });
    html += '</tbody></table></div>';
    container.innerHTML = html;

    container.querySelectorAll('[data-act]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var row = rows[Number(btn.dataset.idx)];
        if (btn.dataset.act === 'edit') openRowForm(tool, sheet, row);
        else if (btn.dataset.act === 'del') confirmDelete(tool, sheet, row);
        else if (btn.dataset.act === 'recu') openReceipt(tool, row);
      });
    });
  }

  /* ---------------------------------------------------------- row form */

  function openModal(html) {
    var root = document.getElementById('modal-root');
    root.innerHTML = '<div class="modal" role="dialog" aria-modal="true">' + html + '</div>';
    root.hidden = false;
    return root.firstElementChild;
  }
  function closeModal() {
    var root = document.getElementById('modal-root');
    root.hidden = true;
    root.innerHTML = '';
  }

  function fieldInputHtml(f, value, lists) {
    var v = value == null ? '' : value;
    var common = ' id="ff-' + f.key + '" data-key="' + f.key + '"';
    if (f.type === 'select') {
      var opts = resolveList(f, lists);
      var h = '<select' + common + '><option value=""></option>';
      opts.forEach(function (o) {
        h += '<option value="' + esc(o) + '"' + (String(o) === String(v) ? ' selected' : '') + '>' + esc(o) + '</option>';
      });
      return h + '</select>';
    }
    if (f.type === 'yesno') {
      return '<select' + common + '><option value=""></option>' +
        '<option' + (v === 'Oui' ? ' selected' : '') + '>Oui</option>' +
        '<option' + (v === 'Non' ? ' selected' : '') + '>Non</option></select>';
    }
    if (f.type === 'date') {
      return '<input' + common + ' type="date" value="' + esc(v) + '">';
    }
    if (f.type === 'number' || f.type === 'integer' || f.type === 'percent') {
      return '<input' + common + ' type="number" step="any" inputmode="decimal" value="' + esc(v === '' ? '' : v) + '">';
    }
    return '<input' + common + ' type="text" maxlength="500" value="' + esc(v) + '">';
  }

  function resolveList(f, settings) {
    if (Array.isArray(f.list)) return f.list;
    var lists = (settings && settings.lists) || {};
    var vals = lists[f.list] || [];
    if (f.list === 'moyens_paiement') return vals.map(function (m) { return m.nom; });
    return vals;
  }

  /** Reference lists: refs to other sheets (codes) become select options. */
  function refOptions(tool, f) {
    if (!f.ref) return null;
    var rows = sheetRows(tool, f.ref.sheet);
    return rows.map(function (r) { return r.data[f.ref.key]; }).filter(Boolean);
  }

  function openRowForm(tool, sheet, row) {
    var def = state.schemas[tool].sheets[sheet];
    var ts = toolState(tool);
    var isNew = !row;
    var data = isNew ? {} : deepCopy(row.data);

    var html = '<button type="button" class="btn btn-quiet modal-close" data-close>✕</button>' +
      '<h3>' + (isNew ? 'Ajouter — ' : 'Modifier — ') + esc(def.label) + '</h3>' +
      '<form id="row-form"><div class="form-grid">';

    def.fields.forEach(function (f) {
      if (!f.input) return;
      var v = data[f.key];
      if (f.key === 'date' && isNew) v = todayIso();
      var span = (f.type === 'text' && (f.key.indexOf('observation') >= 0 || f.key === 'libelle' || f.key === 'motif_observation' || f.key === 'acheteur')) ? ' full' : '';
      html += '<div class="field' + span + '">' +
        '<label for="ff-' + f.key + '">' + esc(f.label) + (f.required ? ' *' : '') + '</label>';
      if (f.ref) {
        var opts = refOptions(tool, f) || [];
        html += '<select id="ff-' + f.key + '" data-key="' + f.key + '"' + (f.optional_ref ? '' : '') + '><option value=""></option>' +
          opts.map(function (o) { return '<option value="' + esc(o) + '"' + (String(o) === String(v) ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') +
          '</select>';
      } else {
        html += fieldInputHtml(f, v, ts.settings);
      }
      if (f.help) html += '<p class="help-text">' + esc(f.help) + '</p>';
      html += '<p class="err" data-err="' + f.key + '" hidden></p></div>';
    });

    html += '</div>' +
      '<div class="modal-actions">' +
      '<button type="button" class="btn" data-close>Annuler</button>' +
      '<button type="submit" class="btn btn-primary">' + (isNew ? 'Ajouter' : 'Enregistrer') + '</button>' +
      '</div></form>';

    var modal = openModal(html);
    modal.querySelectorAll('[data-close]').forEach(function (b) { b.addEventListener('click', closeModal); });

    modal.querySelector('#row-form').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var out = {};
      var clientErrors = {};
      def.fields.forEach(function (f) {
        if (!f.input) return;
        var input = modal.querySelector('[data-key="' + f.key + '"]');
        if (!input) return;
        var raw = input.value.trim();
        if (raw === '') { out[f.key] = null; return; }
        if (f.type === 'number' || f.type === 'integer' || f.type === 'percent') {
          var n = Number(String(raw).replace(',', '.'));
          if (!isFinite(n)) { clientErrors[f.key] = 'Nombre attendu'; return; }
          out[f.key] = n;
        } else if (f.type === 'date') {
          out[f.key] = /^\d{4}-\d{2}-\d{2}$/.test(raw) ? raw : isoFromInput(raw);
          if (!out[f.key]) clientErrors[f.key] = 'Date invalide';
        } else {
          out[f.key] = raw;
        }
      });

      modal.querySelectorAll('[data-err]').forEach(function (p) { p.hidden = true; });
      modal.querySelectorAll('[aria-invalid]').forEach(function (i) { i.removeAttribute('aria-invalid'); });

      function showErrors(fields) {
        Object.keys(fields).forEach(function (k) {
          var p = modal.querySelector('[data-err="' + k + '"]');
          var inp = modal.querySelector('[data-key="' + k + '"]');
          if (p) { p.textContent = fields[k]; p.hidden = false; }
          if (inp) inp.setAttribute('aria-invalid', 'true');
        });
        saveStatus('Validation : vérifiez les champs signalés', true);
      }

      if (Object.keys(clientErrors).length) { showErrors(clientErrors); return; }

      var req = isNew ? createRow(tool, sheet, out) : updateRow(tool, sheet, row, out);
      req.then(function () {
        closeModal();
        render();
      }).catch(function (e) {
        if (e.fields) showErrors(e.fields);
        else saveStatus(e.message, true);
        if (e.status === 409) { closeModal(); render(); }
      });
    });
  }

  function confirmDelete(tool, sheet, row) {
    var label = row.data.code || row.data.numero || row.data.n_lot || 'cette ligne';
    var modal = openModal(
      '<h3>Supprimer</h3><p>Supprimer <strong>' + esc(label) + '</strong> ? La ligne est marquée comme supprimée et reste traceable dans le journal.</p>' +
      '<div class="modal-actions"><button type="button" class="btn" data-close>Annuler</button>' +
      '<button type="button" class="btn btn-danger" id="confirm-del">Supprimer</button></div>'
    );
    modal.querySelector('[data-close]').addEventListener('click', closeModal);
    modal.querySelector('#confirm-del').addEventListener('click', function () {
      deleteRow(tool, sheet, row).then(function () {
        closeModal();
        render();
      }).catch(function (e) { saveStatus(e.message, true); closeModal(); });
    });
  }

  /* ---------------------------------------------------------- settings */

  function renderSettings(tool, container) {
    var ts = toolState(tool);
    var s = ts.settings;
    var html = '';

    function textInput(path, label, value) {
      return '<div class="field"><label>' + esc(label) + '</label>' +
        '<input type="text" data-set="' + path + '" value="' + esc(value || '') + '"' + (state.readOnly ? ' disabled' : '') + '></div>';
    }
    function numInput(path, label, value, step) {
      return '<div class="field"><label>' + esc(label) + '</label>' +
        '<input type="number" step="' + (step || 'any') + '" data-set="' + path + '" value="' + (value == null ? '' : value) + '"' + (state.readOnly ? ' disabled' : '') + '></div>';
    }
    function listEditor(path, label, arr) {
      return '<div class="field full"><label>' + esc(label) + ' <small>(une valeur par ligne)</small></label>' +
        '<textarea rows="5" data-list="' + path + '"' + (state.readOnly ? ' disabled' : '') + '>' + esc((arr || []).join('\n')) + '</textarea></div>';
    }

    html += '<form id="settings-form">';
    html += '<div class="panel"><h3>Ma structure</h3><div class="form-grid">';
    var idn = s.identity || {};
    var idLabels = tool === 'qualite'
      ? [['structure', 'Nom de la structure'], ['responsable', 'Responsable'], ['ville', 'Ville'], ['adresse', 'Adresse'], ['telephone', 'Téléphone'], ['email', 'E-mail'], ['site', 'Site web'], ['niu', 'NIU'], ['rccm', 'N° RCCM'], ['campagne', 'Campagne en cours'], ['monnaie', 'Monnaie']]
      : [['structure', 'Nom de la structure'], ['responsable', 'Responsable'], ['ville', 'Ville'], ['telephone', 'Téléphone'], ['rccm', 'N° RCCM'], ['exercice', 'Exercice (année)'], ['monnaie', 'Monnaie'], ['agrement', "N° d'agrément acheteur"], ['nif', 'NIF / IFU'], ['mention_recu', 'Mention en bas du reçu']];
    idLabels.forEach(function (pair) {
      html += textInput('identity.' + pair[0], pair[1], idn[pair[0]]);
    });
    html += '</div></div>';

    if (tool === 'qualite') {
      var th = s.thresholds || {};
      html += '<div class="panel"><h3>Seuils de qualité et de marge</h3><div class="form-grid">';
      html += numInput('thresholds.score_qualifie', 'Score minimum « Qualifié » (0–1)', th.score_qualifie, '0.01');
      html += numInput('thresholds.score_a_completer', 'Score minimum « À compléter » (0–1)', th.score_a_completer, '0.01');
      html += numInput('thresholds.humidite_cacao', 'Humidité maximale cacao (%)', th.humidite_cacao, '0.1');
      html += numInput('thresholds.humidite_cafe', 'Humidité maximale café (%)', th.humidite_cafe, '0.1');
      html += numInput('thresholds.marge_min', 'Marge minimale souhaitée (0–1)', th.marge_min, '0.01');
      html += '</div></div>';
      html += '<div class="panel"><h3>Prix de vente de référence (FCFA/kg)</h3><div class="form-grid">';
      var pr = s.prix_reference || {};
      Object.keys(pr).forEach(function (prod) {
        html += numInput('prix_reference.' + prod, prod, pr[prod], '1');
      });
      html += '</div><p class="help-text">À mettre à jour à chaque campagne. Sert au calcul des marges.</p></div>';
      html += '<div class="panel"><h3>Listes</h3><div class="form-grid">';
      var ql = (s.lists || {});
      [['cultures', 'Cultures'], ['zones', 'Zones / villages'], ['statuts_fonciers', 'Statuts fonciers'], ['activites', 'Activités du journal'], ['unites', 'Unités'], ['grades', 'Grades'], ['categories_couts', 'Catégories de coûts'], ['certifications', 'Certifications']]
        .forEach(function (pair) { html += listEditor('lists.' + pair[0], pair[1], ql[pair[0]]); });
      html += '</div></div>';
    } else {
      var ob = s.objectifs || {};
      html += '<div class="panel"><h3>Objectifs &amp; seuils</h3><div class="form-grid">';
      html += numInput('objectifs.objectif_achat_kg', "Objectif d'achat du mois (kg)", ob.objectif_achat_kg, '1');
      html += numInput('objectifs.plafond_avance', "Plafond d'avance par producteur (FCFA)", ob.plafond_avance, '1');
      html += numInput('objectifs.seuil_reste_pisteur', 'Seuil de reste à justifier par pisteur (FCFA)', ob.seuil_reste_pisteur, '1');
      html += numInput('objectifs.taux_tva', 'Taux de TVA (ex. 0.1925, vide si non applicable)', ob.taux_tva, '0.0001');
      html += '</div></div>';
      html += '<div class="panel"><h3>Produits &amp; prix plancher (FCFA/kg)</h3><div id="plancher-rows"></div>' +
        (state.readOnly ? '' : '<button type="button" class="btn" id="add-plancher">+ Ajouter un produit</button>') +
        '<p class="help-text">Prix annoncé pour la campagne. Vide = pas de contrôle.</p></div>';
      html += '<div class="panel"><h3>Moyens de paiement</h3><div id="mp-rows"></div>' +
        (state.readOnly ? '' : '<button type="button" class="btn" id="add-mp">+ Ajouter un moyen</button>') +
        '<p class="help-text">Le type « Mobile Money » alimente la part Mobile Money du tableau de bord.</p></div>';
      html += '<div class="panel"><h3>Listes</h3><div class="form-grid">';
      var al = (s.lists || {});
      [['pisteurs', 'Pisteurs (collecteurs bord-champ)'], ['motifs_avance', "Motifs d'avance"], ['categories_charges', 'Catégories de charges']]
        .forEach(function (pair) { html += listEditor('lists.' + pair[0], pair[1], al[pair[0]]); });
      html += '</div></div>';
    }

    if (!state.readOnly) {
      html += '<div class="modal-actions"><button type="submit" class="btn btn-primary">Enregistrer les paramètres</button></div>';
    }
    html += '</form>';
    container.innerHTML = html;

    if (tool === 'achats') {
      renderPlancherRows(container, s);
      renderMpRows(container, s);
      var ap = container.querySelector('#add-plancher');
      if (ap) ap.addEventListener('click', function () {
        s.prix_plancher = s.prix_plancher || {};
        s.prix_plancher['Produit ' + (Object.keys(s.prix_plancher).length + 1)] = null;
        renderPlancherRows(container, s);
      });
      var am = container.querySelector('#add-mp');
      if (am) am.addEventListener('click', function () {
        s.lists.moyens_paiement = s.lists.moyens_paiement || [];
        s.lists.moyens_paiement.push({ nom: '', type: 'Espèces' });
        renderMpRows(container, s);
      });
    }

    var form = container.querySelector('#settings-form');
    if (form) form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      saveSettings(tool, container);
    });
  }

  function renderPlancherRows(container, s) {
    var host = container.querySelector('#plancher-rows');
    if (!host) return;
    var entries = Object.entries(s.prix_plancher || {});
    var html = '<div class="form-grid">';
    entries.forEach(function (pair, i) {
      html += '<div class="field"><label>Produit</label><input type="text" data-plancher-key="' + i + '" value="' + esc(pair[0]) + '"' + (state.readOnly ? ' disabled' : '') + '></div>' +
        '<div class="field"><label>Prix plancher</label><input type="number" step="1" data-plancher-val="' + i + '" value="' + (pair[1] == null ? '' : pair[1]) + '"' + (state.readOnly ? ' disabled' : '') + '></div>';
    });
    host.innerHTML = html + '</div>';
  }

  function renderMpRows(container, s) {
    var host = container.querySelector('#mp-rows');
    if (!host) return;
    var arr = (s.lists && s.lists.moyens_paiement) || [];
    var types = ['Espèces', 'Mobile Money', 'Carte / Banque'];
    var html = '<div class="form-grid">';
    arr.forEach(function (m, i) {
      html += '<div class="field"><label>Nom</label><input type="text" data-mp-nom="' + i + '" value="' + esc(m.nom) + '"' + (state.readOnly ? ' disabled' : '') + '></div>' +
        '<div class="field"><label>Type</label><select data-mp-type="' + i + '"' + (state.readOnly ? ' disabled' : '') + '>' +
        types.map(function (t) { return '<option' + (t === m.type ? ' selected' : '') + '>' + t + '</option>'; }).join('') + '</select></div>';
    });
    host.innerHTML = html + '</div>';
  }

  function saveSettings(tool, container) {
    var ts = toolState(tool);
    var s = deepCopy(ts.settings);

    container.querySelectorAll('[data-set]').forEach(function (inp) {
      var path = inp.dataset.set.split('.');
      var target = s;
      for (var i = 0; i < path.length - 1; i++) {
        target[path[i]] = target[path[i]] || {};
        target = target[path[i]];
      }
      var val = inp.value.trim();
      if (inp.type === 'number') {
        val = val === '' ? null : Number(val.replace(',', '.'));
      }
      target[path[path.length - 1]] = val === '' ? (inp.type === 'number' ? null : '') : val;
    });
    container.querySelectorAll('[data-list]').forEach(function (ta) {
      var path = ta.dataset.list.split('.');
      var target = s;
      for (var i = 0; i < path.length - 1; i++) {
        target[path[i]] = target[path[i]] || {};
        target = target[path[i]];
      }
      target[path[path.length - 1]] = ta.value.split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
    });
    if (tool === 'achats') {
      var pk = {}, keys = [], vals = [];
      container.querySelectorAll('[data-plancher-key]').forEach(function (inp) { keys[Number(inp.dataset.plancherKey)] = inp.value.trim(); });
      container.querySelectorAll('[data-plancher-val]').forEach(function (inp) { vals[Number(inp.dataset.plancherVal)] = inp.value; });
      keys.forEach(function (k, i) {
        if (!k) return;
        pk[k] = vals[i] === '' || vals[i] == null ? null : Number(String(vals[i]).replace(',', '.'));
      });
      s.prix_plancher = pk;
      s.lists = s.lists || {};
      s.lists.produits = Object.keys(pk);
      var mp = [];
      var noms = [], types = [];
      container.querySelectorAll('[data-mp-nom]').forEach(function (inp) { noms[Number(inp.dataset.mpNom)] = inp.value.trim(); });
      container.querySelectorAll('[data-mp-type]').forEach(function (inp) { types[Number(inp.dataset.mpType)] = inp.value; });
      noms.forEach(function (n, i) { if (n) mp.push({ nom: n, type: types[i] || 'Espèces' }); });
      s.lists.moyens_paiement = mp;
    }

    if (isDemo()) {
      ts.settings = s;
      saveStatus('Paramètres modifiés (démonstration — non enregistré)');
      render();
      return;
    }
    api('settings.php', 'PUT', { tool: tool, data: s, version: ts.settingsVersion }).then(function () {
      ts.settings = s;
      ts.settingsVersion++;
      saveStatus('Paramètres enregistrés ✓');
      render();
    }).catch(function (e) {
      saveStatus(e.message, true);
      if (e.status === 409) loadTool(tool).then(render);
    });
  }

  /* --------------------------------------------------------- dashboard */

  function renderDashboard(tool, container) {
    if (tool === 'qualite') return renderDashboardQualite(container);
    renderDashboardAchats(container);
  }

  function renderDashboardQualite(container) {
    var c = compute('qualite');
    var prods = c.producteurs.filter(function (p) { return p.code; });
    var qualifie = prods.filter(function (p) { return p.statut === 'Qualifié'; }).length;
    var completer = prods.filter(function (p) { return p.statut === 'À compléter'; }).length;
    var nonQualifie = prods.filter(function (p) { return p.statut === 'Non qualifié'; }).length;
    var parcelles = c.parcelles.filter(function (p) { return p.code; });
    var geo = parcelles.filter(function (p) { return p.controle_gps === 'OK'; }).length;
    var livr = c.livraisons.filter(function (l) { return l.n_lot; });
    var kg = livr.reduce(function (t, l) { return t + (Number(l.poids_net_kg) || 0); }, 0);
    var acceptes = livr.filter(function (l) { return l.decision_entree === 'Accepté'; }).length;
    var refuses = livr.filter(function (l) { return String(l.decision_entree).indexOf('Refus') === 0; }).length;
    var montant = livr.reduce(function (t, l) { return t + (Number(l.montant_fcfa) || 0); }, 0);
    var couts = c.couts.reduce(function (t, x) { return t + (Number(x.montant_fcfa) || 0); }, 0);

    function card(label, value, sub, alert) {
      return '<div class="card' + (alert ? ' alert' : '') + '"><div class="kpi-label">' + esc(label) + '</div>' +
        '<div class="kpi-value">' + esc(value) + '</div>' + (sub ? '<div class="kpi-sub">' + esc(sub) + '</div>' : '') + '</div>';
    }
    container.innerHTML = '<div class="cards">' +
      card('Producteurs suivis', prods.length, qualifie + ' qualifiés · ' + completer + ' à compléter · ' + nonQualifie + ' non qualifiés') +
      card('Taux de qualification', prods.length ? fmtPct(qualifie / prods.length) : '—') +
      card('Parcelles', parcelles.length, geo + ' géolocalisées OK') +
      card('Kg nets livrés', fmtNumber(kg, 1), livr.length + ' livraisons') +
      card('Livraisons acceptées', acceptes, refuses + ' refusées', refuses > 0) +
      card('Montant des achats', fmtFCFA(montant)) +
      card('Coûts enregistrés', fmtFCFA(couts)) +
      '</div>' +
      '<div class="panel"><h3>Statut des producteurs</h3>' + qualifieTable(c) + '</div>';
  }

  function qualifieTable(c) {
    var rows = c.producteurs.filter(function (p) { return p.code; });
    if (!rows.length) return '<p class="help-text">Aucun producteur.</p>';
    var html = '<div class="grid-wrap"><table class="grid"><thead><tr><th>Code</th><th>Producteur</th><th>Score</th><th>Statut</th><th class="num">Kg livrés</th><th class="num">Parcelles</th></tr></thead><tbody>';
    rows.forEach(function (p) {
      html += '<tr><td>' + esc(p.code) + '</td><td>' + esc(p.nom_prenoms) + '</td><td>' + fmtPct(p.score) + '</td>' +
        '<td class="' + ctlClass(p.statut) + '">' + esc(p.statut) + '</td>' +
        '<td class="num">' + fmtNumber(p.kg_livres, 1) + '</td><td class="num">' + (p.nb_parcelles || 0) + '</td></tr>';
    });
    return html + '</tbody></table></div>';
  }

  function renderDashboardAchats(container) {
    var ts = toolState('achats');
    var ex = (ts.settings.identity || {}).exercice;
    var now = new Date();
    var year = Number(ex) || now.getFullYear();
    var month = now.getMonth() + 1;
    if (!ts.dashYear) { ts.dashYear = year; ts.dashMonth = month; }

    var years = [];
    for (var y = year - 2; y <= year + 2; y++) years.push(y);
    var months = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];

    var html = '<div class="period-bar no-print">' +
      '<div class="field"><label>Mois</label><select id="dash-month">' +
      months.map(function (m, i) { return '<option value="' + (i + 1) + '"' + (i + 1 === ts.dashMonth ? ' selected' : '') + '>' + m + '</option>'; }).join('') +
      '</select></div>' +
      '<div class="field"><label>Année</label><select id="dash-year">' +
      years.map(function (y) { return '<option' + (y === ts.dashYear ? ' selected' : '') + '>' + y + '</option>'; }).join('') +
      '</select></div>' +
      '<button type="button" class="btn" id="dash-print">Imprimer</button>' +
      '</div><div id="dash-content"></div>';
    container.innerHTML = html;

    container.querySelector('#dash-month').addEventListener('change', function (e) { ts.dashMonth = Number(e.target.value); drawDash(); });
    container.querySelector('#dash-year').addEventListener('change', function (e) { ts.dashYear = Number(e.target.value); drawDash(); });
    container.querySelector('#dash-print').addEventListener('click', function () { window.print(); });

    function drawDash() {
      var mm = String(ts.dashMonth).padStart(2, '0');
      var start = ts.dashYear + '-' + mm + '-01';
      var endDay = new Date(ts.dashYear, ts.dashMonth, 0).getDate();
      var end = ts.dashYear + '-' + mm + '-' + String(endDay).padStart(2, '0');
      var c = compute('achats');
      var d = EPCalc.dashboardAchats(ts.settings, c, start, end);

      function card(label, value, sub, alert) {
        return '<div class="card' + (alert ? ' alert' : '') + '"><div class="kpi-label">' + esc(label) + '</div>' +
          '<div class="kpi-value">' + esc(value) + '</div>' + (sub ? '<div class="kpi-sub">' + esc(sub) + '</div>' : '') + '</div>';
      }
      var prog = d.progression != null ? fmtPct(d.progression) : '—';
      var html = '<h3>Période : ' + months[ts.dashMonth - 1] + ' ' + ts.dashYear + '</h3><div class="cards">' +
        card('Kg achetés', fmtNumber(d.kg_achetes, 1), d.objectif_kg ? 'Objectif : ' + fmtNumber(d.objectif_kg, 0) + ' kg' : '') +
        card('Progression objectif', prog) +
        card('Montant des achats', fmtFCFA(d.montant_achats)) +
        card('Payé aux producteurs', fmtFCFA(d.paye_producteurs)) +
        card('Reste à payer', fmtFCFA(d.reste_a_payer), '', d.reste_a_payer > 0) +
        card('Avances accordées', fmtFCFA(d.avances_accordees)) +
        card('Kg vendus', fmtNumber(d.kg_vendus, 1), 'Stock : ' + fmtNumber(d.stock_kg, 1) + ' kg') +
        card('Chiffre d’affaires TTC', fmtFCFA(d.ca_ttc)) +
        card('Marge brute', fmtFCFA(d.marge_brute)) +
        card('Charges', fmtFCFA(d.total_charges)) +
        card('Résultat net', fmtFCFA(d.resultat_net), '', d.resultat_net < 0) +
        card('Part Mobile Money', d.part_mobile_money != null ? fmtPct(d.part_mobile_money) : '—') +
        card('Pesées', d.nb_pesees, d.nb_producteurs_actifs + ' producteurs actifs') +
        '</div>';

      if (d.objectif_kg) {
        var pct = Math.min(100, Math.round(100 * d.kg_achetes / d.objectif_kg));
        html += '<div class="panel"><h3>Progression vers l’objectif</h3><div class="progressbar"><div style="width:' + pct + '%"></div></div>' +
          '<p class="help-text">' + fmtNumber(d.kg_achetes, 0) + ' kg sur ' + fmtNumber(d.objectif_kg, 0) + ' kg</p></div>';
      }

      html += '<div class="panel"><h3>Trésorerie des pisteurs</h3>';
      if (!d.pisteurs.length) {
        html += '<p class="help-text">Aucun mouvement de fonds sur la période.</p>';
      } else {
        html += '<div class="grid-wrap"><table class="grid"><thead><tr><th>Pisteur</th><th class="num">Fonds remis</th><th class="num">Restitué</th><th class="num">Payé aux producteurs</th><th class="num">Reste à justifier</th></tr></thead><tbody>';
        d.pisteurs.forEach(function (p) {
          html += '<tr><td>' + esc(p.pisteur) + '</td><td class="num">' + fmtFCFA(p.remis) + '</td><td class="num">' + fmtFCFA(p.restitue) + '</td><td class="num">' + fmtFCFA(p.paye) + '</td>' +
            '<td class="num ' + (p.alerte ? 'ctl-err' : '') + '">' + fmtFCFA(p.reste) + (p.alerte ? ' ⚠' : '') + '</td></tr>';
        });
        html += '</tbody></table></div>';
      }
      html += '</div>';
      document.getElementById('dash-content').innerHTML = html;
    }
    drawDash();
  }

  /* ------------------------------------------------------------ receipt */

  function openReceipt(tool, row) {
    var ts = toolState(tool);
    var c = compute('achats');
    var rows = sheetRows(tool, 'pesees');
    var idx = rows.indexOf(row);
    var pe = c.pesees[idx];
    if (!pe) return;

    var paiements = [];
    c.paiements.forEach(function (p, i) {
      if (p.n_pesee === pe.numero) paiements.push(p);
    });

    var idn = ts.settings.identity || {};
    var html = '<button type="button" class="btn btn-quiet modal-close" data-close>✕</button>' +
      '<h3>Reçu producteur — ' + esc(pe.numero) + '</h3>' +
      '<p class="help-text">Le reçu est imprimé en deux exemplaires (producteur + souche coopérative), format A4.</p>' +
      '<div class="modal-actions" style="justify-content:flex-start">' +
      '<button type="button" class="btn btn-primary" id="print-recu">Imprimer le reçu</button>' +
      '<button type="button" class="btn" data-close>Fermer</button></div>' +
      '<div class="panel" style="margin-top:1rem"><h3>Aperçu</h3>' + receiptPreview(ts, pe, paiements, idn) + '</div>';

    var modal = openModal(html);
    modal.querySelectorAll('[data-close]').forEach(function (b) { b.addEventListener('click', closeModal); });
    modal.querySelector('#print-recu').addEventListener('click', function () {
      printReceipt(ts, pe, paiements, idn);
    });
  }

  function receiptPreview(ts, pe, paiements, idn) {
    var html = '<table class="grid"><tbody>' +
      '<tr><td>Producteur</td><td><strong>' + esc(pe.producteur) + '</strong> (' + esc(pe.code_producteur) + ')</td></tr>' +
      '<tr><td>Date</td><td>' + esc(fmtDate(pe.date)) + '</td></tr>' +
      '<tr><td>Produit</td><td>' + esc(pe.produit) + '</td></tr>' +
      '<tr><td>Poids net</td><td>' + fmtNumber(pe.poids_net, 1) + ' kg</td></tr>' +
      '<tr><td>Prix</td><td>' + fmtFCFA(pe.prix_paye) + '/kg</td></tr>' +
      '<tr><td>Montant dû</td><td><strong>' + fmtFCFA(pe.montant_du) + '</strong></td></tr>' +
      '<tr><td>Réglé</td><td>' + fmtFCFA(pe.regle) + '</td></tr>' +
      '<tr><td>Reste à payer</td><td><strong>' + fmtFCFA(pe.reste_a_payer) + '</strong></td></tr>' +
      '</tbody></table>';
    return html;
  }

  function printReceipt(ts, pe, paiements, idn) {
    var old = document.querySelector('.receipt-sheet');
    if (old) old.remove();
    var sheet = document.createElement('div');
    sheet.className = 'receipt-sheet active';

    function copy(label) {
      var lines = '';
      paiements.forEach(function (p) {
        lines += '<tr><td>' + esc(fmtDate(p.date)) + '</td><td>' + esc(p.numero) + '</td><td>' + esc(p.mode_paiement || '') + '</td>' +
          '<td style="text-align:right">' + fmtFCFA((Number(p.montant_paye) || 0)) + '</td>' +
          '<td style="text-align:right">' + fmtFCFA((Number(p.retenue_avance) || 0)) + '</td></tr>';
      });
      if (!lines) lines = '<tr><td colspan="5" style="text-align:center">Aucun règlement enregistré à ce jour</td></tr>';
      return '<div class="receipt-copy">' +
        '<div class="receipt-copy-label">' + esc(label) + '</div>' +
        '<div class="receipt-head"><div class="org">' + esc(idn.structure || 'SOPROCACAM COOP-CA') + '</div>' +
        '<div>' + esc([idn.ville, idn.telephone].filter(Boolean).join(' — ')) + '</div>' +
        '<div>' + esc([idn.rccm ? 'RCCM : ' + idn.rccm : '', idn.nif ? 'NIF : ' + idn.nif : ''].filter(Boolean).join(' — ')) + '</div></div>' +
        '<h2>REÇU PRODUCTEUR</h2>' +
        '<div class="receipt-meta"><span>Pesée : <strong>' + esc(pe.numero) + '</strong></span><span>Date : ' + esc(fmtDate(pe.date)) + '</span></div>' +
        '<div class="receipt-meta"><span>Producteur : <strong>' + esc(pe.producteur) + '</strong></span><span>Code : ' + esc(pe.code_producteur) + '</span></div>' +
        '<table class="receipt-lines"><thead><tr><th>Désignation</th><th>Quantité</th><th>Prix unitaire</th><th>Montant</th></tr></thead><tbody>' +
        '<tr><td>' + esc(pe.produit) + ' — achat bord-champ</td><td>' + fmtNumber(pe.poids_net, 1) + ' kg</td><td>' + fmtFCFA(pe.prix_paye) + '/kg</td><td style="text-align:right">' + fmtFCFA(pe.montant_du) + '</td></tr>' +
        '</tbody></table>' +
        '<table class="receipt-lines"><thead><tr><th>Date</th><th>N° règlement</th><th>Mode</th><th>Payé</th><th>Retenue avance</th></tr></thead><tbody>' + lines + '</tbody></table>' +
        '<div class="receipt-total">Montant dû : ' + fmtFCFA(pe.montant_du) + ' — Réglé : ' + fmtFCFA(pe.regle) + ' — Reste : ' + fmtFCFA(pe.reste_a_payer) + '</div>' +
        '<div class="receipt-sign"><div>Le producteur</div><div>Le pisteur / la coopérative</div></div>' +
        '<div class="receipt-foot">' + esc(idn.mention_recu || 'Reçu interne, ne vaut pas facture') + '</div>' +
        '</div>';
    }

    sheet.innerHTML = copy('Exemplaire producteur') + copy('Souche — coopérative');
    document.body.appendChild(sheet);
    window.print();
  }

  /* -------------------------------------------------------------- audit */

  function renderAudit() {
    main.innerHTML = '<div class="tool-header"><h2>Journal d’audit</h2><span class="spacer"></span>' +
      '<select id="audit-tool"><option value="">Tous les outils</option><option value="qualite">Qualité</option><option value="achats">Achats</option></select>' +
      '</div><div id="audit-content"><p>Chargement…</p></div>';

    function load() {
      var tool = document.getElementById('audit-tool').value;
      var q = tool ? '?tool=' + tool + '&limit=100' : '?limit=100';
      api('audit.php' + q).then(function (res) {
        var html;
        if (!res.entries.length) {
          html = '<p class="help-text">Aucune entrée pour le moment.</p>';
        } else {
          html = '<div class="grid-wrap"><table class="grid audit-table"><thead><tr>' +
            '<th>Date</th><th>Compte</th><th>Action</th><th>Outil</th><th>Feuille</th><th>Détails</th></tr></thead><tbody>';
          res.entries.forEach(function (e) {
            var details = '';
            if (e.changes) {
              details = Object.keys(e.changes).map(function (k) {
                if (k === '*') return 'création';
                var ch = e.changes[k];
                return esc(k) + ' : ' + esc(ch.from == null ? '∅' : ch.from) + ' → ' + esc(ch.to == null ? '∅' : ch.to);
              }).join('<br>');
            }
            html += '<tr><td>' + esc(e.created_at) + '</td><td>' + esc(e.actor_label) + '</td><td>' + esc(e.action) + '</td>' +
              '<td>' + esc(e.tool || '') + '</td><td>' + esc(e.sheet || '') + '</td><td>' + (details || '—') + '</td></tr>';
          });
          html += '</tbody></table></div>';
        }
        document.getElementById('audit-content').innerHTML = html;
      }).catch(function (e) {
        document.getElementById('audit-content').innerHTML = '<p class="login-error">' + esc(e.message) + '</p>';
      });
    }
    document.getElementById('audit-tool').addEventListener('change', load);
    load();
  }

  /* ------------------------------------------------------ comptes admin */

  function renderComptes() {
    main.innerHTML = '<div class="tool-header"><h2>Comptes d’accès</h2><span class="spacer"></span>' +
      '<button type="button" class="btn btn-primary" id="btn-new-code">+ Nouveau code</button></div>' +
      '<div id="codes-content"><p>Chargement…</p></div>';

    document.getElementById('btn-new-code').addEventListener('click', newCodeForm);
    loadCodes();
  }

  function loadCodes() {
    api('codes.php').then(function (res) {
      var html = '<div class="grid-wrap"><table class="grid"><thead><tr>' +
        '<th>Nom</th><th>Rôle</th><th>Statut</th><th>Expiration</th><th>Dernière utilisation</th><th></th></tr></thead><tbody>';
      res.codes.forEach(function (c) {
        html += '<tr><td>' + esc(c.label) + '</td><td>' + esc(c.role) + '</td>' +
          '<td>' + (c.active ? '<span class="badge ok">actif</span>' : '<span class="badge err">désactivé</span>') + '</td>' +
          '<td>' + esc(c.expires_at ? fmtDate(c.expires_at.substring(0, 10)) : '—') + '</td>' +
          '<td>' + esc(c.last_used_at || 'jamais') + '</td>' +
          '<td><span class="row-actions">' +
          '<button type="button" class="btn" data-reset="' + c.id + '">Régénérer</button>' +
          '<button type="button" class="btn ' + (c.active ? 'btn-danger' : '') + '" data-toggle="' + c.id + '" data-active="' + c.active + '">' + (c.active ? 'Désactiver' : 'Réactiver') + '</button>' +
          '</span></td></tr>';
      });
      html += '</tbody></table></div>';
      document.getElementById('codes-content').innerHTML = html;

      document.querySelectorAll('[data-reset]').forEach(function (b) {
        b.addEventListener('click', function () { resetCode(b.dataset.reset); });
      });
      document.querySelectorAll('[data-toggle]').forEach(function (b) {
        b.addEventListener('click', function () {
          api('codes.php', 'PUT', { id: b.dataset.toggle, active: b.dataset.active === '1' ? false : true })
            .then(loadCodes).catch(function (e) { saveStatus(e.message, true); });
        });
      });
    });
  }

  function showCodeOnce(code) {
    var modal = openModal(
      '<h3>Code généré</h3>' +
      '<p>Notez ce code maintenant : <strong>il ne sera plus jamais affiché</strong>.</p>' +
      '<p style="font-size:1.5rem;text-align:center;letter-spacing:.15em;font-weight:bold">' + esc(code) + '</p>' +
      '<div class="modal-actions"><button type="button" class="btn btn-primary" data-close>J’ai noté le code</button></div>'
    );
    modal.querySelector('[data-close]').addEventListener('click', closeModal);
  }

  function newCodeForm() {
    var modal = openModal(
      '<button type="button" class="btn btn-quiet modal-close" data-close>✕</button>' +
      '<h3>Nouveau code d’accès</h3><form id="code-form"><div class="form-grid">' +
      '<div class="field full"><label>Nom du compte *</label><input type="text" id="cf-label" required maxlength="120" placeholder="ex. Direction, Agent terrain Bafia"></div>' +
      '<div class="field"><label>Rôle</label><select id="cf-role">' +
      '<option value="editeur">Éditeur — saisie et modification</option>' +
      '<option value="lecteur">Lecteur — consultation seule</option>' +
      '<option value="admin">Administrateur — tout + gestion des comptes</option></select></div>' +
      '<div class="field"><label>Expiration (optionnel)</label><input type="date" id="cf-exp"></div>' +
      '</div><div class="modal-actions"><button type="button" class="btn" data-close>Annuler</button>' +
      '<button type="submit" class="btn btn-primary">Générer le code</button></div></form>'
    );
    modal.querySelectorAll('[data-close]').forEach(function (b) { b.addEventListener('click', closeModal); });
    modal.querySelector('#code-form').addEventListener('submit', function (ev) {
      ev.preventDefault();
      api('codes.php', 'POST', {
        label: document.getElementById('cf-label').value.trim(),
        role: document.getElementById('cf-role').value,
        expires_at: document.getElementById('cf-exp').value || null
      }).then(function (res) {
        closeModal();
        showCodeOnce(res.code);
        loadCodes();
      }).catch(function (e) { saveStatus(e.message, true); });
    });
  }

  function resetCode(id) {
    var modal = openModal(
      '<h3>Régénérer le code</h3><p>L’ancien code cessera de fonctionner immédiatement et les sessions ouvertes seront fermées. Continuer ?</p>' +
      '<div class="modal-actions"><button type="button" class="btn" data-close>Annuler</button>' +
      '<button type="button" class="btn btn-danger" id="confirm-reset">Régénérer</button></div>'
    );
    modal.querySelector('[data-close]').addEventListener('click', closeModal);
    modal.querySelector('#confirm-reset').addEventListener('click', function () {
      api('codes.php', 'POST', { action: 'reset', id: id }).then(function (res) {
        closeModal();
        showCodeOnce(res.code);
        loadCodes();
      }).catch(function (e) { saveStatus(e.message, true); closeModal(); });
    });
  }

  /* -------------------------------------------------------------- guide */

  function openGuide() {
    var html = '<button type="button" class="btn btn-quiet modal-close" data-close>✕</button>' +
      '<h3>Guide d’utilisation</h3>' +
      '<div style="max-height:60vh;overflow-y:auto">' +
      '<h4>1. Les deux modes</h3>' +
      '<p><strong>Données réelles</strong> : vos saisies sont enregistrées automatiquement sur le serveur de la coopérative. ' +
      '<strong>Démonstration</strong> : un jeu de données fictif pour vous entraîner — rien n’est enregistré, vous pouvez tout essayer sans risque.</p>' +
      '<h4>2. Saisir</h4>' +
      '<p>Dans chaque feuille, cliquez sur « + Ajouter une ligne ». Les champs marqués * sont obligatoires. ' +
      'Les colonnes en italique grisé sont calculées automatiquement : vous ne les remplissez jamais.</p>' +
      '<h4>3. Les contrôles</h4>' +
      '<p>La colonne « Contrôle » vérifie chaque ligne : <span class="badge ok">OK</span> tout est bon, ' +
      '<span class="badge warn">À compléter</span> il manque des informations, ' +
      '<span class="badge err">rouge</span> il y a une erreur à corriger. ' +
      'Seules les lignes « OK » comptent dans les totaux et le tableau de bord.</p>' +
      '<h4>4. Numérotation</h4>' +
      '<p>Pesées (PE-0001…), règlements (RG-0001…), avances, fonds, ventes et charges sont numérotés automatiquement. Ne modifiez jamais ces numéros.</p>' +
      '<h4>5. Reçu producteur</h4>' +
      '<p>Dans Achats → Pesées, le bouton « Reçu » imprime le reçu en deux exemplaires : un pour le producteur, une souche pour la coopérative.</p>' +
      '<h4>6. Paramètres</h4>' +
      '<p>Avant la première saisie, complétez les Paramètres : votre structure, les prix, les listes (zones, pisteurs…). Les listes alimentent les menus déroulants.</p>' +
      '<h4>7. Rôles</h4>' +
      '<p><strong>Lecteur</strong> : consulte tout, ne modifie rien. <strong>Éditeur</strong> : saisit et modifie. <strong>Administrateur</strong> : gère aussi les codes d’accès.</p>' +
      '<h4>8. Journal</h4>' +
      '<p>Chaque création, modification et suppression est journalisée avec le nom du compte, la date et le détail des changements.</p>' +
      '</div>' +
      '<div class="modal-actions"><button type="button" class="btn btn-primary" data-close>Fermer</button></div>';
    var modal = openModal(html);
    modal.querySelectorAll('[data-close]').forEach(function (b) { b.addEventListener('click', closeModal); });
  }

  /* --------------------------------------------------------- login wall */

  function showLogin(errorMsg) {
    document.getElementById('app').hidden = true;
    var wall = document.getElementById('login-wall');
    wall.hidden = false;
    if (errorMsg) {
      var e = document.getElementById('login-error');
      e.textContent = errorMsg;
      e.hidden = false;
    }
    var input = document.getElementById('login-code');
    if (input) { input.value = ''; input.focus(); }
  }

  function showApp() {
    document.getElementById('login-wall').hidden = true;
    document.getElementById('app').hidden = false;
  }

  /* -------------------------------------------------------------- boot */

  function applyMode() {
    document.getElementById('demo-banner').hidden = !isDemo();
    document.getElementById('mode-vierge').classList.toggle('active', !isDemo());
    document.getElementById('mode-demo').classList.toggle('active', isDemo());
  }

  function bindChrome() {
    document.querySelectorAll('.nav-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.nav = btn.dataset.nav;
        document.querySelectorAll('.nav-btn').forEach(function (b) {
          if (b.dataset.nav === state.nav) b.setAttribute('aria-current', 'page');
          else b.removeAttribute('aria-current');
        });
        render();
      });
    });
    document.getElementById('mode-vierge').addEventListener('click', function () {
      if (state.mode === 'vierge') return;
      state.mode = 'vierge';
      state.tools = {};
      applyMode();
      render();
    });
    document.getElementById('mode-demo').addEventListener('click', function () {
      if (state.mode === 'demo') return;
      state.mode = 'demo';
      state.tools = {};
      applyMode();
      render();
    });
    document.getElementById('btn-logout').addEventListener('click', function () {
      api('logout.php', 'POST', {}).finally(function () {
        session = null;
        state.tools = {};
        showLogin();
      });
    });
    document.getElementById('btn-guide').addEventListener('click', openGuide);

    document.getElementById('login-form').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var btn = document.getElementById('login-submit');
      var errBox = document.getElementById('login-error');
      errBox.hidden = true;
      btn.disabled = true;
      api('login.php', 'POST', { code: document.getElementById('login-code').value })
        .then(function (res) {
          return bootstrapSession();
        })
        .catch(function (e) {
          errBox.textContent = e.message || 'Erreur de connexion';
          errBox.hidden = false;
        })
        .finally(function () { btn.disabled = false; });
    });
  }

  function bootstrapSession() {
    return api('session.php').then(function (res) {
      session = res;
      state.schemas = res.schemas;
      state.readOnly = res.role === 'lecteur';
      document.getElementById('session-label').textContent = res.label + ' (' + res.role + ')';
      document.getElementById('nav-comptes').hidden = res.role !== 'admin';
      document.querySelector('[data-nav="qualite"]').setAttribute('aria-current', 'page');
      applyMode();
      showApp();
      render();
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    bindChrome();
    api('session.php').then(function () {
      return bootstrapSession();
    }).catch(function () {
      showLogin();
    });
  });
})();
