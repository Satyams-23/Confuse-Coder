# Exam Set Splitter · READY FILE (isse chhedna nahi). Datasets + printing + reel wala buggy code.
from collections import deque

REEL_KIDS = ["Aditi", "Arjun", "Dev", "Kabir", "Meera", "Riya", "Sam", "Tara"]
REEL_PAIRS = [("Aditi", "Arjun"), ("Aditi", "Meera"), ("Arjun", "Dev"),
              ("Meera", "Tara"), ("Dev", "Kabir"), ("Tara", "Kabir"),
              ("Kabir", "Riya"), ("Kabir", "Sam"), ("Riya", "Sam")]
# Sam ki seat badli: Riya-Sam pair hat gaya
MOVED_PAIRS = [p for p in REEL_PAIRS if p != ("Riya", "Sam")]
# Do room. Room 1 theek, Room 2 mein teen dost ek dusre ke aas paas (triangle)
ROOMS_KIDS = ["Ankit", "Bela", "Chirag", "Diya", "Esha", "Farhan", "Gita"]
ROOMS_PAIRS = [("Ankit", "Bela"), ("Bela", "Chirag"), ("Chirag", "Diya"),
               ("Esha", "Farhan"), ("Farhan", "Gita"), ("Gita", "Esha")]
# 3x3 bench grid: aage-peeche aur bagal wale copy kar sakte (chessboard)
GRID_KIDS = [f"S{r}{c}" for r in range(3) for c in range(3)]
GRID_PAIRS = ([(f"S{r}{c}", f"S{r}{c+1}") for r in range(3) for c in range(2)] +
              [(f"S{r}{c}", f"S{r+1}{c}") for r in range(2) for c in range(3)])

DATASETS = [("Reel ki class", REEL_KIDS, REEL_PAIRS),
            ("Sam ki seat badli", REEL_KIDS, MOVED_PAIRS),
            ("Do room (Room 2 mein triangle)", ROOMS_KIDS, ROOMS_PAIRS),
            ("3x3 bench grid", GRID_KIDS, GRID_PAIRS)]


def build_adj(kids, pairs):
    ix = {k: i for i, k in enumerate(kids)}
    adj = [[] for _ in kids]
    for a, b in pairs:
        adj[ix[a]].append(ix[b])
        adj[ix[b]].append(ix[a])
    return adj


def buggy_two_sets(kids, pairs):
    """Reel wala code: sirf node 0 se BFS, aur same-set check hi nahi. Hamesha HAAN."""
    adj = build_adj(kids, pairs)
    color = [-1] * len(kids)
    color[0] = 0
    q = deque([0])
    while q:
        u = q.popleft()
        for v in adj[u]:
            if color[v] == -1:
                color[v] = 1 - color[u]
                q.append(v)
    return True, {k: "AB"[c] if c != -1 else "?" for k, c in zip(kids, color)}


def is_valid_split(kids, pairs, sets):
    return all(sets.get(k) in ("A", "B") for k in kids) and all(sets[a] != sets[b] for a, b in pairs)


def is_odd_loop(pairs, loop):
    edges = {frozenset(p) for p in pairs}
    if len(loop) < 3 or len(loop) % 2 == 0 or len(set(loop)) != len(loop):
        return False
    return all(frozenset((loop[i], loop[(i + 1) % len(loop)])) in edges for i in range(len(loop)))


def show(ok, info):
    if ok:
        a = [k for k, s in info.items() if s == "A"]
        b = [k for k, s in info.items() if s == "B"]
        print("  HAAN, 2 set kaafi")
        print("  Set A:", ", ".join(a))
        print("  Set B:", ", ".join(b))
    else:
        print("  NAHI, odd loop:", " -> ".join(info + [info[0]]))


def run(two_sets):
    for name, kids, pairs in DATASETS:
        print(f"=== {name} ===")
        ok, info = two_sets(kids, pairs)
        show(ok, info)
        bok, bsets = buggy_two_sets(kids, pairs)
        bad = [f"{a}-{b}" for a, b in pairs if bsets[a] == bsets[b] or "?" in (bsets[a], bsets[b])]
        verdict = "theek" if ok else "GALAT (" + ", ".join(bad) + " same set / bina set)"
        print(f"  reel wala buggy code: HAAN -> {verdict}")
        print()
