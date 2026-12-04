# Flood Road Checker · ANSWER
from roads import build_adj, roads_key, run


def find_bridges(areas, roads):
    adj = build_adj(areas, roads)
    n = len(areas)
    disc, low = [0] * n, [0] * n
    timer = [1]
    bridges = []

    def dfs(u, came_by):
        disc[u] = low[u] = timer[0]
        timer[0] += 1
        for v, rid in adj[u]:
            if rid == came_by:          # jis sadak se aaye, woh gino mat
                continue
            if disc[v] == 0:
                dfs(v, rid)
                low[u] = min(low[u], low[v])
                if low[v] > disc[u]:
                    bridges.append(roads_key(areas, u, v))
            else:
                low[u] = min(low[u], disc[v])

    for s in range(n):                  # har alag shehar
        if disc[s] == 0:
            dfs(s, -1)
    return bridges


if __name__ == "__main__":
    run(find_bridges)
