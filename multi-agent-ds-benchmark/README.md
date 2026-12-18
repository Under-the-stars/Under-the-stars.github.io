# Agentic Benchmark: Fair Comparison Results

Author: Shobha Gupta | DATA605 Spring 2026 | Issue #435
Supervisor: Prof. Saggese

## Question

Does a multi-agent LangGraph pipeline with a Reviewer node produce more reliable results than a single-pass pipeline and AutoGluon, especially when the data is corrupted?

## Short answer

- The Reviewer does not improve accuracy. On Heart Disease and Amazon Reviews it is within noise of the single pass, and on NYC Taxi the original Reviewer was clearly worse on clean data.
- The Reviewer is useful for data integrity. It finds injected impossible values and a planted leaked feature that makes other systems report a near-perfect score.
- The Taxi loss came from the Reviewer's own model check, not from its data checks. A fix, specified before it was run and tested on 10 fresh splits per dataset, removes the loss on Taxi and does no harm on the other two datasets (see "The Taxi failure and the fix").

## Why this folder exists

My first results said LangGraph won. When I audited them, the comparison was not fair: the systems used different models and different splits, the corruption had no random seed, the test set was tiny, and models were chosen by F1, which rewards predicting everyone as positive. I rebuilt the benchmark so every system is tested the same way, and the numbers below come from that rebuild. The older claims (for example "only LangGraph detected leakage" and "+16.6% under noise") are not supported and should be ignored.

## Setup

- Systems: always positive (baseline), single agent, graph without reviewer, graph with reviewer, AutoGluon (medium preset, optimised for MCC).
- Every system gets the same stratified split, the same features and the same candidate models. The model is chosen by 3-fold cross-validated MCC on training data only.
- Corruption is seeded and applied to training data only. Four conditions, given as (label flips, impossible values): (0%, 0%), (5%, 2%), (15%, 5%), (30%, 5%). The corrupted rows are recorded, so the Reviewer can be scored as a detector.
- Seeds: 0 to 9 for every dataset in the main results. Seeds 10 to 19 are fresh splits used only to test the fix.
- MCC is the Matthews Correlation Coefficient. 0 means chance and 1 means perfect. An always-positive model scores 0.

## Results (MCC, mean over seeds 0 to 9, original Reviewer)

The single agent and the graph without the reviewer use the same models on the same data, so their scores are identical.

| Dataset | Labels flipped | AutoGluon | Single pass | Graph + Reviewer |
| --- | --- | --- | --- | --- |
| Heart Disease | 0% | 0.635 | 0.646 | 0.650 |
| Heart Disease | 5% | 0.629 | 0.654 | 0.654 |
| Heart Disease | 15% | 0.600 | 0.651 | 0.628 |
| Heart Disease | 30% | 0.482 | 0.504 | 0.466 |
| Amazon Reviews | 0% | 0.591 | 0.597 | 0.597 |
| Amazon Reviews | 5% | 0.597 | 0.587 | 0.587 |
| Amazon Reviews | 15% | 0.568 | 0.549 | 0.553 |
| Amazon Reviews | 30% | 0.524 | 0.527 | 0.527 |
| NYC Taxi | 0% | 0.206 | 0.221 | 0.124 |
| NYC Taxi | 5% | 0.179 | 0.222 | 0.207 |
| NYC Taxi | 15% | 0.206 | 0.222 | 0.208 |
| NYC Taxi | 30% | 0.160 | 0.222 | 0.141 |

Paired differences, Reviewer minus single pass (bootstrap over the 10 splits, 95% interval):

- Amazon: about 0 in every condition.
- Heart: -0.015 pooled (-0.031 to 0.001), -0.038 at 30% noise (-0.078 to -0.001).
- Taxi: -0.052 pooled (-0.068 to -0.038), -0.097 on clean data.

## What the Reviewer catches

- Impossible values: found in the runs where it was measured (precision 1.0, recall 1.0).
- Injected leak (Heart): flagged by the Reviewer, which reported the true score (about 0.65) while the other systems scored a false 1.0. AutoGluon also reaches MCC 1.0 on all 10 splits of the planted leak.
- Flipped labels: detection is imperfect. A nested cross-validation gate removes suspect rows only when that improves the held-out score, so removal is conservative. Per-run detection precision and recall are recorded in the result CSVs (`label_det_prec`, `label_det_rec`).
- Natural leak in NYC Taxi: the Reviewer misses it. Keeping `payment_type` lifts every system from MCC about 0.21 to about 0.91, and no system removed it. A second natural leak, `total_amount`, is in `outputs/nattot_*` and has not been analysed yet.

## The Taxi failure and the fix

On clean Taxi data the original Reviewer scored 0.124 against 0.221 for the single pass, lower on all 10 splits.

Cause: the data checks were not responsible (on clean data they flagged nothing and removed nothing). The Reviewer's separate model check read test-set metrics and called the Taxi model "degenerate", because that model is close to always predicting the majority class. The Reviewer then retried through its strategies in a fixed order and reported the last attempt, without comparing attempts on any held-out score. The retries were worse.

Fix (`model_check="cv"`, `cv_margin=0.02`): the model check uses out-of-fold training metrics instead of test metrics, and a retry replaces the first model only if it beats it by at least 0.02 MCC. The design was fixed before any new split was run, then tested on 10 fresh splits per dataset (seeds 10 to 19). An ablation with no model check (`model_check="off"`) was run as well.

Fixed Reviewer minus original Reviewer (MCC, seeds 10 to 19):

| Dataset | Pooled change (95% interval) | Clean data |
| --- | --- | --- |
| NYC Taxi | +0.049 (0.031 to 0.071) | +0.119 (0.094 to 0.145) |
| Heart Disease | +0.0003 (-0.004 to 0.005) | 0.000 |
| Amazon Reviews | 0.000 | 0.000 |

Fixed Reviewer minus single pass: about -0.005 on Taxi, +0.003 on Heart (interval -0.023 to 0.030) and about -0.004 on Amazon.

Notes:

- The ablation with no model check gives the same Taxi gain, which supports the cause.
- On Taxi and Amazon the fix works by keeping the first model; no retry beat it by the margin. On Heart, retries help slightly under label noise.
- The fresh splits come from the same samples of data, so this is not a test on new datasets.
- The Taxi model is close to always-positive (recall about 1.0, specificity 0.04 to 0.09), so Taxi says little about noise robustness.
- The Heart gap to the single pass was larger on seeds 0 to 9 than on seeds 10 to 19, so it is best read as within noise.

## Limits

- The single agent is a stand-in for a one-pass assistant. I did not run ChatGPT.
- The leak test uses an injected feature that is easy to spot by design.
- AutoGluon used the medium preset in the main tables. A best-quality preset was checked on a subset of splits.
- The Reviewer's impossible-value bounds are written by hand per dataset.
- Rules route the graph. The LLM only writes the plan note and the summary, so these runs do not test LLM decision making.
- The datasets are small tabular classification problems (Heart is 303 rows; Taxi and Amazon use 5,000-row samples).
- A preprint with the full analysis is in preparation.

## Files

- `agentic_bench.py`: the benchmark harness (splits, systems, Reviewer, corruption, metrics, `model_check` modes).
- `run_heart.py`, `run_heart_ag.py`, `run_amazon_ag.py`, `run_taxi.py`, `run_taxi_ag.py`, `run_benchmark.py`, `run_leak.py`: one script per experiment.
- `closing_the_gaps.ipynb`: the fix, the ablation and the fresh-seed runs (`run_fresh`).
- `full_study.ipynb`: the full study notebook.
- `outputs/`: the raw result CSVs the tables come from. `outputs/fresh_*.csv` are the seeds 10 to 19 runs for the fix.

## How to run

1. Start Ollama if you want LLM summaries: `ollama serve`, then `ollama pull llama3.2`.
2. Install: `pip install langgraph langchain-ollama scikit-learn pandas numpy vaderSentiment autogluon.tabular`
3. Put the data where the scripts expect it (Heart Disease CSV, NYC Taxi parquet, Amazon Beauty CSV) and edit the paths at the top of each script.
4. Run one script at a time, for example `python run_heart.py`. Results are written to `outputs/`.

To choose the Reviewer's model check, pass `model_check` to `build_graph`: `"test"` (default, the original behaviour), `"off"` (no model check) or `"cv"` (the fix).
