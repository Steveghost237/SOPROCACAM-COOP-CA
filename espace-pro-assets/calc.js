/**
 * calc.js — pure calculation engine for both tools.
 * Replicates the exact semantics of the source Excel workbooks
 * (see docs/spec/formulas-*.json). No DOM access: runs in the browser
 * and in Node.js for the golden tests.
 *
 * Convention: rows are plain objects keyed by schema field keys.
 * Computed fields are attached to copies of the rows — inputs never mutated.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.EPCalc = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var CRITERIA = [
    'identite_verifiee', 'parcelles_geolocalisees', 'zero_deforestation', 'pas_travail_enfants',
    'post_recolte_conforme', 'contrat_adhesion_signe', 'formation_recue', 'livraisons_tracees'
  ];

  function num(v) {
    return (typeof v === 'number' && isFinite(v)) ? v : null;
  }
  function present(v) {
    return v !== null && v !== undefined && v !== '';
  }
  function sum(list, fn) {
    var t = 0;
    for (var i = 0; i < list.length; i++) {
      var v = fn(list[i]);
      if (typeof v === 'number' && isFinite(v)) t += v;
    }
    return t;
  }
  function count(list, fn) {
    var n = 0;
    for (var i = 0; i < list.length; i++) if (fn(list[i])) n++;
    return n;
  }
  function findBy(list, key, value) {
    for (var i = 0; i < list.length; i++) {
      if (String(list[i][key] || '') === String(value)) return list[i];
    }
    return null;
  }

  /* ============================================================ QUALITÉ */

  function computeQualite(settings, sheets) {
    var th = (settings && settings.thresholds) || {};
    var seuilQualifie = num(th.score_qualifie);
    var seuilComplete = num(th.score_a_completer);
    var humCacao = num(th.humidite_cacao);
    var humCafe = num(th.humidite_cafe);

    var producteurs = (sheets.producteurs || []).map(function (p) { return Object.assign({}, p); });
    var parcelles = (sheets.parcelles || []).map(function (p) { return Object.assign({}, p); });
    var journal = (sheets.journal || []).map(function (p) { return Object.assign({}, p); });
    var livraisons = (sheets.livraisons || []).map(function (p) { return Object.assign({}, p); });
    var couts = (sheets.couts || []).map(function (p) { return Object.assign({}, p); });

    // --- livraisons first (producteurs.kg_livres depends on computed net weight)
    livraisons.forEach(function (l) {
      if (!present(l.code_producteur)) {
        l.producteur = '';
      } else {
        var prod = findBy(producteurs, 'code', l.code_producteur);
        l.producteur = prod ? prod.nom_prenoms : 'Code inconnu';
      }
      var brut = num(l.poids_brut_kg), tare = num(l.tare_kg);
      l.poids_net_kg = (present(l.poids_brut_kg) && present(l.tare_kg) && brut !== null && tare !== null)
        ? brut - tare : (present(l.poids_brut_kg) && present(l.tare_kg) ? null : '');
      if (l.poids_net_kg === null) l.poids_net_kg = '';
      // humidity threshold per product family: names starting with "Café" use the coffee threshold
      if (!present(l.produit)) {
        l.seuil_humidite = '';
      } else {
        l.seuil_humidite = String(l.produit).substring(0, 4) === 'Café' ? humCafe : humCacao;
      }
      if (!present(l.n_lot)) {
        l.decision_entree = '';
      } else if (!present(l.humidite_pct) || num(l.humidite_pct) === null) {
        l.decision_entree = 'À contrôler';
      } else if (l.seuil_humidite !== '' && num(l.seuil_humidite) !== null && num(l.humidite_pct) > num(l.seuil_humidite)) {
        l.decision_entree = 'Refus / à reconditionner';
      } else if (l.grade === 'Hors standard') {
        l.decision_entree = 'Refus';
      } else {
        l.decision_entree = 'Accepté';
      }
      var net = num(l.poids_net_kg), prix = num(l.prix_achat_fcfa_kg);
      l.montant_fcfa = (net !== null && prix !== null) ? net * prix : '';
    });

    // --- producteurs
    producteurs.forEach(function (p) {
      if (!present(p.code)) {
        p.score = ''; p.statut = ''; p.nb_parcelles = ''; p.superficie_ha = ''; p.kg_livres = '';
        return;
      }
      var yes = 0;
      CRITERIA.forEach(function (c) { if (p[c] === 'Oui') yes++; });
      p.score = yes / 8;
      if (seuilQualifie !== null && p.score >= seuilQualifie) p.statut = 'Qualifié';
      else if (seuilComplete !== null && p.score >= seuilComplete) p.statut = 'À compléter';
      else p.statut = 'Non qualifié';
      p.nb_parcelles = count(parcelles, function (pa) { return pa.code_producteur === p.code; });
      p.superficie_ha = sum(parcelles, function (pa) {
        return pa.code_producteur === p.code ? num(pa.superficie_ha) : null;
      });
      p.kg_livres = sum(livraisons, function (l) {
        return l.code_producteur === p.code ? num(l.poids_net_kg) : null;
      });
    });

    // livraisons.statut_producteur depends on computed producteur statut
    livraisons.forEach(function (l) {
      if (!present(l.code_producteur)) {
        l.statut_producteur = '';
      } else {
        var prod = findBy(producteurs, 'code', l.code_producteur);
        l.statut_producteur = prod ? prod.statut : 'Producteur inconnu';
      }
    });

    // --- parcelles
    parcelles.forEach(function (pa) {
      if (!present(pa.code_producteur)) {
        pa.producteur = '';
      } else {
        var prod = findBy(producteurs, 'code', pa.code_producteur);
        pa.producteur = prod ? prod.nom_prenoms : 'Code inconnu';
      }
      if (!present(pa.code)) {
        pa.controle_gps = ''; pa.carte = '';
        return;
      }
      var lat = num(pa.latitude), lon = num(pa.longitude);
      if (!present(pa.latitude) || !present(pa.longitude)) {
        pa.controle_gps = 'À géolocaliser';
      } else if (lat !== null && lon !== null && lat >= 1.6 && lat <= 13.1 && lon >= 8.4 && lon <= 16.2) {
        pa.controle_gps = 'OK';
      } else {
        pa.controle_gps = 'Hors Cameroun';
      }
      pa.carte = pa.controle_gps === 'OK'
        ? 'https://www.google.com/maps?q=' + lat + ',' + lon : '';
    });

    // --- journal
    journal.forEach(function (j) {
      if (!present(j.date)) { j.controle = ''; return; }
      if (!present(j.code_parcelle)) { j.controle = 'OK'; return; }
      var pa = findBy(parcelles, 'code', j.code_parcelle);
      if (!pa) { j.controle = 'Parcelle inconnue'; return; }
      if (present(j.code_producteur) && pa.code_producteur !== j.code_producteur) {
        j.controle = 'Parcelle ≠ producteur';
      } else {
        j.controle = 'OK';
      }
    });

    return { producteurs: producteurs, parcelles: parcelles, journal: journal, livraisons: livraisons, couts: couts };
  }

  /* ============================================================= ACHATS */

  function computeAchats(settings, sheets) {
    var obj = (settings && settings.objectifs) || {};
    var plafond = num(obj.plafond_avance);
    var tauxTva = num(obj.taux_tva);
    var planchers = (settings && settings.prix_plancher) || {};

    var producteurs = (sheets.producteurs || []).map(function (p) { return Object.assign({}, p); });
    var pesees = (sheets.pesees || []).map(function (p) { return Object.assign({}, p); });
    var paiements = (sheets.paiements || []).map(function (p) { return Object.assign({}, p); });
    var avances = (sheets.avances || []).map(function (p) { return Object.assign({}, p); });
    var fonds = (sheets.fonds_pisteurs || []).map(function (p) { return Object.assign({}, p); });
    var ventes = (sheets.ventes || []).map(function (p) { return Object.assign({}, p); });
    var charges = (sheets.charges || []).map(function (p) { return Object.assign({}, p); });

    function validDate(v) {
      return typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v);
    }

    // --- pesées: control first (totals are filtered on it), then amounts
    pesees.forEach(function (pe) {
      var inputs = [pe.date, pe.code_producteur, pe.produit, pe.poids_brut, pe.prix_paye];
      var allEmpty = inputs.every(function (v) { return !present(v); });
      if (allEmpty) { pe.controle = ''; }
      else if (inputs.some(function (v) { return !present(v); })) { pe.controle = 'À compléter'; }
      else if (!validDate(pe.date)) { pe.controle = 'Date invalide'; }
      else if (num(pe.poids_brut) === null || num(pe.prix_paye) === null ||
               (present(pe.tare) && num(pe.tare) === null) ||
               (present(pe.sacs) && num(pe.sacs) === null)) { pe.controle = 'Montant invalide'; }
      else if ((num(pe.tare) || 0) > num(pe.poids_brut)) { pe.controle = 'Montant invalide'; }
      else if (!findBy(producteurs, 'code', pe.code_producteur)) { pe.controle = 'Code inconnu'; }
      else if (!(pe.produit in planchers) && !(settings.lists && (settings.lists.produits || []).indexOf(pe.produit) >= 0)) { pe.controle = 'Produit inconnu'; }
      else { pe.controle = 'OK'; }

      if (!present(pe.code_producteur)) {
        pe.producteur = ''; pe.numero = pe.numero || '';
      } else {
        var prod = findBy(producteurs, 'code', pe.code_producteur);
        pe.producteur = prod ? prod.nom_prenoms : 'Code inconnu';
      }
      var brut = num(pe.poids_brut);
      if (!present(pe.code_producteur)) { pe.poids_net = ''; }
      else if (brut !== null && (!present(pe.tare) || num(pe.tare) !== null)) {
        pe.poids_net = brut - (num(pe.tare) || 0);
      } else { pe.poids_net = ''; }

      var prix = num(pe.prix_paye);
      var plancher = num(planchers[pe.produit]);
      if (!present(pe.code_producteur)) { pe.ecart_plancher = ''; }
      else if (prix !== null && plancher !== null && plancher > 0) { pe.ecart_plancher = prix - plancher; }
      else { pe.ecart_plancher = ''; }

      var net = num(pe.poids_net);
      if (!present(pe.code_producteur)) { pe.montant_du = ''; }
      else if (net !== null && prix !== null) { pe.montant_du = Math.round(net * prix); }
      else { pe.montant_du = ''; }
    });

    // --- paiements: control + key, then amounts per pesée
    // running count per pesée for the anti-duplicate key (in row order)
    var keyCount = {};
    paiements.forEach(function (pa) {
      if (present(pa.n_pesee)) {
        keyCount[pa.n_pesee] = (keyCount[pa.n_pesee] || 0) + 1;
        pa.cle = pa.n_pesee + '/' + keyCount[pa.n_pesee];
      } else {
        pa.cle = present(pa.n_pesee) ? pa.cle : '';
      }
      var pe = present(pa.n_pesee) ? findBy(pesees, 'numero', pa.n_pesee) : null;
      pa.code = pe ? pe.code_producteur : (present(pa.n_pesee) ? 'Pesée inconnue' : '');
      pa.producteur = pe ? pe.producteur : (present(pa.n_pesee) ? 'Pesée inconnue' : '');

      var inputs = [pa.date, pa.n_pesee, pa.montant_paye, pa.retenue_avance];
      var allEmpty = inputs.every(function (v) { return !present(v); });
      var mp = num(pa.montant_paye) || 0;
      if (allEmpty) { pa.controle = ''; }
      else if (!present(pa.date) || !present(pa.n_pesee) ||
               (!present(pa.montant_paye) && !present(pa.retenue_avance)) ||
               (mp !== 0 && !present(pa.mode_paiement))) { pa.controle = 'À compléter'; }
      else if (!validDate(pa.date)) { pa.controle = 'Date invalide'; }
      else if ((present(pa.montant_paye) && num(pa.montant_paye) === null) ||
               (present(pa.retenue_avance) && num(pa.retenue_avance) === null)) { pa.controle = 'Montant invalide'; }
      else if (!pe) { pa.controle = 'Pesée inconnue'; }
      else { pa.controle = 'OK'; }
    });

    // pesée settlement aggregates (only payments whose control is OK)
    pesees.forEach(function (pe) {
      if (!present(pe.code_producteur)) {
        pe.regle = ''; pe.reste_a_payer = ''; pe.statut = '';
        return;
      }
      pe.regle = sum(paiements, function (pa) {
        if (pa.n_pesee !== pe.numero || pa.controle !== 'OK') return null;
        return (num(pa.montant_paye) || 0) + (num(pa.retenue_avance) || 0);
      });
      var montant = num(pe.montant_du);
      pe.reste_a_payer = montant !== null ? montant - pe.regle : '';
      if (montant === null) { pe.statut = pe.controle; }
      else if (pe.reste_a_payer < 0) { pe.statut = 'Trop payée'; }
      else if (pe.reste_a_payer === 0) { pe.statut = 'Payée'; }
      else if (pe.regle > 0) { pe.statut = 'Partielle'; }
      else { pe.statut = 'Non payée'; }
    });

    // --- avances
    avances.forEach(function (av) {
      var prod = present(av.code_producteur) ? findBy(producteurs, 'code', av.code_producteur) : null;
      av.producteur = present(av.code_producteur) ? (prod ? prod.nom_prenoms : 'Code inconnu') : '';
      var inputs = [av.date, av.code_producteur, av.montant];
      var allEmpty = inputs.every(function (v) { return !present(v); });
      if (allEmpty) { av.controle = ''; }
      else if (!present(av.date) || !present(av.code_producteur) || !present(av.montant) || !present(av.mode_paiement)) { av.controle = 'À compléter'; }
      else if (!validDate(av.date)) { av.controle = 'Date invalide'; }
      else if (num(av.montant) === null) { av.controle = 'Montant invalide'; }
      else if (!prod) { av.controle = 'Code inconnu'; }
      else { av.controle = 'OK'; }
    });

    // --- fonds pisteurs
    fonds.forEach(function (f) {
      var inputs = [f.date, f.pisteur, f.montant];
      var allEmpty = inputs.every(function (v) { return !present(v); });
      if (allEmpty) { f.controle = ''; }
      else if (!present(f.date) || !present(f.pisteur) || !present(f.type) || !present(f.montant) || !present(f.mode_paiement)) { f.controle = 'À compléter'; }
      else if (!validDate(f.date)) { f.controle = 'Date invalide'; }
      else if (num(f.montant) === null) { f.controle = 'Montant invalide'; }
      else { f.controle = 'OK'; }
    });

    // --- ventes
    ventes.forEach(function (v) {
      var poids = num(v.poids_livre), prix = num(v.prix);
      v.montant_ht = (present(v.date) || present(v.produit)) && poids !== null && prix !== null ? Math.round(poids * prix)
        : (poids !== null && prix !== null ? Math.round(poids * prix) : '');
      if (!present(v.produit) && poids === null) v.montant_ht = '';
      if (num(v.montant_ht) === null) { v.tva = ''; v.montant_ttc = ''; }
      else {
        v.tva = tauxTva !== null ? Math.round(num(v.montant_ht) * tauxTva) : 0;
        v.montant_ttc = num(v.montant_ht) + v.tva;
      }
      var inputs = [v.date, v.produit, v.poids_livre, v.prix];
      var allEmpty = inputs.every(function (x) { return !present(x); });
      if (allEmpty) { v.controle = ''; }
      else if (!present(v.date) || !present(v.produit) || !present(v.acheteur) || !present(v.poids_livre) ||
               !present(v.prix) || !present(v.statut_paiement) ||
               (v.statut_paiement === 'Payée' && !present(v.mode_paiement))) { v.controle = 'À compléter'; }
      else if (!validDate(v.date)) { v.controle = 'Date invalide'; }
      else if (num(v.poids_livre) === null || num(v.prix) === null ||
               (present(v.sacs) && num(v.sacs) === null)) { v.controle = 'Montant invalide'; }
      else if (!(v.produit in planchers) && !(settings.lists && (settings.lists.produits || []).indexOf(v.produit) >= 0)) { v.controle = 'Produit inconnu'; }
      else { v.controle = 'OK'; }
    });

    // --- charges
    charges.forEach(function (c) {
      var inputs = [c.date, c.categorie, c.montant];
      var allEmpty = inputs.every(function (v) { return !present(v); });
      if (allEmpty) { c.controle = ''; }
      else if (!present(c.date) || !present(c.categorie) || !present(c.montant)) { c.controle = 'À compléter'; }
      else if (!validDate(c.date)) { c.controle = 'Date invalide'; }
      else if (num(c.montant) === null) { c.controle = 'Montant invalide'; }
      else { c.controle = 'OK'; }
    });

    // --- producteurs aggregates (only rows whose control is OK)
    producteurs.forEach(function (p) {
      if (!present(p.code)) {
        ['kg_livres', 'valeur', 'paye', 'avances', 'retenues', 'avance_a_recouvrer', 'reste_a_payer', 'statut', 'controle'].forEach(function (k) { p[k] = ''; });
        if (!present(p.code) && !present(p.nom_prenoms)) { p.controle = ''; }
        return;
      }
      p.kg_livres = sum(pesees, function (pe) {
        return (pe.code_producteur === p.code && pe.controle === 'OK') ? num(pe.poids_net) : null;
      });
      p.valeur = sum(pesees, function (pe) {
        return (pe.code_producteur === p.code && pe.controle === 'OK') ? num(pe.montant_du) : null;
      });
      p.paye = sum(paiements, function (pa) {
        return (pa.code === p.code && pa.controle === 'OK') ? num(pa.montant_paye) : null;
      });
      p.avances = sum(avances, function (av) {
        return (av.code_producteur === p.code && av.controle === 'OK') ? num(av.montant) : null;
      });
      p.retenues = sum(paiements, function (pa) {
        return (pa.code === p.code && pa.controle === 'OK') ? num(pa.retenue_avance) : null;
      });
      p.avance_a_recouvrer = p.avances - p.retenues;
      p.reste_a_payer = p.valeur - p.paye - p.retenues;

      if (p.reste_a_payer < 0) p.statut = 'Trop payé';
      else if (plafond !== null && plafond > 0 && p.avance_a_recouvrer > plafond) p.statut = 'Plafond dépassé';
      else if (p.reste_a_payer > 0) p.statut = 'À payer';
      else if (p.avance_a_recouvrer > 0) p.statut = 'Avance en cours';
      else p.statut = 'Soldé';

      if (!present(p.code) && !present(p.nom_prenoms)) { p.controle = ''; }
      else if (!present(p.code) || !present(p.nom_prenoms)) { p.controle = 'À compléter'; }
      else {
        var dup = count(producteurs, function (x) { return x.code === p.code; }) > 1;
        p.controle = dup ? 'Code en double' : 'OK';
      }
    });

    return {
      producteurs: producteurs, pesees: pesees, paiements: paiements, avances: avances,
      fonds_pisteurs: fonds, ventes: ventes, charges: charges
    };
  }

  /* -------------------------------------------------- dashboards / misc */

  /** Tool B dashboard aggregation for a period [start,end] inclusive (YYYY-MM-DD). */
  function dashboardAchats(settings, computed, start, end) {
    function inPeriod(d) { return typeof d === 'string' && d >= start && d <= end; }
    var pesees = computed.pesees.filter(function (p) { return inPeriod(p.date) && p.controle === 'OK'; });
    var paiements = computed.paiements.filter(function (p) { return inPeriod(p.date) && p.controle === 'OK'; });
    var avances = computed.avances.filter(function (p) { return inPeriod(p.date) && p.controle === 'OK'; });
    var ventes = computed.ventes.filter(function (p) { return inPeriod(p.date) && p.controle === 'OK' && p.statut_paiement !== 'Annulée'; });
    var charges = computed.charges.filter(function (p) { return inPeriod(p.date) && p.controle === 'OK'; });
    var fonds = computed.fonds_pisteurs.filter(function (p) { return inPeriod(p.date) && p.controle === 'OK'; });

    var kgAchetes = sum(pesees, function (p) { return num(p.poids_net); });
    var montantAchats = sum(pesees, function (p) { return num(p.montant_du); });
    var payeProducteurs = sum(paiements, function (p) { return (num(p.montant_paye) || 0) + (num(p.retenue_avance) || 0); });
    var avancesAccordees = sum(avances, function (p) { return num(p.montant); });
    var kgVendus = sum(ventes, function (v) { return num(v.poids_livre); });
    var caTtc = sum(ventes, function (v) { return num(v.montant_ttc); });
    var totalCharges = sum(charges, function (c) { return num(c.montant); });

    // Stock is cumulative since the beginning of time, not limited to the period
    function upToEnd(d) { return typeof d === 'string' && d <= end; }
    var cumulAchetes = sum(computed.pesees.filter(function (p) { return upToEnd(p.date) && p.controle === 'OK'; }), function (p) { return num(p.poids_net); });
    var cumulVendus = sum(computed.ventes.filter(function (v) { return upToEnd(v.date) && v.controle === 'OK' && v.statut_paiement !== 'Annulée'; }), function (v) { return num(v.poids_livre); });

    var objectif = num(((settings || {}).objectifs || {}).objectif_achat_kg);
    var mmTypes = {};
    (((settings || {}).lists || {}).moyens_paiement || []).forEach(function (m) { mmTypes[m.nom] = m.type; });
    function mmShare(rows, amountFn) {
      var total = 0, mm = 0;
      rows.forEach(function (r) {
        var amt = amountFn(r);
        if (amt === null) return;
        total += amt;
        if (mmTypes[r.mode_paiement] === 'Mobile Money') mm += amt;
      });
      return total > 0 ? mm / total : null;
    }

    // pisteur cash positions: funds given − funds returned − payments made
    var pisteurs = {};
    fonds.forEach(function (f) {
      if (!present(f.pisteur)) return;
      pisteurs[f.pisteur] = pisteurs[f.pisteur] || { remis: 0, restitue: 0, paye: 0 };
      if (f.type === 'Fonds remis') pisteurs[f.pisteur].remis += num(f.montant) || 0;
      else pisteurs[f.pisteur].restitue += num(f.montant) || 0;
    });
    paiements.forEach(function (p) {
      if (!present(p.paye_par)) return;
      pisteurs[p.paye_par] = pisteurs[p.paye_par] || { remis: 0, restitue: 0, paye: 0 };
      pisteurs[p.paye_par].paye += (num(p.montant_paye) || 0) + (num(p.retenue_avance) || 0);
    });
    var seuilReste = num(((settings || {}).objectifs || {}).seuil_reste_pisteur);
    var pisteurRows = Object.keys(pisteurs).map(function (name) {
      var t = pisteurs[name];
      var reste = t.remis - t.restitue - t.paye;
      return { pisteur: name, remis: t.remis, restitue: t.restitue, paye: t.paye, reste: reste,
               alerte: seuilReste !== null && reste > seuilReste };
    });

    return {
      kg_achetes: kgAchetes,
      montant_achats: montantAchats,
      paye_producteurs: payeProducteurs,
      reste_a_payer: montantAchats - payeProducteurs,
      avances_accordees: avancesAccordees,
      kg_vendus: kgVendus,
      stock_kg: cumulAchetes - cumulVendus,
      ca_ttc: caTtc,
      marge_brute: caTtc - montantAchats,
      total_charges: totalCharges,
      resultat_net: caTtc - montantAchats - totalCharges,
      objectif_kg: objectif,
      progression: objectif ? kgAchetes / objectif : null,
      part_mobile_money: mmShare(paiements, function (p) { return (num(p.montant_paye) || 0) + (num(p.retenue_avance) || 0); }),
      nb_pesees: pesees.length,
      nb_producteurs_actifs: (function () {
        var codes = {};
        pesees.forEach(function (p) { if (p.code_producteur) codes[p.code_producteur] = true; });
        return Object.keys(codes).length;
      })(),
      pisteurs: pisteurRows
    };
  }

  return {
    computeQualite: computeQualite,
    computeAchats: computeAchats,
    dashboardAchats: dashboardAchats,
    CRITERIA: CRITERIA
  };
});
