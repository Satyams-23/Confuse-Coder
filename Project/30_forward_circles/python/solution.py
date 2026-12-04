# Forward Circles · ANSWER (Kosaraju)
from forwards import build, run


def find_groups(names, forwards):
    g, rg = build(names, forwards)
    n = len(names)
    seen, stack = [False] * n, []

    def dfs1(u):                        # pehli DFS: kaam khatam -> stack
        seen[u] = True
        for v in g[u]:
            if not seen[v]:
                dfs1(v)
        stack.append(u)

    for s in range(n):                  # har dost se, jo abhi tak nahi mila
        if not seen[s]:
            dfs1(s)

    seen = [False] * n
    groups = []

    def dfs2(u, grp):                   # doosri DFS: ULTE graph pe
        seen[u] = True
        grp.append(names[u])
        for v in rg[u]:
            if not seen[v]:
                dfs2(v, grp)

    for u in reversed(stack):           # stack ke top se
        if not seen[u]:
            grp = []
            dfs2(u, grp)
            groups.append(grp)
    return groups


if __name__ == "__main__":
    run(find_groups)
