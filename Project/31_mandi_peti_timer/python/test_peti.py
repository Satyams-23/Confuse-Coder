# python test_peti.py starter   (ya solution)
import importlib
import sys
from peti import DATASETS

mod = importlib.import_module(sys.argv[1] if len(sys.argv) > 1 else "starter")
EXPECT = {"Reel ki peti": 4, "Pinned sawaal": -1, "Ek hi sada aam": 8, "Mandi ki lambi line": 2, "Koi sada nahi": -1}

tests = [(name, lambda p=peti, n=name: mod.rot_days(p) == EXPECT[n]) for name, peti in DATASETS]
tests += [
    ("sirf khaali khaane = 0 din", lambda: mod.rot_days(["...", "..."]) == 0),
    ("sab pehle se sade = 0 din", lambda: mod.rot_days(["RR", "RR"]) == 0),
    ("ek akela fresh, koi sada nahi = -1", lambda: mod.rot_days(["f"]) == -1),
    ("diagonal se nahi phailta = -1", lambda: mod.rot_days(["R.", ".f"]) == -1),
    ("cold storage: 300 x 300, ek kona = 598 din", lambda: mod.rot_days(["R" + "f" * 299] + ["f" * 300] * 299) == 598),
]
ok = 0
for name, fn in tests:
    try:
        passed = fn()
    except Exception as e:  # noqa: BLE001
        passed = False
        name += f"  ({type(e).__name__})"
    ok += passed
    print(("PASS " if passed else "FAIL ") + name)
print(f"{ok}/{len(tests)} passed")
