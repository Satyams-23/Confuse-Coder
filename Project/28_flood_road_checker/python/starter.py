# Flood Road Checker · TUMHARA KAAM: sirf find_bridges() likho.
from roads import build_adj, roads_key, run


def find_bridges(areas, roads):
    """Return list of (a, b) bridges, har tuple sorted: roads_key(areas, u, v).

    adj = build_adj(areas, roads)  ->  adj[u] = [(v, road_id), ...]
    disc[u] = DFS mein pahunchne ka number (1, 2, 3, ...)
    low[u]  = kisi aur raaste se sabse purana disc jahan tak wapas ja sakte ho
    Rule: tree edge u -> v pe, low[v] > disc[u]  =>  u - v bridge
    Dhyan: jis SADAK se aaye, usko doosra raasta mat maano.
    """
    adj = build_adj(areas, roads)
    bridges = []
    # TODO: yahan DFS likho
    return bridges


if __name__ == "__main__":
    run(find_bridges)
