"""Ready-made part of Next Word Bot (AI/ML S1 EP04). Don't edit; write count_next(), chances() and predict() in starter.py."""
import random

# the bot's whole "internet": 12 lines of mummy-talk
TEXT = """
beta khana kha lo .
beta khana kha lo phir padhai karo .
beta garam khana kha lo .
beta jaldi kha lo thanda ho jayega .
beta pehle kha lo phir phone chalao .
beta doodh pi lo aur kha lo .
beta kha lo warna mummy gussa .
beta thoda aur kha le .
beta kuch toh kha le .
beta tumne kha liya kya .
beta phone rakho .
beta padhai karo .
"""


def generate(start, table, predict, greedy=True, seed=0, max_words=12):
    """The ChatGPT loop: predict the next word, append it, repeat until '.'"""
    rng = random.Random(seed)
    out = [start]
    while len(out) < max_words and out[-1] != ".":
        w = predict(out[-1], table, greedy, rng)
        if w is None:
            break
        out.append(w)
    return " ".join(out)


def run(count_next, chances, predict):
    words = TEXT.split()
    table = count_next(words)

    print('=== 1. "kha" KE BAAD KYA AAYA? (counts) ===')
    print("  ", dict(table.get("kha", {})))

    print('\n=== 2. CHANCES: "beta, khana kha ___" ===')
    ch = chances("kha", table)
    for w, p in sorted(ch.items(), key=lambda kv: -kv[1]):
        print(f"  {w:6} {p * 100:4.0f}%")

    print('\n=== 3. HAMESHA TOP WORD (greedy) ===')
    print("  ", generate("beta", table, predict, greedy=True))

    print('\n=== 4. REGENERATE (chance ke hisaab se, 4 baar) ===')
    for s in range(4):
        print("  ", generate("beta", table, predict, greedy=False, seed=s))

    print("\n=== 5. TESTS ===")
    ok = True

    def check(name, cond):
        nonlocal ok
        ok &= bool(cond)
        print(f"  [{'PASS' if cond else 'FAIL'}] {name}")

    check('"kha" ke baad: lo 7, le 2, liya 1', dict(table.get("kha", {})) == {"lo": 7, "le": 2, "liya": 1})
    check('"." ke baad kuch count nahi (naya sentence)', "." not in table)
    check("chances ka total = 1", abs(sum(ch.values()) - 1) < 1e-9)
    check('"lo" = 70%', abs(ch.get("lo", 0) - 0.7) < 1e-9)
    check("greedy: beta khana kha lo .", generate("beta", table, predict, greedy=True) == "beta khana kha lo .")
    check("greedy har baar same", len({generate("beta", table, predict, True, seed=s) for s in range(5)}) == 1)
    check("regenerate se jawab badalta hai", len({generate("beta", table, predict, False, seed=s) for s in range(8)}) > 1)
    check("anjaana word -> None", predict("pizza", table, True, random.Random(0)) is None)
    print("\n" + ("Sab pass! Tumhara bot ChatGPT wala loop chala raha hai." if ok else "Kuch fail hua. Functions dobara dekho."))
