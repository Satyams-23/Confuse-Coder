// Forward Circles · TUMHARA KAAM: sirf findGroups() likho.
// Step 1: har dost se DFS (g pe). Jiska kaam khatam, use stack mein daalo.
// Step 2: stack ke top se, ULTE graph (rg) pe DFS. Ek DFS mein jitne mile = ek group.
#include "forwards.h"

vector<Group> findGroups(const vector<string>& names, const vector<Fwd>& fwd) {
    vector<vector<int>> g, rg;
    build(names, fwd, g, rg);  // g[u] = jinko u bhejta hai, rg[u] = jo u ko bhejte hain
    vector<Group> groups;
    // TODO: yahan likho. Group mile toh: groups.push_back(grp);
    return groups;
}

int main() { run(findGroups); }
