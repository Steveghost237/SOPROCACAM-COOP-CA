/**
 * Golden test — compare calc.js output against the values Excel itself
 * computed in the DEMO workbooks (docs/spec extraction).
 * Run: node test/golden.test.mjs
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import EPCalc from '../espace-pro-assets/calc.js';

const here = dirname(fileURLToPath(import.meta.url));

function loadFixture(tool) {
  return JSON.parse(readFileSync(join(here, `fixtures-${tool}.json`), 'utf-8'));
}

/** Build the sheets input for the engine from the fixture inputs. */
function buildInputs(fixture) {
  const sheets = {};
  for (const [sheet, rows] of Object.entries(fixture.sheets)) {
    sheets[sheet] = rows.map((r) => ({ ...r.input }));
  }
  return sheets;
}

function close(a, b, tol = 0.01) {
  if (typeof a === 'number' && typeof b === 'number') return Math.abs(a - b) <= tol;
  return false;
}

function normalize(v) {
  if (v === undefined || v === null) return '';
  return v;
}

let totalChecks = 0;
let failures = 0;
const failureDetails = [];

function compareCell(tool, sheet, rowIdx, key, expected, actual) {
  totalChecks++;
  const e = normalize(expected);
  const a = normalize(actual);
  let ok;
  if (e === '' || e === null) {
    ok = a === '' || a === null || a === undefined;
  } else if (typeof e === 'number') {
    ok = close(Number(a), e, Math.max(0.01, Math.abs(e) * 1e-9));
  } else {
    ok = String(a) === String(e);
  }
  if (!ok) {
    failures++;
    failureDetails.push({ tool, sheet, row: rowIdx, key, expected: e, actual: a });
  }
}

function runTool(tool, computeFn) {
  const fixture = loadFixture(tool);
  const inputs = buildInputs(fixture);
  const computed = computeFn(fixture.settings, inputs);
  for (const [sheet, rows] of Object.entries(fixture.sheets)) {
    const computedRows = computed[sheet] || [];
    rows.forEach((fixtureRow, i) => {
      const actual = computedRows[i] || {};
      for (const [key, expected] of Object.entries(fixtureRow.expected)) {
        compareCell(tool, sheet, i, key, expected, actual[key]);
      }
    });
  }
}

runTool('qualite', EPCalc.computeQualite);
runTool('achats', EPCalc.computeAchats);

console.log(`\n${totalChecks} cellules calculées comparées aux valeurs Excel`);
if (failures === 0) {
  console.log('CONFORMITÉ TOTALE — le moteur reproduit exactement les calculs des classeurs.');
  process.exit(0);
} else {
  console.log(`${failures} ÉCART(S) :\n`);
  for (const f of failureDetails.slice(0, 60)) {
    console.log(`  [${f.tool}/${f.sheet}] ligne ${f.row + 1}, ${f.key} : attendu=${JSON.stringify(f.expected)} obtenu=${JSON.stringify(f.actual)}`);
  }
  process.exit(1);
}
