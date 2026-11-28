// Download Epoch AI's Notable AI models and Large-scale AI models CSVs into archive/, unchanged.
//   node scripts/fetch.mjs        (no dependencies; Node 18+)
//
// Both files are the keyless downloads linked from https://epoch.ai/data/ai-models
// ("Downloads"). Epoch says the CSVs are "updated daily".
//
//   notable_ai_models.csv      models that meet Epoch's notability criteria (the main table)
//   large_scale_ai_models.csv  models trained with (or possibly with) at least 1e23 FLOP;
//                              used only to set the large_scale flag
//
// Then writes archive/sources.json (URL, bytes, sha256, Last-Modified, retrieval date)
// and leaves the build to scripts/build.mjs. Requests carry an identified User-Agent
// with a project contact; no personal details are sent.

import { createHash } from "node:crypto";
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ARCHIVE = join(dirname(fileURLToPath(import.meta.url)), "..", "archive");
const BASE = "https://epoch.ai/data";
const UA = "datahub-commons-refresh/1.0 (+https://github.com/datasets; hello@datahub.io)";
const FILES = ["notable_ai_models.csv", "large_scale_ai_models.csv"];

const out = { retrieved: new Date().toISOString().slice(0, 10), files: [] };
const bufs = [];
for (const name of FILES) {
  const url = `${BASE}/${name}`;
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`${name}: HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  // Fail before writing anything if Epoch served an error page instead of the CSV.
  const head = buf.subarray(0, 200).toString("utf8").replace(/^﻿/, "");
  if (!head.startsWith("Model,")) throw new Error(`${name}: does not start with a Model column`);
  bufs.push([name, buf]);
  const sha256 = createHash("sha256").update(buf).digest("hex");
  out.files.push({ name, url, bytes: buf.length, sha256, lastModified: res.headers.get("last-modified"), etag: res.headers.get("etag") });
  console.log(`${name}  ${buf.length} bytes  sha256 ${sha256}`);
}
for (const [name, buf] of bufs) writeFileSync(join(ARCHIVE, name), buf);
writeFileSync(join(ARCHIVE, "sources.json"), JSON.stringify(out, null, 2) + "\n");
