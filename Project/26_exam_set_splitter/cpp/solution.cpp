// Exam Set Splitter · ANSWER.  g++ -std=c++17 solution.cpp -o solution && ./solution
#include "exam.h"

Result two_sets(const vector<string>& kids, const Pairs& pairs) {
    auto adj = build_adj(kids, pairs);
    int n = kids.size();
    vector<int> color(n, -1), parent(n, -1);
    for (int s = 0; s < n; s++) {                 // har room / alag hissa
        if (color[s] != -1) continue;
        color[s] = 0;
        deque<int> q = {s};
        while (!q.empty()) {
            int u = q.front(); q.pop_front();
            for (int v : adj[u]) {
                if (color[v] == -1) {
                    color[v] = 1 - color[u];
                    parent[v] = u;
                    q.push_back(v);
                } else if (color[v] == color[u]) { // same set = NAHI
                    vector<int> uu = {u}, vv = {v};
                    while (parent[uu.back()] != -1) uu.push_back(parent[uu.back()]);
                    while (parent[vv.back()] != -1) vv.push_back(parent[vv.back()]);
                    while (uu.size() > 1 && vv.size() > 1 && uu[uu.size() - 2] == vv[vv.size() - 2]) {
                        uu.pop_back();
                        vv.pop_back();
                    }
                    Result r{false, {}, {}};
                    for (int x : uu) r.loop.push_back(kids[x]);
                    for (int i = (int)vv.size() - 2; i >= 0; i--) r.loop.push_back(kids[vv[i]]);
                    return r;
                }
            }
        }
    }
    Result r{true, {}, {}};
    for (int i = 0; i < n; i++) r.sets[kids[i]] = "AB"[color[i]];
    return r;
}

int main() { run(two_sets); }
