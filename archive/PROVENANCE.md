# Provenance

Publisher: Epoch AI (https://epoch.ai). All files retrieved on 2026-11-28 (UTC) with the User-Agent `datahub-commons-refresh/1.0 (+https://github.com/datasets; hello@datahub.io)`. No API key or login is needed.

## Data files (refreshed weekly by `scripts/fetch.mjs`)

`sources.json` records the URL, bytes, sha256 and retrieval date of the current copies; after a refresh it supersedes the checksums below, which are for the first build.

| File | URL | sha256 (first build) |
|---|---|---|
| `notable_ai_models.csv` | https://epoch.ai/data/notable_ai_models.csv | `18edeb157374fdea1bf54d84facdde404286d349a736d400db7f09a93e9fa5de` |
| `large_scale_ai_models.csv` | https://epoch.ai/data/large_scale_ai_models.csv | `29a7ea8bdd883b1342ff19975f83b480f0c21e2ddc687145f63a6de089f7da58` |

Both are the "Notable AI models CSV" and "Large-scale AI models CSV" links under "Downloads" on https://epoch.ai/data/ai-models, which on 2026-11-28 said "Notable AI models CSV, Updated Nov. 24, 2026" and "Large-scale AI models CSV, Updated Nov. 17, 2026". The same files are inside https://epoch.ai/data/ai_models.zip (checked byte for byte for the notable file on 2026-11-28); the zip also holds `all_ai_models.csv` and `frontier_ai_models.csv`, which are not used. Epoch's documentation says the CSVs are "updated daily".

Benchmark data (Epoch's separate `benchmark_data.zip`) is not used.

## Documentation pages (snapshot, not refreshed)

| File | URL | sha256 |
|---|---|---|
| `epoch-ai-models-page.html` | https://epoch.ai/data/ai-models | `ab16c36c8eb52450de2bc3bb4bbc5ff81e630e26eb157b1b85076888b98d6750` |
| `epoch-ai-models-documentation-records.html` | https://epoch.ai/data/ai-models-documentation/records | `f22d33af7664b085d83a7ca4eae3d1f78f0d7888460a62285d35ebfbc6bdaf9b` |
| `epoch-ai-models-documentation-estimation.html` | https://epoch.ai/data/ai-models-documentation/estimation | `28ba89d4ed4e8f82abb82508e82bf2adc49074f2993361b316934f0492cdb4f8` |

## Licence

From https://epoch.ai/data/ai-models ("Citations" and FAQ "How is the data licensed?"), quoted verbatim; "Creative Commons Attribution license" links to https://creativecommons.org/licenses/by/4.0/:

> Epoch AI’s data is free to use, distribute, and reproduce provided the source and authors are credited under the Creative Commons Attribution license.

The README inside `ai_models.zip` says the same and links the same licence URL. Epoch's suggested citation:

> Epoch AI, 'Data on AI models'. Published online at epoch.ai. Retrieved from 'https://epoch.ai/data/ai-models' [online resource]. Accessed 28 Nov 2026.

We label the package CC-BY-4.0 and credit Epoch AI in the README and `datapackage.json`.

## Definitions used in the README (from the archived pages, quoted verbatim)

Notable, frontier and large-scale (ai-models page, FAQ):

> We flag models as notable if they advanced the state of the art, achieved many citations in an academic publication, had over a million monthly users, were highly significant historically, or were developed at a cost of over one million dollars.

> Frontier models are models that were in the top 5 by training compute at the time of their release, a threshold that grows over time as larger models are developed. Large-scale models are models that were trained with over 10^23 FLOP of compute, which is a static threshold that is used in some AI regulatory frameworks.

Training compute (records page):

> Quantity of compute used to train the model, in FLOP. This is the total training compute for a given model, i.e. pretrain + finetune.

Publication date (records page):

> If the year and month are known but the day is unknown, the day is filled in as YYYY-MM-15. If the year is known but the month and day are unknown, the month and day are filled in as YYYY-07-01.

Confidence bands (estimation page):

> confidence statuses specify the following bounds as 90% confidence intervals: Confident - ±3x (~0.5 orders of magnitude). Likely - ±10x (1 order of magnitude). Speculative - ±31x ( ~1.5 orders of magnitude).

Training compute cost (records page):

> The training compute cost, estimated using the “amortized hardware capex plus energy” approach documented in our training cost methodology . Values are converted to 2023 US dollars.

## Notes on the first build

- 1,102 notable models; no duplicate names; every publication date is a valid YYYY-MM-DD.
- 342 models in the large-scale CSV are not in the notable CSV and are not included. 29 notable models with `Training compute (FLOP)` of at least 1e23 are not in the large-scale CSV; all 29 have a `Base model` (they are fine-tunes), so Epoch's large-scale list appears to leave such fine-tunes out.
- `Training dataset size (total)` has several comma-separated values for 4 models; `EfficientNetV2-XL` gives the same value twice (kept), and `Qwen3-VL-235B-A22B`, `AbLang (heavy sequences)` and `Masked Autoencoders ViT-H` give different values (left empty).
- The records page does not define the unit of `Training dataset size (total)`; the estimation page counts training "datapoints", and for recent language models the dataset size notes give token counts.
