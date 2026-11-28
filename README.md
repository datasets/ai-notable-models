Epoch AI's database of notable AI models as two tidy tables: one row per model with its publication date, developer, country, domain, parameter count, training compute in floating-point operations (FLOP), training dataset size, training time, hardware, power draw and estimated training cost, plus the models that set a new record for training compute. Epoch counts a model as notable if it advanced the state of the art, is highly cited, saw significant use, was historically significant or cost a lot to train. Many figures are Epoch's estimates rather than numbers the developers published, and each model carries Epoch's confidence rating.

Updated weekly by a scheduled job that downloads Epoch's CSVs and rebuilds the tables; `archive/sources.json` gives the retrieval date. Numbers quoted below are from the download of 28 November 2026 (1,102 models, the latest published on 10 November 2026).

## What stands out

The largest AI training run in Epoch's records, OpenAI's GPT-6 Astra (September 2026), is estimated at 9.4e26 FLOP: about 3,000 times the 3.14e23 FLOP of GPT-3 in May 2020. Over those 6.3 years the record roughly doubled every 6.5 months, or grew 3.6 times a year.

A trend line through all 484 notable models with a compute estimate published since January 2010 gives a similar pace: a doubling every 5.7 months (4.3 times a year).

Both are estimates. Epoch rates GPT-3's figure Confident (its 90% range is within about 3 times either way) but GPT-6 Astra's only Likely (within about 10 times either way), so the 3,000-fold figure could be several times too high or too low. Method: the record ratio is GPT-6 Astra's compute divided by GPT-3's, and the doubling time is the years between them (days / 365.25) x 12 / log2 of that ratio; the trend is an ordinary least-squares fit of log2(training compute) on publication date.

## Data

`data/notable-models.csv`: one row per notable model (1,102 rows on 28 November 2026; 546 have a training compute estimate, 734 a parameter count, 180 a training cost). Newest first.

- `model`, `publication_date` (YYYY-MM-DD; Epoch writes the 15th when only the month is known and 1 July when only the year is known).
- `organization`, `organization_category` (Industry, Academia, Research collective, Government), `country`: comma-separated where there are several.
- `domain` (Language, Vision, Multimodal, Games, Biology and others) and `task`.
- `parameters`, `training_compute_flop` (pretraining plus fine-tuning, so a fine-tuned model includes its base model), `training_dataset_size` (datapoints in the unit Epoch uses for the domain; usually tokens for language models), `training_time_hours`, `training_hardware`, `hardware_quantity`, `training_power_draw_w`, `training_compute_cost_2023_usd` (Epoch's amortised hardware plus energy estimate, in 2023 dollars).
- `confidence`: Epoch's rating for the least certain of compute, parameters and dataset size (Confident, Likely, Speculative, Unknown).
- `notability_criteria`, `model_accessibility` (open weights, API, hosted, unreleased).
- `frontier_model`: in the top 5 by training compute when released (Epoch's flag). `large_scale`: on Epoch's Large-scale AI models list (at least, or possibly at least, 1e23 FLOP).
- `link`: paper, report or announcement.

`data/compute-records.csv`: the 41 models that each used more training compute than every notable model with an estimate published before them, from 1950 to GPT-6 Astra, with the record they overtook and by how many times.

Field definitions are in `datapackage.json` and in Epoch's [records documentation](https://epoch.ai/data/ai-models-documentation/records).

## Caveats

- Training compute, parameters, dataset size and cost are often Epoch's estimates, from hardware and training time, from operation counts, or for some recent closed models from benchmark scores. Epoch's confidence bands are 90% intervals: about 3 times either way (Confident), 10 times (Likely), 31 times (Speculative). Estimates are revised as information appears, so values can change between refreshes.
- Only about half the models have a compute estimate, and recent closed models often have none, so the newest frontier models may be missing from the compute record until Epoch estimates them.
- The list is Epoch's selection and is not exhaustive. Epoch also has 342 large-scale models (in the 28 November 2026 download) that do not meet its notability criteria; they are not in these tables.
- `large_scale` follows Epoch's list, which leaves out some fine-tuned models whose total compute is over 1e23 FLOP (29 in this download). Use `training_compute_flop` for a strict threshold.
- Where Epoch gives several different dataset sizes for one model (3 models in this download), `training_dataset_size` is empty.
- Training cost is Epoch's estimate of the cost of the training compute (amortised hardware plus energy), not a developer's total spending on the model.

## Source and licence

Epoch AI, 'Data on AI models', https://epoch.ai/data/ai-models, downloaded from https://epoch.ai/data/notable_ai_models.csv and https://epoch.ai/data/large_scale_ai_models.csv (keyless). Benchmark data is not included.

Licence: Creative Commons Attribution 4.0 (CC-BY-4.0). Epoch AI says: "Epoch AI's data is free to use, distribute, and reproduce provided the source and authors are credited under the Creative Commons Attribution license." Please credit: Epoch AI, 'Data on AI models', published online at epoch.ai (https://epoch.ai/data/ai-models), as repackaged by DataHub.

This dataset selects and renames Epoch's columns, writes repeated countries and organization categories once, and adds the compute record table; it does not change Epoch's values. `scripts/fetch.mjs` downloads Epoch's CSVs unchanged into `archive/` and `scripts/build.mjs` rebuilds the tables from them (both in the GitHub repository).
