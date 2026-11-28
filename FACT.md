# Fact check: ai-notable-models

Claims (README "What stands out", numbers from the Epoch download of 2026-11-28):

- The largest training run in the notable table is GPT-6 Astra (OpenAI, 2026-09-03), 9.4e26 FLOP, confidence Likely; it is also the last row of `data/compute-records.csv`.
- That is about 3,000 times GPT-3 175B (davinci) (2020-05-28, 3.14e23 FLOP, Confident).
- Over those 6.3 years (days / 365.25) that is a doubling every 6.5 months, or 3.6 times a year. Doubling time = years x 12 / log2(ratio); growth a year = ratio^(1/years).
- An ordinary least-squares fit of log2(training_compute_flop) on publication date (years since 2010-01-01, days / 365.25), over all 484 notable models with a compute value published on or after 2010-01-01, gives 2.10 doublings a year: a doubling every 5.7 months, 4.3 times a year.
- GPT-6 Astra's archived compute notes give an approximate interval of 5e26 to 2e27 FLOP (README caveat; the command prints the matching sentence).
- Counts quoted in the README: 1,102 models, 546 with compute, 734 with parameters, 180 with cost, latest publication 2026-11-10, 41 compute records.
- PACK.md also uses: 26 models at or above 1e25 FLOP, the first GPT-4 (Mar 2023) at 2.1e25 FLOP (Likely), 16 of them published since 1 January 2025.

Recompute (run in the dataset root; Python 3 standard library only, reads the published CSVs):

```sh
python3 -I - <<'PY'
import csv,math,datetime as dt
N=list(csv.DictReader(open("data/notable-models.csv",encoding="utf-8")))
R=list(csv.DictReader(open("data/compute-records.csv",encoding="utf-8")))
D=lambda s:dt.date.fromisoformat(s)
C=[r for r in N if r["training_compute_flop"]]
top=max(C,key=lambda r:float(r["training_compute_flop"]))
print("rows",len(N),"| with compute",len(C),"| parameters",sum(1 for r in N if r["parameters"]),"| cost",sum(1 for r in N if r["training_compute_cost_2023_usd"]),"| latest date",max(r["publication_date"] for r in N),"| records",len(R))
print("largest:",top["model"],top["organization"],top["publication_date"],top["training_compute_flop"],top["confidence"],"| last record row:",R[-1]["model"])
a=next(r for r in R if r["model"]=="GPT-3 175B (davinci)");g4=next(r for r in R if r["model"]=="GPT-4 (Mar 2023)")
yrs=(D(top["publication_date"])-D(a["publication_date"])).days/365.25;ratio=float(top["training_compute_flop"])/float(a["training_compute_flop"])
print("GPT-3:",a["publication_date"],a["training_compute_flop"],a["confidence"],"| GPT-4:",g4["publication_date"],g4["training_compute_flop"],g4["confidence"])
print("largest/GPT-3 ratio %.0f over %.2f years: doubling every %.1f months, %.2fx a year"%(ratio,yrs,12*yrs/math.log2(ratio),ratio**(1/yrs)))
P=[((D(r["publication_date"])-D("2010-01-01")).days/365.25,math.log2(float(r["training_compute_flop"]))) for r in C if r["publication_date"]>="2010-01-01"]
mx=sum(p[0] for p in P)/len(P);my=sum(p[1] for p in P)/len(P)
s=sum((x-mx)*(y-my) for x,y in P)/sum((x-mx)**2 for x,_ in P)
print("OLS log2(compute) on date, models since 2010-01-01: n %d, %.3f doublings a year, doubling every %.1f months, %.2fx a year"%(len(P),s,12/s,2**s))
big=[r for r in C if float(r["training_compute_flop"])>=1e25]
print("models >=1e25 FLOP:",len(big),"| first:",min(big,key=lambda r:r["publication_date"])["model"],min(r["publication_date"] for r in big),"| published 2025-01-01 on:",sum(1 for r in big if r["publication_date"]>="2025-01-01"))
fm=[r for r in N if r["frontier_model"]=="true" and r["publication_date"]>="2025-01-01"]
import re
print("Astra notes:",re.findall(r"[^.]*5e26[^.]*\.?",open("archive/notable_ai_models.csv",encoding="utf-8").read())[:1])
print("frontier models published 2025-01-01 on:",len(fm),"| US-only:",sum(1 for r in fm if r["country"]=="United States of America"),"| China-only:",sum(1 for r in fm if r["country"]=="China"))
PY
```

Output (2026-11-28 build):

```
rows 1102 | with compute 546 | parameters 734 | cost 180 | latest date 2026-11-10 | records 41
largest: GPT-6 Astra OpenAI 2026-09-03 9.4e+26 Likely | last record row: GPT-6 Astra
GPT-3: 2020-05-28 3.14e+23 Confident | GPT-4: 2023-03-15 2.1e+25 Likely
largest/GPT-3 ratio 2994 over 6.27 years: doubling every 6.5 months, 3.59x a year
OLS log2(compute) on date, models since 2010-01-01: n 484, 2.099 doublings a year, doubling every 5.7 months, 4.28x a year
models >=1e25 FLOP: 26 | first: GPT-4 (Mar 2023) 2023-03-15 | published 2025-01-01 on: 16
Astra notes: [' See more detailed estimate in this notebook, yielding a CI of ~[5e26, 2e27] FLOP.']
frontier models published 2025-01-01 on: 7 | US-only: 7 | China-only: 0
```

Things to check:

- GPT-6 Astra's and GPT-3's values and confidence against `archive/notable_ai_models.csv` (columns `Training compute (FLOP)`, `Confidence`) and the live table at https://epoch.ai/data/ai-models.
- That the record table is a running maximum (same-day ties smallest first) and that no notable model has a larger compute value than GPT-6 Astra (the script's `largest` line checks the whole table, not just the record table).
- The licence quote against https://epoch.ai/data/ai-models ("Citations" and FAQ) and `archive/epoch-ai-models-page.html`.
- The confidence-band wording (3x / 10x / 31x, 90% intervals) against the estimation page (`archive/epoch-ai-models-documentation-estimation.html`).
- After a weekly refresh these numbers can change; re-run the command and update the README if they do.
