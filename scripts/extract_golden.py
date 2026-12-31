# -*- coding: utf-8 -*-
"""
Extract golden-test fixtures: for every demo row, the INPUT values plus the
CACHED COMPUTED values Excel produced. The Node test recomputes with calc.js
and expects equality. Output: test/fixtures-qualite.json, test/fixtures-achats.json
"""
import json, sys, os, datetime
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

def build(tool):
    if tool == 'qualite':
        demo = json.load(open(os.path.join(ROOT, 'espace-pro-assets/demo-qualite.json'), encoding='utf-8'))
        path = os.path.join(ROOT, 'docs/source-xlsx/SOPROCACAM_FICHES_QUALITE_TRACABILITE_DEMO.xlsx')
        # sheet -> (first_col, ordered computed keys by column letter)
        spec = {
            'PRODUCTEURS':  (2,  6, {19: 'score', 20: 'statut', 21: 'nb_parcelles', 22: 'superficie_ha', 23: 'kg_livres'}),
            'PARCELLES':    (2,  6, {4: 'producteur', 9: 'controle_gps'}),
            'JOURNAL':      (2,  6, {12: 'controle'}),  # control formula sits in col L (workbook anomaly)
            'LIVRAISONS':   (2,  6, {5: 'producteur', 10: 'poids_net_kg', 13: 'seuil_humidite', 14: 'decision_entree', 17: 'montant_fcfa', 18: 'statut_producteur'}),
        }
        key_map = {
            'PRODUCTEURS': 'producteurs', 'PARCELLES': 'parcelles', 'JOURNAL': 'journal',
            'LIVRAISONS': 'livraisons', 'COUTS': 'couts',
        }
    else:
        demo = json.load(open(os.path.join(ROOT, 'espace-pro-assets/demo-achats.json'), encoding='utf-8'))
        path = os.path.join(ROOT, 'docs/source-xlsx/PROGICIEL_SOPROCACAM_ACHATS_BORD_CHAMP_DEMO.xlsx')
        spec = {
            'PRODUCTEURS': (2, 7, {9: 'kg_livres', 10: 'valeur', 11: 'paye', 12: 'avances', 13: 'retenues',
                                   14: 'avance_a_recouvrer', 15: 'reste_a_payer', 16: 'statut', 17: 'controle'}),
            'PESEES':      (2, 7, {5: 'producteur', 11: 'poids_net', 13: 'ecart_plancher', 14: 'montant_du',
                                   15: 'regle', 16: 'reste_a_payer', 17: 'statut', 18: 'controle'}),
            'PAIEMENTS':   (2, 7, {5: 'code', 6: 'producteur', 12: 'cle', 13: 'controle'}),
            'AVANCES':     (2, 7, {5: 'producteur', 11: 'controle'}),
            'FONDS PISTEURS': (2, 7, {9: 'controle'}),
            'VENTES':      (2, 7, {9: 'montant_ht', 10: 'tva', 11: 'montant_ttc', 14: 'controle'}),
            'CHARGES':     (2, 7, {9: 'controle'}),
        }
        key_map = {
            'PRODUCTEURS': 'producteurs', 'PESEES': 'pesees', 'PAIEMENTS': 'paiements',
            'AVANCES': 'avances', 'FONDS PISTEURS': 'fonds_pisteurs', 'VENTES': 'ventes', 'CHARGES': 'charges',
        }

    wbv = openpyxl.load_workbook(path, data_only=True)
    fixtures = {'settings': demo['settings'], 'sheets': {}}
    for sheet_name, (first_col, start_row, computed_cols) in spec.items():
        app_sheet = key_map[sheet_name]
        input_rows = demo['sheets'].get(app_sheet, [])
        ws = wbv[sheet_name]
        rows = []
        for i, inp in enumerate(input_rows):
            r = start_row + i
            expected = {}
            for col, key in computed_cols.items():
                expected[key] = clean(ws.cell(row=r, column=col).value)
            rows.append({'input': inp, 'expected': expected})
        fixtures['sheets'][app_sheet] = rows
    # include sheets without computed columns so the engine sees the full dataset
    for sheet_name, app_sheet in key_map.items():
        if app_sheet not in fixtures['sheets']:
            fixtures['sheets'][app_sheet] = [{'input': r, 'expected': {}} for r in demo['sheets'].get(app_sheet, [])]
    return fixtures

os.makedirs(os.path.join(ROOT, 'test'), exist_ok=True)
for tool in ['qualite', 'achats']:
    fx = build(tool)
    out = os.path.join(ROOT, 'test', f'fixtures-{tool}.json')
    with open(out, 'w', encoding='utf-8') as f:
        json.dump(fx, f, ensure_ascii=False, indent=1)
    counts = {s: len(r) for s, r in fx['sheets'].items()}
    print(tool, counts)
