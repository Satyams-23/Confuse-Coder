# python test_roads.py starter   (ya solution)
import importlib
import sys
from roads import DATASETS

mod = importlib.import_module(sys.argv[1] if len(sys.argv) > 1 else "starter")
EXPECT = {
    "Reel ka shehar": [("College", "Station"), ("Ghat", "Mandir")],
    "Ghat-School nayi sadak": [("College", "Station")],
    "Nadi pe do pul": [("Ghat", "Mandir")],
    "Do alag shehar": [("Rampur-1", "Rampur-2"), ("Rampur-2", "Rampur-3")],
}
tests = []
for name, areas, roads in DATASETS:
    tests.append((name, lambda a=areas, r=roads, n=name: sorted(mod.find_bridges(a, r)) == EXPECT[n]))
tests += [
    ("ek hi sadak = bridge", lambda: mod.find_bridges(["A", "B"], [("A", "B")]) == [("A", "B")]),
    ("triangle = koi bridge nahi", lambda: mod.find_bridges(["A", "B", "C"], [("A", "B"), ("B", "C"), ("C", "A")]) == []),
    ("lambi line: 2,000 area, 1,999 bridge", lambda: len(mod.find_bridges([f"x{i:04d}" for i in range(2000)], [(f"x{i:04d}", f"x{i+1:04d}") for i in range(1999)])) == 1999),
    ("tuple sorted (chhota naam pehle)", lambda: all(a < b for a, b in mod.find_bridges(["Z", "A"], [("Z", "A")]))),
    ("akela area, koi sadak nahi", lambda: mod.find_bridges(["A"], []) == []),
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
