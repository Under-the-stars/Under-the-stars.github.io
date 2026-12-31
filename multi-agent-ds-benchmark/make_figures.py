"""Draw the three result figures for the paper.

Run from the multi-agent-ds-benchmark folder:   python3 make_figures.py
It reads the CSV files in outputs/ and saves three images in figures/.
"""
import glob
import os

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
import pandas as pd

KEYS = ["dataset", "system", "seed", "label_noise"]
DATASETS = ["Heart_Disease", "NYC_Taxi", "Amazon_Reviews"]
NAMES = {"Heart_Disease": "Heart", "NYC_Taxi": "Taxi", "Amazon_Reviews": "Amazon"}
BLUE, ORANGE, GREY = "#0072B2", "#E69F00", "#999999"


def load(patterns):
    files = [f for p in patterns for f in sorted(glob.glob(p))]
    if not files:
        raise SystemExit(f"No files found for {patterns}. Run this from the project folder.")
    data = pd.concat(map(pd.read_csv, files), ignore_index=True)
    return data.drop_duplicates(KEYS)


def paired_difference(data, dataset, system_a, system_b, condition):
    """Mean of (a - b) in test MCC over the splits, with a 95% bootstrap interval."""
    d = data[data.dataset == dataset]
    if condition is not None:
        d = d[d.label_noise == condition]
    # one value per split (averaging the four conditions when condition is None)
    table = d.groupby(["seed", "system"]).mcc.mean().unstack()
    diff = (table[system_a] - table[system_b]).dropna().to_numpy()
    if len(diff) != 10:
        print(f"WARNING: {dataset} {system_a} vs {system_b} has {len(diff)} splits, not 10")
    rng = np.random.default_rng(0)
    means = rng.choice(diff, (10000, len(diff))).mean(axis=1)
    low, high = np.percentile(means, [2.5, 97.5])
    return diff.mean(), low, high


def difference_figure(data, system_a, system_b, title, filename):
    conditions = [("All four conditions", None, GREY), ("Clean data", 0.0, BLUE),
                  ("30% label noise", 0.30, ORANGE)]
    fig, ax = plt.subplots(figsize=(8, 4.5))
    x = np.arange(len(DATASETS))
    for i, (label, condition, colour) in enumerate(conditions):
        results = [paired_difference(data, ds, system_a, system_b, condition) for ds in DATASETS]
        mean, low, high = map(np.array, zip(*results))
        ax.bar(x + (i - 1) * 0.26, mean, 0.26, color=colour, label=label,
               yerr=[mean - low, high - mean], capsize=3)
        for ds, m, lo, hi in zip(DATASETS, mean, low, high):
            print(f"  {NAMES[ds]:7s} {label:20s} {m:+.3f} ({lo:+.3f} to {hi:+.3f})")
    ax.axhline(0, color="black", linewidth=1)
    ax.set_xticks(x, [NAMES[d] for d in DATASETS])
    ax.set_ylabel("Difference in test MCC")
    ax.set_title(title)
    ax.legend(frameon=False)
    save(fig, filename)


def overfitting_figure(data):
    taxi = data[(data.dataset == "NYC_Taxi") & (data.label_noise == 0)]
    systems = [("Pipeline without Reviewer", "graph_no_reviewer"),
               ("Pipeline with Original Reviewer", "graph_reviewer_fixed")]
    train = [taxi[taxi.system == s].train_mcc.mean() for _, s in systems]
    test = [taxi[taxi.system == s].mcc.mean() for _, s in systems]
    fig, ax = plt.subplots(figsize=(7, 4.5))
    x = np.arange(len(systems))
    for offset, values, label, colour in [(-0.18, train, "Practice (training data)", GREY),
                                          (0.18, test, "Real exam (test data)", BLUE)]:
        bars = ax.bar(x + offset, values, 0.36, label=label, color=colour)
        ax.bar_label(bars, fmt="%.3f", padding=2)
    for (name, _), tr, te in zip(systems, train, test):
        print(f"  {name}: training {tr:.3f}, test {te:.3f}")
    ax.set_xticks(x, [name for name, _ in systems])
    ax.set_ylim(0, max(train + test) * 1.2)
    ax.set_ylabel("MCC")
    ax.set_title("Clean Taxi data: practice score vs real score (10 splits)")
    ax.legend(frameon=False)
    save(fig, "fig_a_practice_vs_real.png")


def save(fig, filename):
    os.makedirs("figures", exist_ok=True)
    fig.tight_layout()
    fig.savefig(os.path.join("figures", filename), dpi=300)
    plt.close(fig)
    print(f"saved figures/{filename}\n")


# Splits 0 to 9: the first run plus the extra splits added later
first = load(["outputs/full_all.csv", "outputs/more_*.csv"])
first = first[(first.system != "autogluon") & first.seed.between(0, 9)]
# Splits 10 to 19: the fresh splits used to test the fix
fresh = load(["outputs/fresh_*.csv"])

print("Figure A")
overfitting_figure(first)
print("Figure B")
difference_figure(first, "graph_reviewer_fixed", "single_agent",
                  "Original Reviewer minus Single pass (splits 0 to 9)", "fig_b_reviewer_vs_single.png")
print("Figure C")
difference_figure(fresh, "graph_reviewer_cv", "graph_reviewer_fixed",
                  "Revised Reviewer minus Original Reviewer (splits 10 to 19)", "fig_c_fix.png")
