In 1950 a machine learned to solve a maze with 40 calculations; GPT-6 Astra took about 900 trillion trillion. The computing power used to train notable AI models has grown about fourfold a year since 2010. Epoch AI's records of more than 1,100 notable AI models since 1950, with training compute, parameters and estimated cost, updated weekly.

## Coverage and sources

Epoch AI's database of notable AI models as two tidy tables: one row per model with its publication date, developer, country, domain, parameter count, training compute in floating-point operations (FLOP), training dataset size, training time, hardware, power draw and estimated training cost, plus a second table of running maxima of available training-compute estimates among notable models. Epoch counts a model as notable if it advanced the state of the art, is highly cited, saw significant use, was historically significant or cost a lot to train. Many figures are Epoch's estimates rather than numbers the developers published; Epoch's confidence rating is included where supplied.

Updated weekly by a scheduled job that downloads Epoch's CSVs and rebuilds the tables; `archive/sources.json` gives the retrieval date. Numbers quoted below are from the download of 28 November 2026 (1,102 models, the latest published on 10 November 2026).

## What stands out

Across 484 notable models published from January 2010 through November 2026 with available training-compute estimates, a least-squares fit implies a doubling every 5.7 months, or 4.3 times a year. This describes the selected models with available estimates in Epoch AI's 28 November 2026 snapshot; incomplete coverage and estimation uncertainty limit generalization.

The highest recorded point estimate in the notable-model table is OpenAI's GPT-6 Astra (September 2026), at 9.4e26 FLOP, about 3,000 times GPT-3's 3.14e23 FLOP in May 2020. That endpoint comparison is equivalent to a doubling every 6.5 months over 6.3 years.

These are point estimates. Epoch labels GPT-3 Confident and GPT-6 Astra Likely. The generic Likely category allows roughly a factor of 10 either way, but Astra's archived compute notes give a narrower interval of about 5e26 to 2e27 FLOP. The ratio and endpoint growth rate inherit uncertainty in both estimates. Method: the trend is an ordinary least-squares fit of log2(training compute) on publication date; the endpoint ratio is GPT-6 Astra's compute divided by GPT-3's, and its doubling time is the years between them (days / 365.25) x 12 / log2 of that ratio.

## Stories from this data

- [How big a job can AI do now?](https://datahub.io/blog/how-big-a-job-can-ai-do): In 2019 a leading AI could do about three seconds of a person's work. METR, a non-profit, has timed how long a job the best ones can do now.

## Data

`data/notable-models.csv`: one row per notable model (1,102 rows on 28 November 2026; 546 have a training compute estimate, 734 a parameter count, 180 a training cost). Newest first.

- `model`, `publication_date` (YYYY-MM-DD; Epoch writes the 15th when only the month is known and 1 July when only the year is known).
- `organization`, `organization_category` (Industry, Academia, Research collective, Government), `country`: comma-separated where there are several.
- `domain` (Language, Vision, Multimodal, Games, Biology and others) and `task`.
- `parameters`, `training_compute_flop` (pretraining plus fine-tuning, so a fine-tuned model includes its base model), `training_dataset_size` (Epoch's recorded dataset-size value; units vary by model, including words or tokens for language models, and are not normalized; consult the archived source notes before comparing), `training_time_hours`, `training_hardware`, `hardware_quantity`, `training_power_draw_w`, `training_compute_cost_2023_usd` (Epoch's amortised hardware plus energy estimate, in 2023 dollars).
- `confidence`: Epoch's rating for the least certain of compute, parameters and dataset size (Confident, Likely, Speculative, Unknown).
- `notability_criteria`, `model_accessibility` (open weights, API, hosted, unreleased).
- `frontier_model`: in the top 5 by training compute when released (Epoch's flag). `large_scale`: on Epoch's Large-scale AI models list (at least, or possibly at least, 1e23 FLOP).
- `link`: paper, report or announcement.

`data/compute-records.csv`: 41 running maxima of available training-compute estimates among notable models, from 1950 to September 2026. Models are ordered by publication date, with smaller compute first on the same date. The previous-model and ratio columns describe this constructed sequence; same-day release order is unknown.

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
