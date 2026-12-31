"""Charts that describe the three datasets. Run from the project folder:
   python3 make_eda_figures.py
Uses the same loading code as the experiments. It changes no results."""
import os
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import run_more as rm
import agentic_bench as ab

os.makedirs("figures", exist_ok=True)
NAMES = ["Heart_Disease", "NYC_Taxi", "Amazon_Reviews"]
TITLES = ["Heart Disease", "NYC Taxi", "Amazon reviews"]
YES = ["has disease", "tipped", "positive review"]
loaded = [rm.data(n) for n in NAMES]

# Figure A: how common is each answer
fig, ax = plt.subplots(figsize=(8, 4))
shares = [df[t].mean() * 100 for df, t in loaded]
ax.bar(TITLES, shares, color="#0072B2", label="yes")
ax.bar(TITLES, [100 - s for s in shares], bottom=shares, color="#cccccc", label="no")
for i, s in enumerate(shares):
    ax.text(i, s / 2, f"{YES[i]}\n{s:.0f}%", ha="center", va="center", color="white")
ax.set_ylabel("Share of rows (%)")
ax.set_title("How common is the answer we predict?")
ax.legend(loc="upper left", bbox_to_anchor=(1, 1))
fig.tight_layout()
fig.savefig("figures/eda_a_answers.png", dpi=200)

# Figure B: how strongly each column moves with the answer
fig, axes = plt.subplots(1, 3, figsize=(14, 5))
for ax, (df, t), title in zip(axes, loaded, TITLES):
    X = ab.feats(df, t)
    corr = X.corrwith(df[t]).dropna().sort_values(key=abs)
    ax.barh(corr.index, corr.values, color=["#0072B2" if v > 0 else "#D55E00" for v in corr])
    ax.axvline(0, color="black", linewidth=0.8)
    ax.set_xlim(-0.8, 0.8)
    ax.set_title(title)
    ax.set_xlabel("Correlation with the answer")
    print(f"\n{title}: {len(df)} rows, {X.shape[1]} columns, {df[t].mean():.1%} yes")
    miss = df.isna().sum()
    print("Missing values:", miss[miss > 0].to_dict() or "none")
    print(corr.iloc[::-1].round(3).to_string())
fig.suptitle("Which columns carry a signal?")
fig.tight_layout()
fig.savefig("figures/eda_b_signal.png", dpi=200)

# Figure C: the two strongest columns, split by answer
fig, axes = plt.subplots(3, 2, figsize=(10, 10))
for row, ((df, t), title, yes) in enumerate(zip(loaded, TITLES, YES)):
    corr = ab.feats(df, t).corrwith(df[t]).abs().sort_values(ascending=False)
    for ax, col in zip(axes[row], corr.index[:2]):
        lo, hi = df[col].quantile([0.01, 0.99])
        for value, label, colour in [(0, "no", "#999999"), (1, yes, "#0072B2")]:
            ax.hist(df.loc[df[t] == value, col].dropna(), bins=25, range=(lo, hi),
                    density=True, alpha=0.6, label=label, color=colour)
        ax.set_title(f"{title}: {col}")
        ax.set_yticks([])
        ax.legend()
fig.tight_layout()
fig.savefig("figures/eda_c_top_columns.png", dpi=200)
print("\nSaved 3 charts in the figures folder.")
