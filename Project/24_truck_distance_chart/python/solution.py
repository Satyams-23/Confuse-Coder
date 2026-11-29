# Truck Distance Chart · SOLUTION
from chart import INF, run


def floyd_warshall(cities, edges):
    n, ix = len(cities), {c: i for i, c in enumerate(cities)}
    d = [[0 if i == j else INF for j in range(n)] for i in range(n)]
    nxt = [[i if i == j else None for j in range(n)] for i in range(n)]
    for u, v, w in edges:
        if w < d[ix[u]][ix[v]]:
            d[ix[u]][ix[v]] = w
            nxt[ix[u]][ix[v]] = ix[v]
    for k in range(n):              # beech wala shahar: SABSE BAHAR
        for i in range(n):
            for j in range(n):
                if d[i][k] + d[k][j] < d[i][j]:
                    d[i][j] = d[i][k] + d[k][j]
                    nxt[i][j] = nxt[i][k]
    return d, nxt


if __name__ == "__main__":
    run(floyd_warshall)
