// Truck Distance Chart · SOLUTION
// g++ -std=c++17 solution.cpp -o solution && ./solution
#include "chart.h"

Result floyd_warshall(const vector<string>& cities, const vector<Edge>& edges) {
    int n = cities.size();
    Result r;
    r.d.assign(n, vector<long long>(n, INF));
    r.nxt.assign(n, vector<int>(n, -1));
    for (int i = 0; i < n; i++) { r.d[i][i] = 0; r.nxt[i][i] = i; }
    for (auto& e : edges) {
        int u = idx(cities, e.u), v = idx(cities, e.v);
        if (e.w < r.d[u][v]) { r.d[u][v] = e.w; r.nxt[u][v] = v; }
    }
    for (int k = 0; k < n; k++)              // beech wala shahar: SABSE BAHAR
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                if (r.d[i][k] < INF && r.d[k][j] < INF && r.d[i][k] + r.d[k][j] < r.d[i][j]) {
                    r.d[i][j] = r.d[i][k] + r.d[k][j];
                    r.nxt[i][j] = r.nxt[i][k];
                }
    return r;
}

int main() { run(); }
