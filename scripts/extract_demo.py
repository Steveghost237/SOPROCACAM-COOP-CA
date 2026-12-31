# -*- coding: utf-8 -*-
"""
Extract demo datasets from the two DEMO workbooks into static JSON files
served by the demo sandbox (client-side only, never written to the DB).

Output:
  espace-pro-assets/demo-qualite.json
  espace-pro-assets/demo-achats.json

Only INPUT columns are extracted (computed columns are re-derived by the
same calculation engine as the real app, which is exactly what the golden
tests compare against the workbook's cached values).
"""
import json, sys, os
import datetime
import openpyxl

sys.stdout.reconfigure(encoding='utf-8')

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def clean(v):
    if isinstance(v, datetime.datetime):
        return v.strftime('%Y-%m-%d')
    if isinstance(v, datetime.date):
        return v.strftime('%Y-%m-%d')
    if isinstance(v, float) and v == int(v):
        return int(v)
    return v

def row_values(ws, row, first_col, count):
    vals = []
    for i in range(count):
        v = ws.cell(row=row, column=first_col + i).value
        vals.append(clean(v))
    return vals

def empty_row(vals):
    return all(v is None or v == '' for v in vals)

# ---------------------------------------------------------------- tool A
def extract_qualite():
    path = os.path.join(ROOT, 'docs/source-xlsx/SOPROCACAM_FICHES_QUALITE_TRACABILITE_DEMO.xlsx')
    wb = openpyxl.load_workbook(path, data_only=True)

    out = {'settings': {}, 'sheets': {}}

    p = wb['PARAMETRES']
    out['settings'] = {
        'identity': {
            'structure': p['C5'].value or '', 'responsable': p['C6'].value or '',
            'ville': p['C7'].value or '', 'adresse': p['C8'].value or '',
            'telephone': p['C9'].value or '', 'email': p['C10'].value or '',
            'site': p['C11'].value or '', 'niu': p['C12'].value or '',
            'rccm': p['C13'].value or '', 'campagne': p['C14'].value or '',
            'monnaie': p['C15'].value or 'FCFA',
        },
        'thresholds': {
            'score_qualifie': p['C18'].value, 'score_a_completer': p['C19'].value,
            'humidite_cacao': p['C20'].value, 'humidite_cafe': p['C21'].value,
            'marge_min': p['C22'].value,
        },
        'prix_reference': {
            'Cacao': p['C26'].value, 'Café Robusta': p['C27'].value, 'Café Arabica': p['C28'].value,
        },
        'lists': {
            'cultures': [clean(p.cell(row=r, column=5).value) for r in range(5, 20)],
            'zones': [clean(p.cell(row=r, column=6).value) for r in range(5, 20)],
            'statuts_fonciers': [clean(p.cell(row=r, column=7).value) for r in range(5, 20)],
            'activites': [clean(p.cell(row=r, column=8).value) for r in range(5, 20)],
            'unites': [clean(p.cell(row=r, column=9).value) for r in range(5, 20)],
            'grades': [clean(p.cell(row=r, column=10).value) for r in range(5, 20)],
            'categories_couts': [clean(p.cell(row=r, column=11).value) for r in range(5, 20)],
            'certifications': [clean(p.cell(row=r, column=12).value) for r in range(5, 20)],
        },
    }
    for k, lst in out['settings']['lists'].items():
        out['settings']['lists'][k] = [v for v in lst if v not in (None, '')]

    # PRODUCTEURS rows 6+, input cols B..R + X (derniere visite) + Y (agent)
    prod_keys = ['code','nom_prenoms','sexe','village_zone','telephone','n_cni','groupement','culture_principale','certification',
                 'identite_verifiee','parcelles_geolocalisees','zero_deforestation','pas_travail_enfants','post_recolte_conforme',
                 'contrat_adhesion_signe','formation_recue','livraisons_tracees']
    rows = []
    ws = wb['PRODUCTEURS']
    for r in range(6, ws.max_row + 1):
        vals = row_values(ws, r, 2, 17)  # B..R
        if empty_row(vals):
            continue
        d = dict(zip(prod_keys, vals))
        d['derniere_visite'] = clean(ws.cell(row=r, column=24).value)  # X
        d['agent'] = clean(ws.cell(row=r, column=25).value)            # Y
        rows.append(d)
    out['sheets']['producteurs'] = rows

    # PARCELLES: B code, C code_producteur, D producteur(c), E culture, F superficie,
    # G lat, H lon, I controle(c), J carte(c), K annee, L statut, M foret, N date_leve, O obs
    par_keys = ['code','code_producteur',None,'culture','superficie_ha','latitude','longitude',None,None,
                'annee_plantation','statut_foncier','foret_classee','date_leve_gps','observations']
    rows = []
    ws = wb['PARCELLES']
    for r in range(6, ws.max_row + 1):
        vals = row_values(ws, r, 2, 14)
        if empty_row(vals):
            continue
        rows.append({k: v for k, v in zip(par_keys, vals) if k})
    out['sheets']['parcelles'] = rows

    # JOURNAL: B numero(seq), C date, D code_prod, E code_parc, F activite, G intrant,
    # H quantite, I unite, J main_oeuvre, K obs, L agent, M controle(c)
    j_keys = ['numero','date','code_producteur','code_parcelle','activite','intrant_produit','quantite','unite',
              'main_oeuvre','observations','agent',None]
    rows = []
    ws = wb['JOURNAL']
    for r in range(6, ws.max_row + 1):
        vals = row_values(ws, r, 2, 12)
        if empty_row(vals):
            continue
        d = {k: v for k, v in zip(j_keys, vals) if k}
        d['agent'] = None  # source workbook anomaly: control formula sits in the AGENT column
        rows.append(d)
    out['sheets']['journal'] = rows

    # LIVRAISONS: B n_lot, C date, D code, E prod(c), F parcelle, G produit, H brut, I tare,
    # J net(c), K humidite, L grade, M seuil(c), N decision(c), O motif, P prix, Q montant(c), R statut(c), S saisi_par
    l_keys = ['n_lot','date','code_producteur',None,'code_parcelle_origine','produit','poids_brut_kg','tare_kg',None,
              'humidite_pct','grade',None,None,'motif_observation','prix_achat_fcfa_kg',None,None,'saisi_par']
    rows = []
    ws = wb['LIVRAISONS']
    for r in range(6, ws.max_row + 1):
        vals = row_values(ws, r, 2, 18)
        if empty_row(vals):
            continue
        rows.append({k: v for k, v in zip(l_keys, vals) if k})
    out['sheets']['livraisons'] = rows

    # COUTS: B numero, C date, D code_producteur, E categorie, F libelle, G montant, H saisi_par
    c_keys = ['numero','date','code_producteur','categorie','libelle','montant_fcfa','saisi_par']
    rows = []
    ws = wb['COUTS']
    for r in range(6, ws.max_row + 1):
        vals = row_values(ws, r, 2, 7)
        if empty_row(vals):
            continue
        rows.append(dict(zip(c_keys, vals)))
    out['sheets']['couts'] = rows

    return out

# ---------------------------------------------------------------- tool B
def extract_achats():
    path = os.path.join(ROOT, 'docs/source-xlsx/PROGICIEL_SOPROCACAM_ACHATS_BORD_CHAMP_DEMO.xlsx')
    wb = openpyxl.load_workbook(path, data_only=True)

    out = {'settings': {}, 'sheets': {}}
    p = wb['PARAMETRES']
    out['settings'] = {
        'identity': {
            'structure': p['D5'].value or '', 'responsable': p['D6'].value or '',
            'ville': p['D7'].value or '', 'telephone': p['D8'].value or '',
            'rccm': p['D9'].value or '', 'exercice': p['D10'].value,
            'monnaie': p['D12'].value or 'FCFA',
            'agrement': p['D15'].value or '', 'nif': p['D16'].value or '',
            'mention_recu': p['D17'].value or '',
        },
        'objectifs': {
            'objectif_achat_kg': p['H5'].value, 'plafond_avance': p['H6'].value,
            'seuil_reste_pisteur': p['H7'].value, 'taux_tva': p['H9'].value,
        },
        'prix_plancher': {},
        'lists': {
            'produits': [],
            'pisteurs': [clean(p.cell(row=r, column=6).value) for r in range(11, 19)],
            'motifs_avance': [clean(p.cell(row=r, column=6).value) for r in range(21, 29)],
            'categories_charges': [clean(p.cell(row=r, column=6).value) for r in range(31, 45)],
            'moyens_paiement': [],
        },
    }
    for r in range(20, 26):
        prod = clean(p.cell(row=r, column=2).value)
        price = clean(p.cell(row=r, column=4).value)
        if prod:
            out['settings']['lists']['produits'].append(prod)
            out['settings']['prix_plancher'][prod] = price
    for r in range(5, 23):
        nom = clean(p.cell(row=r, column=10).value)
        typ = clean(p.cell(row=r, column=12).value)
        if nom:
            out['settings']['lists']['moyens_paiement'].append({'nom': nom, 'type': typ or 'Espèces'})
    for k in ['pisteurs', 'motifs_avance', 'categories_charges']:
        out['settings']['lists'][k] = [v for v in out['settings']['lists'][k] if v not in (None, '')]

    def sheet_rows(name, first_col, keys, start_row=7):
        rows = []
        ws = wb[name]
        for r in range(start_row, ws.max_row + 1):
            vals = row_values(ws, r, first_col, len(keys))
            if empty_row(vals):
                continue
            rows.append({k: v for k, v in zip(keys, vals) if k})
        return rows

    # PRODUCTEURS: B code, C nom, D village, E tel, F piece, G pisteur, H groupement, I..Q computed
    out['sheets']['producteurs'] = sheet_rows('PRODUCTEURS', 2,
        ['code','nom_prenoms','village_zone','telephone','n_carte_piece','pisteur','groupement',None,None,None,None,None,None,None,None,None])
    # PESEES: B numero, C date, D code, E prod(c), F produit, G pisteur, H sacs, I brut, J tare, K..R computed
    out['sheets']['pesees'] = sheet_rows('PESEES', 2,
        ['numero','date','code_producteur',None,'produit','pisteur','sacs','poids_brut','tare',None,'prix_paye',None,None,None,None,None,None])
    # PAIEMENTS: B numero, C date, D n_pesee, E,F computed, G montant_paye, H retenue, I mode, J n_trans, K paye_par, L,M computed
    out['sheets']['paiements'] = sheet_rows('PAIEMENTS', 2,
        ['numero','date','n_pesee',None,None,'montant_paye','retenue_avance','mode_paiement','n_transaction','paye_par',None,None])
    # AVANCES: B numero, C date, D code, E prod(c), F montant, G mode, H n_trans, I motif, J pisteur, K controle(c)
    out['sheets']['avances'] = sheet_rows('AVANCES', 2,
        ['numero','date','code_producteur',None,'montant','mode_paiement','n_transaction','motif','pisteur',None])
    # FONDS PISTEURS: B numero, C date, D pisteur, E type, F montant, G mode, H n_trans, I controle(c)
    out['sheets']['fonds_pisteurs'] = sheet_rows('FONDS PISTEURS', 2,
        ['numero','date','pisteur','type','montant','mode_paiement','n_transaction',None])
    # VENTES: B numero, C date, D produit, E acheteur, F sacs, G poids, H prix, I..K computed, L mode, M statut, N controle(c)
    out['sheets']['ventes'] = sheet_rows('VENTES', 2,
        ['numero','date','produit','acheteur','sacs','poids_livre','prix',None,None,None,'mode_paiement','statut_paiement',None])
    # CHARGES: B numero, C date, D categorie, E libelle, F montant, G mode, H periodicite, I controle(c)
    out['sheets']['charges'] = sheet_rows('CHARGES', 2,
        ['numero','date','categorie','libelle','montant','mode_paiement','periodicite',None])

    return out

def main():
    outdir = os.path.join(ROOT, 'espace-pro-assets')
    os.makedirs(outdir, exist_ok=True)
    qa = extract_qualite()
    ac = extract_achats()
    with open(os.path.join(outdir, 'demo-qualite.json'), 'w', encoding='utf-8') as f:
        json.dump(qa, f, ensure_ascii=False, indent=1)
    with open(os.path.join(outdir, 'demo-achats.json'), 'w', encoding='utf-8') as f:
        json.dump(ac, f, ensure_ascii=False, indent=1)
    for name, d in [('qualite', qa), ('achats', ac)]:
        counts = {s: len(r) for s, r in d['sheets'].items()}
        print(name, counts)

if __name__ == '__main__':
    main()
