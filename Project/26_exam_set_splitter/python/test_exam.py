# python test_exam.py          -> solution check
# python test_exam.py starter  -> tumhara code check
import sys, importlib
from exam import DATASETS, REEL_KIDS, REEL_PAIRS, is_valid_split, is_odd_loop

two_sets = importlib.import_module(sys.argv[1] if len(sys.argv) > 1 else "solution").two_sets
ok = total = 0


def check(name, cond):
    global ok, total
    total += 1
    ok += bool(cond)
    print(("PASS " if cond else "FAIL ") + name)


want = {"Reel ki class": False, "Sam ki seat badli": True,
        "Do room (Room 2 mein triangle)": False, "3x3 bench grid": True}
for name, kids, pairs in DATASETS:
    got, info = two_sets(kids, pairs)
    check(f"{name}: {'HAAN' if want[name] else 'NAHI'}", got == want[name])
    if want[name]:
        check(f"{name}: har jodi alag set", got and is_valid_split(kids, pairs, info))
    else:
        check(f"{name}: sahi odd loop", (not got) and is_odd_loop(pairs, info))

got, info = two_sets(["Solo"], [])
check("akela bachcha: HAAN", got and info.get("Solo") in ("A", "B"))
print(f"\n{ok}/{total} tests pass")
sys.exit(0 if ok == total else 1)
