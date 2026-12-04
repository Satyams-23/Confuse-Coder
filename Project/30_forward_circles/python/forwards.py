# Forward Circles · READY FILE (isse chhedna nahi). Dost + forwards + printing + reel wala buggy code.
import sys

sys.setrecursionlimit(10000)

REEL_NAMES = ["Aman", "Bina", "Chetan", "Dev", "Esha", "Farhan", "Gita", "Harsh"]
REEL_FORWARDS = [("Aman", "Bina"), ("Bina", "Chetan"), ("Chetan", "Aman"),     # circle 1
                 ("Chetan", "Dev"),                                           # one-way
                 ("Dev", "Esha"), ("Esha", "Farhan"), ("Farhan", "Dev"),      # circle 2
                 ("Farhan", "Gita"),                                          # one-way
                 ("Gita", "Harsh"), ("Harsh", "Gita")]                        # circle 3
# Pinned comment wala sawaal: Harsh ne Aman ko bhi bhej diya
HARSH_TO_AMAN = REEL_FORWARDS + [("Harsh", "Aman")]
# Ek akela: Tara ko sab bhejte hain, Tara kisi ko nahi
LONER_NAMES = ["Ravi", "Sona", "Tara"]
LONER_FORWARDS = [("Ravi", "Sona"), ("Sona", "Ravi"), ("Sona", "Tara")]
# Do alag college, aapas mein koi forward nahi
TWO_NAMES = ["X-Asha", "X-Babu", "Y-Chris", "Y-Dolly"]
TWO_FORWARDS = [("X-Asha", "X-Babu"), ("X-Babu", "X-Asha"), ("Y-Chris", "Y-Dolly")]

DATASETS = [("Reel ka group", REEL_NAMES, REEL_FORWARDS),
            ("Harsh ne Aman ko bheja", REEL_NAMES, HARSH_TO_AMAN),
            ("Ek akela", LONER_NAMES, LONER_FORWARDS),
            ("Do alag college", TWO_NAMES, TWO_FORWARDS)]


def build(names, forwards):
    """g[u] = jinko u bhejta hai, rg[v] = jo v ko bhejte hain (ulta graph). Index = names mein position."""
    ix = {a: i for i, a in enumerate(names)}
    g = [[] for _ in names]
    rg = [[] for _ in names]
    for a, b in forwards:
        g[ix[a]].append(ix[b])
        rg[ix[b]].append(ix[a])
    return g, rg


def buggy_groups(names, forwards):
    """Reel wala code: doosri DFS bhi purane arrows (g) pe. Neeche ke group mein leak."""
    g, _ = build(names, forwards)
    n = len(names)
    seen, stack = [False] * n, []

    def dfs1(u):
        seen[u] = True
        for v in g[u]:
            if not seen[v]:
                dfs1(v)
        stack.append(u)
    for s in range(n):
        if not seen[s]:
            dfs1(s)
    seen = [False] * n
    out = []

    def dfs2(u, grp):
        seen[u] = True
        grp.append(names[u])
        for v in g[u]:                     # BUG: rg[u] hona chahiye
            if not seen[v]:
                dfs2(v, grp)
    for u in reversed(stack):
        if not seen[u]:
            grp = []
            dfs2(u, grp)
            out.append(grp)
    return out


def feeds(groups, forwards):
    """Kaunsa group kis group ko forward karta hai (group -> group, bina repeat)."""
    gid = {a: i for i, grp in enumerate(groups) for a in grp}
    links = sorted({(gid[a], gid[b]) for a, b in forwards if a in gid and b in gid and gid[a] != gid[b]})
    return links


def run(find_groups):
    for name, names, forwards in DATASETS:
        print(f"=== {name} ===")
        groups = sorted(sorted(grp) for grp in find_groups(names, forwards))
        for grp in groups:
            print(f"  GROUP: {', '.join(grp)}")
        for a, b in feeds(groups, forwards):
            print(f"  [{groups[a][0]}...] -> [{groups[b][0]}...] ko forward karta hai")
        if not groups:
            print("  (koi group nahi mila)")
        print(f"  reel wala buggy code: {len(buggy_groups(names, forwards))} group")
        print()
