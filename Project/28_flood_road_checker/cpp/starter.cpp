// Flood Road Checker · TUMHARA KAAM: sirf findBridges() likho.
// disc[u] = DFS mein pahunchne ka number, low[u] = kisi aur raaste se sabse purana disc.
// Rule: tree edge u -> v pe, low[v] > disc[u]  =>  u - v bridge.
// Dhyan: jis SADAK (road id) se aaye, usko doosra raasta mat maano.
#include "roads.h"

vector<Road> findBridges(const vector<string>& areas, const vector<Road>& roads) {
    auto adj = buildAdj(areas, roads);  // adj[u] = {(v, id)}
    vector<Road> bridges;
    // TODO: yahan DFS likho. Bridge mile toh: bridges.push_back(roadKey(areas, u, v));
    return bridges;
}

int main() { run(findBridges); }
