"""Best-quality AutoGluon on Heart with the planted leak. Run: python3 run_ag_leak_best.py"""
import shutil
import time
from autogluon.tabular import TabularPredictor
import run_more as rm

PATH = "outputs/next_ag_best_leak.csv"
df, target = rm.data("Heart_Disease")
df = rm.ab.add_rid(rm.ab.add_leaky_feature(df.drop(columns=[rm.ab.RID]), target))
for seed in range(10):
    if rm.already(PATH, seed=seed):
        continue
    train, test = rm.ab.make_split(df, target, seed)
    tr, _ = rm.ab.corrupt_train(train, target, "Heart_Disease", 0.0, 0.0, seed)
    folder = f"/tmp/ag_leak_{seed}_{int(time.time())}"
    predictor = TabularPredictor(label=target, eval_metric="mcc", verbosity=0, path=folder).fit(
        tr.drop(columns=[rm.ab.RID]), time_limit=180, presets="best_quality")
    prob = predictor.predict_proba(test.drop(columns=[rm.ab.RID, target])).iloc[:, 1].values
    metrics = rm.ab.score(test[target], (prob >= 0.5).astype(int), prob)
    shutil.rmtree(folder, ignore_errors=True)
    rm.save(PATH, {"seed": seed, "system": "autogluon_best_quality_mcc", **metrics})
    print(seed, round(metrics["mcc"], 3), flush=True)
