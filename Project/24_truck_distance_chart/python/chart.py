# ============================================================================
#  Truck Distance Chart  ·  READY FILE (Python)  ·  @confuse__coder
#  Is file ko chhedne ki zaroorat nahi. Tumhara kaam starter.py mein hai.
# ============================================================================
INF = float("inf")

# reel ka NH 48 (km). Cities alphabetical, jaise reel ka code padhta hai.
NH48_CITIES = ["Ahmedabad", "Ajmer", "Delhi", "Jaipur", "Mumbai", "Udaipur"]
NH48_ROADS = [("Delhi", "Jaipur", 280), ("Jaipur", "Ajmer", 135),
              ("Ajmer", "Udaipur", 270), ("Udaipur", "Ahmedabad", 260),
              ("Ahmedabad", "Mumbai", 530)]

# bada network: 9 shahar, kai raaste (km lagbhag)
WEST_CITIES = ["Ahmedabad", "Ajmer", "Delhi", "Jaipur", "Jodhpur",
               "Mumbai", "Surat", "Udaipur", "Vadodara"]
WEST_ROADS = [("Delhi", "Jaipur", 280), ("Jaipur", "Ajmer", 135),
              ("Ajmer", "Udaipur", 270), ("Udaipur", "Ahmedabad", 260),
              ("Ahmedabad", "Vadodara", 110), ("Vadodara", "Surat", 150),
              ("Surat", "Mumbai", 285), ("Ajmer", "Jodhpur", 200),
              ("Jodhpur", "Udaipur", 250), ("Jodhpur", "Ahmedabad", 450),
              ("Jaipur", "Jodhpur", 340)]

# twist: one-way sadkein, ek pe cashback (negative). Loop banta hai.
LOOP_CITIES = ["Ahmedabad", "Mumbai", "Surat"]
LOOP_ONEWAY = [("Ahmedabad", "Mumbai", -1200), ("Mumbai", "Ahmedabad", 1000),
               ("Ahmedabad", "Surat", 260), ("Surat", "Mumbai", 285)]


def both_ways(roads):
    """Sadak dono taraf chalti hai: (u, v, w) -> u->v aur v->u."""
    out = []
    for u, v, w in roads:
        out += [(u, v, w), (v, u, w)]
    return out


def km(v):
    return "--" if v == INF else f"{v:,}"


def galat_order(cities, edges):
    """Reel ka bug: loops i, j, k (k sabse andar)."""
    n, ix = len(cities), {c: i for i, c in enumerate(cities)}
    d = [[0 if i == j else INF for j in range(n)] for i in range(n)]
    for u, v, w in edges:
        d[ix[u]][ix[v]] = min(d[ix[u]][ix[v]], w)
    for i in range(n):
        for j in range(n):
            for k in range(n):
                if d[i][k] + d[k][j] < d[i][j]:
                    d[i][j] = d[i][k] + d[k][j]
    return d


def route(cities, nxt, a, b):
    i, j = cities.index(a), cities.index(b)
    if nxt[i][j] is None:
        return []
    p = [i]
    while p[-1] != j and len(p) <= len(cities):
        p.append(nxt[p[-1]][j])
    return [cities[x] for x in p]


def print_chart(cities, d, mark=None):
    ab = [c[:3].upper() for c in cities]
    print("  " + " " * 10 + "".join(f"{a:>7}" for a in ab))
    for i, c in enumerate(cities):
        row = ""
        for j in range(len(cities)):
            s = km(d[i][j])
            if mark and mark[i][j]:
                s = "X" + s
            row += f"{s:>7}"
        print(f"  {c:<10}{row}")


def show(title, cities, edges, floyd_warshall, a="Delhi", b="Mumbai"):
    print(f"\n=== {title} ===")
    d, nxt = floyd_warshall(cities, edges)
    neg = [cities[i] for i in range(len(cities)) if d[i][i] < 0]
    if neg:
        print("  PAISE CHHAAPNE KI MACHINE!")
        print(f"  khud tak doori minus: {', '.join(neg)}  (yeh shahar loop mein hain)")
        return
    print_chart(cities, d)
    r = route(cities, nxt, a, b)
    print(f"  {a} -> {b}: {km(d[cities.index(a)][cities.index(b)])} km via {' > '.join(r)}")
    g = galat_order(cities, edges)
    bad = [[g[i][j] != d[i][j] for j in range(len(cities))] for i in range(len(cities))]
    wrong = sum(map(sum, bad))
    if wrong:
        print(f"  galat order (i, j, k): {wrong} khaane galat  (X = galat)")
        print_chart(cities, g, bad)
    else:
        print("  galat order (i, j, k): is baar sab sahi (kismat!)")


def run(floyd_warshall):
    show("Reel ka NH 48", NH48_CITIES, both_ways(NH48_ROADS), floyd_warshall)
    show("West India network", WEST_CITIES, both_ways(WEST_ROADS), floyd_warshall, b="Surat")
    show("Cashback wali one-way sadak", LOOP_CITIES, LOOP_ONEWAY, floyd_warshall, a="Ahmedabad", b="Surat")
