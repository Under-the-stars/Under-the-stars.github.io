"""Same language-model retry test as Taxi, on Heart Disease. Run: python3 run_llm_heart.py"""
import time
import run_more as rm
from langchain_ollama import OllamaLLM

PATH = "outputs/next_llm_models_heart.csv"
df, target = rm.data("Heart_Disease")
for model in ["mistral", "qwen2.5:7b"]:
    llm = OllamaLLM(model=model)
    llm.invoke("Reply with one word: ready")
    for seed in range(10):
        train, test = rm.ab.make_split(df, target, seed)
        for ln, ir in [(0.0, 0.0), (0.15, 0.05)]:
            tr, _ = rm.ab.corrupt_train(train, target, "Heart_Disease", ln, ir, seed)
            for mode in ["rules", "llm"]:
                if rm.already(PATH, model=model, seed=seed, label_noise=ln, mode=mode):
                    continue
                start = time.time()
                row = rm.run_reviewer(tr, test, target, "Heart_Disease", llm=llm,
                                      strategy_mode=mode, model_check="cv")
                rm.save(PATH, {"model": model, "seed": seed, "label_noise": ln, "mode": mode, **row})
                print(model, seed, ln, mode, round(row["mcc"], 3), f"{time.time() - start:.0f}s",
                      row["strategies"], flush=True)
