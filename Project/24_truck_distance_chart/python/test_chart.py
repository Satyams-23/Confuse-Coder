# python test_chart.py          -> solution check
# python test_chart.py starter  -> tumhara code check
import sys, importlib, heapq
from chart import (INF, NH48_CITIES, NH48_ROADS, WEST_CITIES, WEST_ROADS,
                   LOOP_CITIES, LOOP_ONEWAY, both_ways, route)

fw = importlib.import_module(sys.argv[1] if len(sys.argv) > 1 else "solution").floyd_warshall
ok = total = 0


def check(name, got, want):
    global ok, total
    total += 1
    ok += got == want
    print(("PASS " if got == want else "FAIL ") + name + ("" if got == want else f"  got={got} want={want}"))


def dijkstra_all(cities, edges):
    ix = {c: i for i, c in enumerate(cities)}
    adj = {i: [] for i in range(len(cities))}
    for u, v, w in edges:
        adj[ix[u]].append((ix[v], w))
    out = []
    for s in range(len(cities)):
        dist = [INF] * len(cities)
        dist[s] = 0
        pq = [(0, s)]
        while pq:
            dd, u = heapq.heappop(pq)
            if dd > dist[u]:
                continue
            for v, w in adj[u]:
                if dd + w < dist[v]:
                    dist[v] = dd + w
                    heapq.heappush(pq, (dist[v], v))
        out.append(dist)
    return out


C, E = NH48_CITIES, both_ways(NH48_ROADS)
d, nxt = fw(C, E)
D, A, M = C.index("Delhi"), C.index("Ahmedabad"), C.index("Mumbai")
check("NH48: Delhi -> Ahmedabad = 945 (reel ka bug yahin tha)", d[D][A], 945)
check("NH48: Delhi -> Mumbai = 1475", d[D][M], 1475)
check("NH48: chart symmetric", all(d[i][j] == d[j][i] for i in range(6) for j in range(6)), True)
check("NH48: poora chart = Dijkstra x6", d, dijkstra_all(C, E))
check("NH48: raasta Delhi -> Mumbai", route(C, nxt, "Delhi", "Mumbai"),
      ["Delhi", "Jaipur", "Ajmer", "Udaipur", "Ahmedabad", "Mumbai"])

W, WE = WEST_CITIES, both_ways(WEST_ROADS)
dw, nw = fw(W, WE)
check("West: poora chart = Dijkstra x9", dw, dijkstra_all(W, WE))
r = route(W, nw, "Delhi", "Surat")
cost = sum(min(w for u, v, w in WE if (u, v) == (a, b)) for a, b in zip(r, r[1:])) if r else None
check("West: raasta ka total = chart ki doori", cost, dw[W.index("Delhi")][W.index("Surat")])

dl, _ = fw(LOOP_CITIES, LOOP_ONEWAY)
check("Loop: Ahmedabad khud tak minus (paise chhaapne ki machine)", dl[0][0] < 0, True)
check("Loop: Surat khud tak 0 (loop mein nahi)", dl[2][2], 0)
print(f"\n{ok}/{total} PASS")
