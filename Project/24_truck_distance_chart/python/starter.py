# Truck Distance Chart · TUMHARA KAAM: floyd_warshall() likho. Phir: python starter.py
from chart import INF, run


def floyd_warshall(cities, edges):
    """edges = [(se, tak, km)]  (one-way; dono taraf wali sadak do baar aati hai)
    Lautao: (d, nxt)
      d[i][j]   = i se j ki sabse chhoti doori  (na pahunche toh INF)
      nxt[i][j] = i se j jaate waqt agla shahar (index), ya None
    Steps:
      1. d: diagonal 0, baaki INF; har edge u->v: d = min(d, w), nxt[u][v] = v
      2. k (beech wala) SABSE BAHAR, phir i, phir j:
         d[i][k] + d[k][j] < d[i][j] ? update d aur nxt[i][j] = nxt[i][k]
    """
    n, ix = len(cities), {c: i for i, c in enumerate(cities)}
    d = [[0 if i == j else INF for j in range(n)] for i in range(n)]
    nxt = [[i if i == j else None for j in range(n)] for i in range(n)]
    # TODO
    return d, nxt


if __name__ == "__main__":
    run(floyd_warshall)
