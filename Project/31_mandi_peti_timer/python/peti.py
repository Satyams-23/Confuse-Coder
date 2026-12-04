# Mandi Peti Timer · READY FILE (isse chhedna nahi). Petiyan + din-by-din printing + reel wala buggy code.
from collections import deque

# R = sada aam, f = fresh aam, . = khaali khaana
REEL = ["Rfffff",
        "ffffff",
        "ffffff",
        "fffffR"]
# Pinned comment wala sawaal: upar-right kone ke dono padosi khaane khaali
PINNED = ["Rfff.f",
          "fffff.",
          "ffffff",
          "fffffR"]
EK_HI_SADA = ["Rfffff",
              "ffffff",
              "ffffff",
              "ffffff"]
LAMBI_LINE = ["RffffRffffR"]
SAB_FRESH = ["fff",
             "fff"]

DATASETS = [("Reel ki peti", REEL),
            ("Pinned sawaal", PINNED),
            ("Ek hi sada aam", EK_HI_SADA),
            ("Mandi ki lambi line", LAMBI_LINE),
            ("Koi sada nahi", SAB_FRESH)]

DIRS = [(1, 0), (-1, 0), (0, 1), (0, -1)]


def to_grid(peti):
    """String list -> list of lists, taaki aam ko 'R' mark kar sako."""
    return [list(row) for row in peti]


def buggy_days(peti):
    """Reel wala code: pehla sada aam milte hi wahin se BFS. Baaki sade aam baad mein."""
    g = to_grid(peti)
    rows, cols = len(g), len(g[0])
    days = 0
    for r in range(rows):
        for c in range(cols):
            if g[r][c] == "R":
                q = deque([(r, c, 0)])              # BUG: sirf yeh ek
                while q:
                    a, b, d = q.popleft()
                    days = max(days, d)
                    for dr, dc in DIRS:
                        nr, nc = a + dr, b + dc
                        if 0 <= nr < rows and 0 <= nc < cols and g[nr][nc] == "f":
                            g[nr][nc] = "R"
                            q.append((nr, nc, d + 1))
    fresh = sum(row.count("f") for row in g)
    return -1 if fresh else days


def daily(peti):
    """Seedha tareeka (reel ka brute force): har din poori peti scan. Sirf printing ke liye."""
    g = to_grid(peti)
    frames = ["".join(row) for row in g]
    out = [frames]
    while True:
        new = [(r, c) for r, row in enumerate(g) for c, x in enumerate(row) if x == "f"
               and any(0 <= r + dr < len(g) and 0 <= c + dc < len(row) and g[r + dr][c + dc] == "R" for dr, dc in DIRS)]
        if not new:
            return out
        for r, c in new:
            g[r][c] = "R"
        out.append(["".join(row) for row in g])


def show(rows):
    return "  ".join(rows)


def run(rot_days):
    for name, peti in DATASETS:
        print(f"=== {name} ===")
        for d, rows in enumerate(daily(peti)):
            print(f"  din {d}: {show(rows)}")
        print(f"  tumhara jawab: {rot_days(peti)} din")
        print(f"  reel wala buggy code: {buggy_days(peti)} din")
        print()
