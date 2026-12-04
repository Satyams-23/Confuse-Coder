# Flood Road Checker · READY FILE (isse chhedna nahi). Shehar ke naqshe + printing + reel wala buggy code.
from collections import deque
import sys

sys.setrecursionlimit(10000)

REEL_AREAS = ["Bazaar", "College", "Ghat", "Hospital", "Mandir", "School", "Station"]
REEL_ROADS = [("Bazaar", "Hospital"), ("Hospital", "Station"), ("Station", "Bazaar"),
              ("Station", "College"),                       # nadi ka pul
              ("College", "Mandir"), ("Mandir", "School"), ("School", "College"),
              ("Mandir", "Ghat")]                           # ghat ki kachchi sadak
# Pinned comment wala sawaal: Ghat se School nayi sadak
NEW_ROADS = REEL_ROADS + [("Ghat", "School")]
# Nadi pe DO pul (Station-College do baar). Ab koi pul critical nahi.
TWO_PUL = REEL_ROADS + [("Station", "College")]
# Do alag shehar: Rampur ek seedhi line, Sitapur ek gol chakkar
TWO_TOWN_AREAS = ["Rampur-1", "Rampur-2", "Rampur-3", "Sitapur-1", "Sitapur-2", "Sitapur-3"]
TWO_TOWN_ROADS = [("Rampur-1", "Rampur-2"), ("Rampur-2", "Rampur-3"),
                  ("Sitapur-1", "Sitapur-2"), ("Sitapur-2", "Sitapur-3"), ("Sitapur-3", "Sitapur-1")]

DATASETS = [("Reel ka shehar", REEL_AREAS, REEL_ROADS),
            ("Ghat-School nayi sadak", REEL_AREAS, NEW_ROADS),
            ("Nadi pe do pul", REEL_AREAS, TWO_PUL),
            ("Do alag shehar", TWO_TOWN_AREAS, TWO_TOWN_ROADS)]


def build_adj(areas, roads):
    """adj[u] = list of (v, road_id). Road id = roads list mein index."""
    ix = {a: i for i, a in enumerate(areas)}
    adj = [[] for _ in areas]
    for rid, (a, b) in enumerate(roads):
        adj[ix[a]].append((ix[b], rid))
        adj[ix[b]].append((ix[a], rid))
    return adj


def buggy_bridges(areas, roads):
    """Reel wala code: jis area se aaye, usko skip hi nahi kiya. Hamesha 0 bridge."""
    adj = build_adj(areas, roads)
    n = len(areas)
    disc, low, out, timer = [0] * n, [0] * n, [], [1]

    def dfs(u, parent):
        disc[u] = low[u] = timer[0]
        timer[0] += 1
        for v, _ in adj[u]:
            if disc[v] == 0:
                dfs(v, u)
                low[u] = min(low[u], low[v])
                if low[v] > disc[u]:
                    out.append(roads_key(areas, u, v))
            else:
                low[u] = min(low[u], disc[v])
    for s in range(n):
        if disc[s] == 0:
            dfs(s, -1)
    return out


def roads_key(areas, u, v):
    a, b = areas[u], areas[v]
    return (a, b) if a < b else (b, a)


def cut_off(areas, roads, road):
    """Yeh ek sadak hatao: kaun se areas kat jaate hain.
    Jis taraf us hisse ka sabse pehla (A-Z) area hai, woh 'shehar'. Doosri taraf = kata hua."""
    a, b = road
    rest = list(roads)
    for i, r in enumerate(rest):          # sirf EK sadak hatao (do pul hon toh ek bachega)
        if {r[0], r[1]} == {a, b}:
            del rest[i]
            break
    adj = {x: [] for x in areas}
    for x, y in rest:
        adj[x].append(y)
        adj[y].append(x)

    def reach(src):
        seen, q = {src}, deque([src])
        while q:
            u = q.popleft()
            for v in adj[u]:
                if v not in seen:
                    seen.add(v)
                    q.append(v)
        return seen
    side_a, side_b = reach(a), reach(b)
    if b in side_a:
        return []
    city = min(side_a | side_b)
    return sorted(side_b if city in side_a else side_a)


def run(find_bridges):
    for name, areas, roads in DATASETS:
        print(f"=== {name} ===")
        got = sorted(find_bridges(areas, roads))
        if not got:
            print("  Critical sadak: koi nahi")
        for br in got:
            print(f"  BRIDGE {br[0]} - {br[1]}  -> toota toh kate: {', '.join(cut_off(areas, roads, br))}")
        print(f"  reel wala buggy code: {len(buggy_bridges(areas, roads))} bridge")
        print()
