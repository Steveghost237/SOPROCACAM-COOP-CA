#!/usr/bin/env python3
"""Inventory SOPROCACAM source workbooks into docs/spec/.

Extracts, per sheet: dimensions, merged cells, column headers, sample rows,
formulas (grouped by normalized pattern), data validations, conditional
formatting, and workbook-level defined names. Outputs one JSON per workbook
plus human-readable Markdown summaries.
"""
import json
import re
import sys
from collections import Counter, defaultdict
from pathlib import Path

import openpyxl
from openpyxl.utils import get_column_letter

SRC = Path("docs/source-xlsx")
OUT = Path("docs/spec")

MAX_SAMPLE_ROWS = 8
MAX_CELL_SCAN_ROWS = 1200  # scan window for formulas/values per sheet


def normalize_formula(formula: str) -> str:
    """Replace row numbers with # so identical column formulas group together."""
    return re.sub(r"(?<=[A-Z$])\d+", "#", formula)


def cell_value_repr(v):
    if v is None:
        return None
    if isinstance(v, str) and len(v) > 120:
        return v[:117] + "..."
    return v


def inventory_workbook(path: Path) -> dict:
    wb = openpyxl.load_workbook(path, data_only=False)
    wb_data = openpyxl.load_workbook(path, data_only=True)

    defined_names = {}
    for name, dn in wb.defined_names.items():
        defined_names[name] = dn.attr_text

    result = {
        "file": path.name,
        "sheets": {},
        "defined_names": defined_names,
    }

    for ws in wb.worksheets:
        wsd = wb_data[ws.title]
        sheet = {
            "title": ws.title,
            "dimensions": ws.dimensions,
            "max_row": ws.max_row,
            "max_col": ws.max_column,
            "merged_cells": [str(r) for r in ws.merged_cells.ranges][:80],
            "freeze_panes": str(ws.freeze_panes) if ws.freeze_panes else None,
            "data_validations": [],
            "conditional_formatting": [],
            "formulas": {},
            "sample_rows": [],
            "non_empty_cells_in_row1_3": [],
        }

        # Data validations
        for dv in ws.data_validations.dataValidation:
            sheet["data_validations"].append({
                "type": dv.type,
                "operator": dv.operator,
                "formula1": dv.formula1,
                "formula2": dv.formula2,
                "ranges": str(dv.sqref),
                "allow_blank": dv.allow_blank,
                "error": dv.error,
                "error_title": dv.errorTitle,
                "prompt": dv.prompt,
                "prompt_title": dv.promptTitle,
            })

        # Conditional formatting
        for cf_range in ws.conditional_formatting:
            rules = []
            for rule in cf_range.rules:
                rules.append({
                    "type": rule.type,
                    "operator": getattr(rule, "operator", None),
                    "formula": getattr(rule, "formula", None),
                    "text": getattr(rule, "text", None),
                    "priority": rule.priority,
                })
            sheet["conditional_formatting"].append({
                "range": str(cf_range.sqref),
                "rules": rules,
            })

        # Scan cells: formulas + content samples
        formula_examples = defaultdict(list)
        formula_counts = Counter()
        max_r = min(ws.max_row, MAX_CELL_SCAN_ROWS)
        for row in ws.iter_rows(min_row=1, max_row=max_r):
            for cell in row:
                v = cell.value
                if isinstance(v, str) and v.startswith("="):
                    norm = normalize_formula(v)
                    formula_counts[norm] += 1
                    if len(formula_examples[norm]) < 3:
                        formula_examples[norm].append({
                            "cell": cell.coordinate,
                            "formula": v,
                            "cached": cell_value_repr(wsd[cell.coordinate].value),
                        })

        sheet["formulas"] = {
            norm: {"count": formula_counts[norm], "examples": formula_examples[norm]}
            for norm in formula_counts
        }

        # Sample rows: first rows with their raw values (to detect headers)
        for r in range(1, min(ws.max_row, MAX_SAMPLE_ROWS) + 1):
            rowvals = []
            for c in range(1, min(ws.max_column, 40) + 1):
                v = ws.cell(row=r, column=c).value
                cached = wsd.cell(row=r, column=c).value
                if isinstance(v, str) and v.startswith("="):
                    rowvals.append({"col": get_column_letter(c), "formula": v, "cached": cell_value_repr(cached)})
                elif v is not None:
                    rowvals.append({"col": get_column_letter(c), "value": cell_value_repr(v)})
            if rowvals:
                sheet["sample_rows"].append({"row": r, "cells": rowvals})

        result["sheets"][ws.title] = sheet

    return result


def md_summary(inv: dict) -> str:
    lines = [f"# Inventaire — `{inv['file']}`", ""]
    if inv["defined_names"]:
        lines.append("## Plages nommées")
        lines.append("")
        for n, ref in inv["defined_names"].items():
            lines.append(f"- `{n}` → `{ref}`")
        lines.append("")
    for title, sh in inv["sheets"].items():
        lines.append(f"## Feuille `{title}`")
        lines.append("")
        lines.append(f"- Dimensions : `{sh['dimensions']}` ({sh['max_row']} lignes × {sh['max_col']} colonnes)")
        if sh["freeze_panes"]:
            lines.append(f"- Volets figés : `{sh['freeze_panes']}`")
        if sh["merged_cells"]:
            lines.append(f"- Cellules fusionnées : {len(sh['merged_cells'])} plages")
        lines.append("")
        if sh["data_validations"]:
            lines.append(f"### Validations de données ({len(sh['data_validations'])})")
            lines.append("")
            for dv in sh["data_validations"]:
                lines.append(f"- `{dv['ranges']}` : type={dv['type']} op={dv['operator']} f1=`{dv['formula1']}` f2=`{dv['formula2']}`")
            lines.append("")
        if sh["conditional_formatting"]:
            lines.append(f"### Mises en forme conditionnelles ({len(sh['conditional_formatting'])})")
            lines.append("")
            for cf in sh["conditional_formatting"]:
                for rule in cf["rules"]:
                    lines.append(f"- `{cf['range']}` : {rule['type']} {rule.get('operator') or ''} {rule.get('formula') or ''}")
            lines.append("")
        if sh["formulas"]:
            lines.append(f"### Formules ({len(sh['formulas'])} motifs distincts)")
            lines.append("")
            for norm, grp in list(sh["formulas"].items()):
                ex = grp["examples"][0] if grp["examples"] else None
                cnt = grp["count"]
                cnt_txt = f"×{cnt}" if cnt and cnt > 0 else ""
                if ex:
                    lines.append(f"- `{ex['cell']}` {cnt_txt} : `{ex['formula']}` → cache `{ex['cached']}`")
            lines.append("")
        if sh["sample_rows"]:
            lines.append("### Premières lignes (échantillon)")
            lines.append("")
            for sr in sh["sample_rows"][:5]:
                cells_desc = []
                for cell in sr["cells"][:20]:
                    if "value" in cell:
                        cells_desc.append(f"{cell['col']}={cell['value']!r}")
                    else:
                        cells_desc.append(f"{cell['col']}=`{cell['formula']}`→{cell['cached']!r}")
                lines.append(f"- L{sr['row']}: " + " · ".join(cells_desc))
            lines.append("")
    return "\n".join(lines)


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    files = sorted(SRC.glob("*.xlsx"))
    if not files:
        print("No xlsx files found in", SRC)
        sys.exit(1)
    for f in files:
        print(f"Inventorying {f.name} ...")
        inv = inventory_workbook(f)
        stem = f.stem.lower().replace("soprocacam_", "").replace("progiciel_", "")
        json_path = OUT / f"{stem}.json"
        md_path = OUT / f"{stem}.md"
        json_path.write_text(json.dumps(inv, ensure_ascii=False, indent=2, default=str), encoding="utf-8")
        md_path.write_text(md_summary(inv), encoding="utf-8")
        nform = sum(len(sh["formulas"]) for sh in inv["sheets"].values())
        print(f"  sheets: {len(inv['sheets'])}  formula-patterns: {nform}  -> {json_path.name}, {md_path.name}")


if __name__ == "__main__":
    main()
