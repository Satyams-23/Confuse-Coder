// Flood Road Checker · ANSWER
#include "roads.h"

vector<Road> findBridges(const vector<string>& areas, const vector<Road>& roads) {
    auto adj = buildAdj(areas, roads);
    int n = areas.size(), timer = 1;
    vector<int> disc(n, 0), low(n, 0);
    vector<Road> bridges;
    function<void(int, int)> dfs = [&](int u, int cameBy) {
        disc[u] = low[u] = timer++;
        for (auto [v, id] : adj[u]) {
            if (id == cameBy) continue;  // jis sadak se aaye, woh gino mat
            if (disc[v] == 0) {
                dfs(v, id);
                low[u] = min(low[u], low[v]);
                if (low[v] > disc[u]) bridges.push_back(roadKey(areas, u, v));
            } else {
                low[u] = min(low[u], disc[v]);
            }
        }
    };
    for (int s = 0; s < n; s++) if (disc[s] == 0) dfs(s, -1);  // har alag shehar
    return bridges;
}

int main() { run(findBridges); }
