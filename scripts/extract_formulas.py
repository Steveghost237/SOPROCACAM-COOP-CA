# -*- coding: utf-8 -*-
"""
Extract exact formulas + cached values per column for every data sheet,
so the JS calculation engine can replicate them and golden tests can
verify parity. Output: docs/spec/formulas-<tool>.json (human-readable).
"""
import json, sys, os, datetime
import openpyxl
from openpyxl.utils import get_column_letter

sys.stdout.reconfigure(encoding='utf-8')
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def extract(path, sheets, header_row, first_data_row, out_name):
    wbf = openpyxl.load_workbook(path, data_only=False)
    wbv = openpyxl.load_workbook(path, data_only=True)
    result = {}
    for sheet in sheets:
        wsf = wbf[sheet]
        wsv = wbv[sheet]
        cols = {}
        # scan the first 3 data rows to catch every computed column
        max_col = wsf.max_column
        for c in range(2, max_col + 1):
            letter = get_column_letter(c)
            header = wsv.cell(row=header_row, column=c).value
            samples = []
            for r in range(first_data_row, first_data_row + 6):
                f = wsf.cell(row=r, column=c).value
                v = wsv.cell(row=r, column=c).value
                if f is None and v is None:
                    continue
                samples.append({'row': r, 'formula': f if isinstance(f, str) and f.startswith('=') else None,
                                'raw': None if (isinstance(f, str) and f.startswith('=')) else f,
                                'cached': v})
            if samples or header:
                cols[letter] = {'header': header, 'samples': samples}
        result[sheet] = cols
    out_path = os.path.join(ROOT, 'docs/spec', out_name)
    with open(out_path, 'w', encoding='utf-8') as f:
        json.dump(result, f, ensure_ascii=False, indent=1, default=lambda o: o.strftime('%Y-%m-%d') if isinstance(o, (datetime.date, datetime.datetime)) else str(o))
    print('written', out_path)

extract(os.path.join(ROOT, 'docs/source-xlsx/SOPROCACAM_FICHES_QUALITE_TRACABILITE_DEMO.xlsx'),
        ['PRODUCTEURS', 'PARCELLES', 'JOURNAL', 'LIVRAISONS', 'COUTS'], 5, 6, 'formulas-qualite.json')
extract(os.path.join(ROOT, 'docs/source-xlsx/PROGICIEL_SOPROCACAM_ACHATS_BORD_CHAMP_DEMO.xlsx'),
        ['PRODUCTEURS', 'PESEES', 'PAIEMENTS', 'AVANCES', 'FONDS PISTEURS', 'VENTES', 'CHARGES'], 6, 7, 'formulas-achats.json')
