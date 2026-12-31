"""Extra experiments for the paper. Run from the multi-agent-ds-benchmark folder.

    python3 run_more.py total      # why total_amount is missed (quick)
    python3 run_more.py off        # model check off on splits 0 to 9
    python3 run_more.py checks     # switch off one Reviewer check at a time, and fewer retries
    python3 run_more.py ag         # best-quality AutoGluon (optimising MCC), all 10 splits
    python3 run_more.py llm mistral qwen2.5    # other local models pick the retry strategy
    python3 run_more.py quick      # 1 minute smoke test on Heart

Results go to outputs/next_*.csv, saved after every run. If it stops, run the same
command again and it carries on from where it was.
"""
import os
import shutil
import sys
import time
import warnings

warnings.filterwarnings("ignore")
import pandas as pd

import agentic_bench as ab

ab.cv_gain_from_dropping.__defaults__ = ((0,),)  # same setting as the main runs
os.makedirs("outputs", exist_ok=True)

HEART_CSV = os.path.expanduser("~/Downloads/archive/heart_disease_cleveland.csv")
NYC_PARQUET = os.path.expanduser("~/Downloads/yellow_tripdata_2024-01.parquet")
AMAZON_CSV = "data/amazon_beauty_50k.csv"
NAMES = ["Heart_Disease", "NYC_Taxi", "Amazon_Reviews"]
_cache = {}


def load_amazon_csv(path, n=5000, seed=42):
    # copied from closing_the_gaps.ipynb
    from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer
    d = pd.read_csv(path).dropna(subset=["text", "title", "rating"])
    d = d[(d.text.str.len() > 0)].sample(n=min(n, len(d)), random_state=seed).reset_index(drop=True)
    sia = SentimentIntensityAnalyzer()
    out = pd.DataFrame({
        "text_length": d.text.str.len(), "title_length": d.title.astype(str).str.len(),
        "word_count": d.text.str.split().str.len(), "exclaim_count": d.text.str.count("!"),
        "upper_ratio": d.text.apply(lambda s: sum(c.isupper() for c in s) / max(len(s), 1)),
        "vader_text": d.text.apply(lambda s: sia.polarity_scores(s)["compound"]),
        "vader_title": d.title.astype(str).apply(lambda s: sia.polarity_scores(s)["compound"]),
        "helpful_vote": d.helpful_vote, "verified": d.verified.astype(int),
        "sentiment": (d.rating >= 4).astype(int)})
    return out, "sentiment"


def data(name):
    if name not in _cache:
        if name == "Heart_Disease":
            df, t = ab.load_heart(HEART_CSV)
        elif name == "NYC_Taxi":
            df, t = ab.load_nyc(NYC_PARQUET, n=5000)
        else:
            df, t = load_amazon_csv(AMAZON_CSV, n=5000)
        _cache[name] = (ab.add_rid(df), t)
    return _cache[name]


def already(path, **key):
    if not os.path.exists(path):
        return False
    d = pd.read_csv(path)
    mask = pd.Series(True, index=d.index)
    for column, value in key.items():
        mask &= d[column] == value
    return bool(mask.any())


def save(path, row):
    old = pd.read_csv(path) if os.path.exists(path) else pd.DataFrame()
    pd.concat([old, pd.DataFrame([row])], ignore_index=True).to_csv(path, index=False)


def run_reviewer(train, test, target, name, llm=None, **settings):
    app = ab.build_graph(use_reviewer=True, llm=llm, reviewer_mode="fixed", **settings)
    out = ab.run_graph(app, train, test, target, name)
    return {**out["metrics"], "retries": out.get("retry_count", 0),
            "dropped_columns": ",".join(out.get("drop_cols", [])),
            "rows_dropped_impossible": len(out.get("dropped_impossible", [])),
            "rows_dropped_label": len(out.get("dropped_label", [])),
            "strategies": " > ".join(h["strategy"] for h in out.get("history", []))}


def model_check_off(names=NAMES, seeds=range(10)):
    path = "outputs/next_model_check_off.csv"
    for name in names:
        df, target = data(name)
        for seed in seeds:
            train, test = ab.make_split(df, target, seed)
            for ln, ir in ab.DEFAULT_CONDITIONS:
                if already(path, dataset=name, seed=seed, label_noise=ln):
                    continue
                tr, _ = ab.corrupt_train(train, target, name, ln, ir, seed)
                row = run_reviewer(tr, test, target, name, model_check="off")
                save(path, {"dataset": name, "seed": seed, "label_noise": ln,
                            "system": "graph_reviewer_nomodel", **row})
                print(name, seed, ln, round(row["mcc"], 3), flush=True)


# each entry: functions in agentic_bench to replace, and graph settings
NOTHING = lambda *a, **k: {}
VARIANTS = {
    "full": ({}, {}),
    "no_impossible_check": ({"impossible_mask": lambda df, ds: pd.Series(False, index=df.index)}, {}),
    "no_single_column_check": ({"leakage_suspects": NOTHING}, {}),
    "no_score_jump_check": ({"score_jump_leaks": NOTHING}, {}),
    "no_leak_checks": ({"leakage_suspects": NOTHING, "score_jump_leaks": NOTHING}, {}),
    "no_label_check":({"label_issue_scores": lambda X, y: None}, {}),
    "max_1_retry": ({}, {"max_retries": 1}),
    "max_2_retries": ({}, {"max_retries": 2}),
}


def check_ablation(names=NAMES, seeds=range(10)):
    """Revised Reviewer (model_check="cv") with one thing switched off at a time."""
    path = "outputs/next_check_ablation.csv"
    cases = [(name, "noisy", 0.15, 0.05) for name in names]
    cases.append(("Heart_Disease", "planted_leak", 0.0, 0.0))
    for name, case, ln, ir in cases:
        df, target = data(name)
        if case == "planted_leak":
            df = ab.add_rid(ab.add_leaky_feature(df.drop(columns=[ab.RID]), target))
        for seed in seeds:
            train, test = ab.make_split(df, target, seed)
            tr, _ = ab.corrupt_train(train, target, name, ln, ir, seed)
            for variant, (patches, settings) in VARIANTS.items():
                if already(path, dataset=name, case=case, seed=seed, variant=variant):
                    continue
                originals = {f: getattr(ab, f) for f in patches}
                try:
                    for f, replacement in patches.items():
                        setattr(ab, f, replacement)
                    row = run_reviewer(tr, test, target, name, model_check="cv", **settings)
                finally:
                    for f, original in originals.items():
                        setattr(ab, f, original)
                save(path, {"dataset": name, "case": case, "seed": seed, "variant": variant, **row})
                print(name, case, seed, variant, round(row["mcc"], 3), flush=True)


def total_amount():
    """The score-jump check only starts at 0.85 training MCC. What does total_amount reach?"""
    path = "outputs/next_total_amount.csv"
    df, target = ab.load_nyc(NYC_PARQUET, n=5000)
    raw = pd.read_parquet(NYC_PARQUET, columns=["total_amount"])
    df = df.copy()
    df["total_amount"] = raw.loc[df.index, "total_amount"].values
    df = ab.add_rid(df)
    for seed in range(10):
        if already(path, seed=seed):
            continue
        train, _ = ab.make_split(df, target, seed)
        X, y = ab.feats(train, target), train[target].astype(int)
        base = ab._cv_mcc(X, y)
        drop = base - ab._cv_mcc(X.drop(columns=["total_amount"]), y)
        save(path, {"seed": seed, "train_cv_mcc": base, "drop_without_total_amount": drop,
                    "passes_0.85_floor": base >= 0.85, "passes_0.30_drop": drop > 0.30})
        print(f"split {seed}: training MCC {base:.3f}, falls by {drop:.3f} without total_amount", flush=True)


def autogluon_best(seeds=range(10)):
    from autogluon.tabular import TabularPredictor
    path = "outputs/next_ag_best_mcc.csv"
    for name in NAMES:
        df, target = data(name)
        for seed in seeds:
            train, test = ab.make_split(df, target, seed)
            for ln, ir in [(0.0, 0.0), (0.30, 0.05)]:
                if already(path, dataset=name, seed=seed, label_noise=ln):
                    continue
                tr, _ = ab.corrupt_train(train, target, name, ln, ir, seed)
                folder = f"/tmp/ag_best_{name}_{seed}_{int(time.time())}"
                predictor = TabularPredictor(label=target, eval_metric="mcc", verbosity=0, path=folder).fit(
                    tr.drop(columns=[ab.RID]), time_limit=180, presets="best_quality", dynamic_stacking=False)
                prob = predictor.predict_proba(test.drop(columns=[ab.RID, target])).iloc[:, 1].values
                metrics = ab.score(test[target], (prob >= 0.5).astype(int), prob)
                shutil.rmtree(folder, ignore_errors=True)
                save(path, {"dataset": name, "seed": seed, "label_noise": ln,
                            "system": "autogluon_best_quality_mcc", **metrics})
                print(name, seed, ln, round(metrics["mcc"], 3), flush=True)


def other_models(models):
    from langchain_ollama import OllamaLLM
    path = "outputs/next_llm_models.csv"
    df, target = data("NYC_Taxi")
    for model in models:
        llm = OllamaLLM(model=model)
        llm.invoke("Reply with one word: ready")  # stops early if the model is not available
        for seed in range(10):
            train, test = ab.make_split(df, target, seed)
            for ln, ir in [(0.0, 0.0), (0.15, 0.05)]:
                tr, _ = ab.corrupt_train(train, target, "NYC_Taxi", ln, ir, seed)
                for mode in ["rules", "llm"]:
                    if already(path, model=model, seed=seed, label_noise=ln, mode=mode):
                        continue
                    row = run_reviewer(tr, test, target, "NYC_Taxi", llm=llm, strategy_mode=mode, model_check="cv")
                    save(path, {"model": model, "seed": seed, "label_noise": ln, "mode": mode, **row})
                    print(model, seed, ln, mode, row["strategies"], flush=True)


if __name__ == "__main__":
    part = sys.argv[1] if len(sys.argv) > 1 else ""
    if part == "off":
        model_check_off()
    elif part == "checks":
        check_ablation()
    elif part == "total":
        total_amount()
    elif part == "ag":
        autogluon_best()
    elif part == "llm" and len(sys.argv) > 2:
        other_models(sys.argv[2:])
    elif part == "quick":
        check_ablation(names=["Heart_Disease"], seeds=range(1))
        model_check_off(names=["Heart_Disease"], seeds=range(1))
        print("Smoke test finished. Delete outputs/next_*.csv before the real runs.")
    else:
        print(__doc__)
