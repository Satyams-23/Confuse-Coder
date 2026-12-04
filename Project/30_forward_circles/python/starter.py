# Forward Circles · TUMHARA KAAM: sirf find_groups() likho.
from forwards import build, run


def find_groups(names, forwards):
    """Return list of groups, har group = names ki list (order koi bhi chalega).

    g, rg = build(names, forwards)   ->  g[u] = jinko u bhejta hai, rg[u] = jo u ko bhejte hain
    Step 1: har dost se DFS (g pe). Jiska kaam khatam, use stack mein daalo.
    Step 2: stack ke top se, ULTE graph (rg) pe DFS. Ek DFS mein jitne mile = ek group.
    """
    groups = []
    # TODO: yahan likho
    return groups


if __name__ == "__main__":
    run(find_groups)
