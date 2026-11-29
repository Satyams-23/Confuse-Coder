// Truck Distance Chart · TUMHARA KAAM: floyd_warshall() likho.
// g++ -std=c++17 starter.cpp -o starter && ./starter
#include "chart.h"

Result floyd_warshall(const vector<string>& cities, const vector<Edge>& edges) {
    // 1. d: diagonal 0, baaki INF; har edge u->v: d = min(d, w), nxt[u][v] = v
    // 2. k (beech wala) SABSE BAHAR, phir i, phir j:
    //    d[i][k] + d[k][j] < d[i][j] ? update d aur nxt[i][j] = nxt[i][k]
    //    (INF + kuch = overflow, pehle check karo dono INF nahi hain)
    int n = cities.size();
    Result r;
    r.d.assign(n, vector<long long>(n, INF));
    r.nxt.assign(n, vector<int>(n, -1));
    for (int i = 0; i < n; i++) { r.d[i][i] = 0; r.nxt[i][i] = i; }
    // TODO
    return r;
}

int main() { run(); }
