# python test_forwards.py starter   (ya solution)
import importlib
import sys
from forwards import DATASETS

mod = importlib.import_module(sys.argv[1] if len(sys.argv) > 1 else "starter")
EXPECT = {
    "Reel ka group": [["Aman", "Bina", "Chetan"], ["Dev", "Esha", "Farhan"], ["Gita", "Harsh"]],
    "Harsh ne Aman ko bheja": [["Aman", "Bina", "Chetan", "Dev", "Esha", "Farhan", "Gita", "Harsh"]],
    "Ek akela": [["Ravi", "Sona"], ["Tara"]],
    "Do alag college": [["X-Asha", "X-Babu"], ["Y-Chris"], ["Y-Dolly"]],
}


def norm(groups):
    return sorted(sorted(g) for g in groups)


tests = []
for name, names, fw in DATASETS:
    tests.append((name, lambda a=names, f=fw, n=name: norm(mod.find_groups(a, f)) == EXPECT[n]))
tests += [
    ("akela insaan = apna group", lambda: norm(mod.find_groups(["A"], [])) == [["A"]]),
    ("A -> B sirf one-way = 2 group", lambda: norm(mod.find_groups(["A", "B"], [("A", "B")])) == [["A"], ["B"]]),
    ("A <-> B = 1 group", lambda: norm(mod.find_groups(["A", "B"], [("A", "B"), ("B", "A")])) == [["A", "B"]]),
    ("lambi line: 2,000 log, 2,000 group", lambda: len(mod.find_groups([f"p{i:04d}" for i in range(2000)], [(f"p{i:04d}", f"p{i+1:04d}") for i in range(1999)])) == 2000),
    ("bada circle: 2,000 log, 1 group", lambda: len(mod.find_groups([f"p{i:04d}" for i in range(2000)], [(f"p{i:04d}", f"p{(i+1) % 2000:04d}") for i in range(2000)])) == 1),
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
