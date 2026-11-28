// Build data/notable-models.csv and data/compute-records.csv from Epoch AI's CSVs in archive/.
//   node scripts/build.mjs        (no dependencies; Node 18+)
//
// Input (unchanged downloads, see scripts/fetch.mjs):
//   archive/notable_ai_models.csv      Epoch AI, Notable AI models
//   archive/large_scale_ai_models.csv  Epoch AI, Large-scale AI models (only for the large_scale flag)
//
// Output:
//   data/notable-models.csv   one row per notable model, a chosen subset of Epoch's columns, renamed
//   data/compute-records.csv  the notable models that set a new record for training compute when
//                             published (running maximum in publication-date order)
//
// Values are Epoch's, not re-estimated. Changes made here: numbers are written in plain JS form
// (594000000000.0 -> 594000000000, 5.0000000000001e+26 stays as is); repeated countries and
// organization categories (Epoch gives one per organization) are written once; Epoch's "True"/empty Frontier model flag becomes true/false;
// a training dataset size given as several comma-separated values is left empty (logged).
// The build stops on anything unexpected (missing column, duplicate model, non-numeric number,
// bad date) rather than guessing.

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

// RFC 4180 parser: quoted fields may contain commas, quotes ("") and newlines.
function parseCSV(text) {
  text = text.replace(/^﻿/, "");
  const rows = [];
  let row = [], field = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; } else q = false;
      } else field += c;
    } else if (c === '"') q = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field); rows.push(row); row = []; field = "";
    } else field += c;
  }
  if (field !== "" || row.length) { row.push(field); rows.push(row); }
  const [header, ...body] = rows.filter((r) => !(r.length === 1 && r[0] === ""));
  return body.map((r, n) => {
    if (r.length !== header.length) throw new Error(`row ${n + 2}: ${r.length} fields, header has ${header.length}`);
    return Object.fromEntries(header.map((h, j) => [h, r[j]]));
  });
}

const cell = (v) => {
  const s = v == null ? "" : String(v);
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
const toCSV = (cols, rows) => [cols.join(","), ...rows.map((r) => cols.map((c) => cell(r[c])).join(","))].join("\n") + "\n";

const NUM = /^[0-9]+(\.[0-9]+)?(e[+-]?[0-9]+)?$/i;
function num(model, col, v) {
  v = v.trim();
  if (v === "") return "";
  if (!NUM.test(v)) throw new Error(`${model}: ${col} is not a number: ${JSON.stringify(v)}`);
  return String(Number(v));
}
const clean = (v) => v.replace(/\s+/g, " ").trim();
const dedupeList = (v) => [...new Set(v.split(",").map((s) => s.trim()).filter(Boolean))].join(",");

const notable = parseCSV(readFileSync(join(ROOT, "archive/notable_ai_models.csv"), "utf8"));
const largeScale = parseCSV(readFileSync(join(ROOT, "archive/large_scale_ai_models.csv"), "utf8"));
const largeNames = new Set(largeScale.map((r) => r.Model.trim()));

const NEEDED = ["Model", "Publication date", "Organization", "Organization categorization", "Country (of organization)", "Domain", "Task",
  "Parameters", "Training compute (FLOP)", "Training dataset size (total)", "Training time (hours)", "Training hardware", "Hardware quantity",
  "Training power draw (W)", "Training compute cost (2023 USD)", "Confidence", "Notability criteria", "Model accessibility", "Frontier model", "Link"];
for (const c of NEEDED) if (!(c in notable[0])) throw new Error(`notable_ai_models.csv has no column "${c}"`);

const seen = new Set();
const multiDataset = [];
const rows = notable.map((r) => {
  const model = clean(r.Model);
  if (!model) throw new Error("a row has no model name");
  if (seen.has(model)) throw new Error(`duplicate model: ${model}`);
  seen.add(model);
  const date = r["Publication date"].trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) throw new Error(`${model}: bad publication date ${JSON.stringify(date)}`);
  let ds = r["Training dataset size (total)"].trim();
  if (ds.includes(",")) {
    const vals = [...new Set(ds.split(",").map((s) => s.trim()))];
    if (vals.length === 1) ds = vals[0];
    else { multiDataset.push(`${model} (${ds})`); ds = ""; }
  }
  const frontier = r["Frontier model"].trim();
  if (!["", "True", "False"].includes(frontier)) throw new Error(`${model}: unexpected Frontier model value ${JSON.stringify(frontier)}`);
  return {
    model,
    publication_date: date,
    organization: clean(r.Organization),
    organization_category: dedupeList(clean(r["Organization categorization"])),
    country: dedupeList(clean(r["Country (of organization)"])),
    domain: clean(r.Domain),
    task: clean(r.Task),
    parameters: num(model, "Parameters", r.Parameters),
    training_compute_flop: num(model, "Training compute (FLOP)", r["Training compute (FLOP)"]),
    training_dataset_size: num(model, "Training dataset size (total)", ds),
    training_time_hours: num(model, "Training time (hours)", r["Training time (hours)"]),
    training_hardware: clean(r["Training hardware"]),
    hardware_quantity: num(model, "Hardware quantity", r["Hardware quantity"]),
    training_power_draw_w: num(model, "Training power draw (W)", r["Training power draw (W)"]),
    training_compute_cost_2023_usd: num(model, "Training compute cost (2023 USD)", r["Training compute cost (2023 USD)"]),
    confidence: clean(r.Confidence),
    notability_criteria: clean(r["Notability criteria"]),
    model_accessibility: clean(r["Model accessibility"]),
    frontier_model: frontier === "True" ? "true" : "false",
    large_scale: largeNames.has(model) ? "true" : "false",
    link: clean(r.Link),
  };
});

// Newest first; ties by model name so the order is stable between refreshes.
rows.sort((a, b) => (a.publication_date < b.publication_date ? 1 : a.publication_date > b.publication_date ? -1 : a.model.localeCompare(b.model)));
const COLS = Object.keys(rows[0]);
writeFileSync(join(ROOT, "data/notable-models.csv"), toCSV(COLS, rows));

// Compute records: walk models with a training compute value in publication-date order
// (same-day ties: smaller compute first, then name), keep each that beats every earlier one.
const withCompute = rows.filter((r) => r.training_compute_flop !== "")
  .map((r) => ({ ...r, c: Number(r.training_compute_flop) }))
  .sort((a, b) => a.publication_date.localeCompare(b.publication_date) || a.c - b.c || a.model.localeCompare(b.model));
const records = [];
let best = null;
for (const r of withCompute) {
  if (best === null || r.c > best.c) {
    records.push({
      publication_date: r.publication_date,
      model: r.model,
      organization: r.organization,
      training_compute_flop: r.training_compute_flop,
      confidence: r.confidence,
      previous_record_model: best ? best.model : "",
      times_previous_record: best ? String(Number((r.c / best.c).toPrecision(4))) : "",
    });
    best = r;
  }
}
writeFileSync(join(ROOT, "data/compute-records.csv"), toCSV(Object.keys(records[0]), records));

const largeNotInNotable = [...largeNames].filter((m) => !seen.has(m)).length;
console.log(`notable-models.csv: ${rows.length} rows (${withCompute.length} with training compute; ${rows.filter((r) => r.large_scale === "true").length} large-scale; ${rows.filter((r) => r.frontier_model === "true").length} frontier)`);
console.log(`compute-records.csv: ${records.length} rows; latest record ${records.at(-1).model} ${records.at(-1).training_compute_flop} FLOP (${records.at(-1).publication_date})`);
console.log(`large-scale models not in the notable table (not included): ${largeNotInNotable}`);
if (multiDataset.length) console.log(`training_dataset_size left empty (several values given): ${multiDataset.join("; ")}`);
