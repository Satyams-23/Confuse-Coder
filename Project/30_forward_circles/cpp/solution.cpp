// Forward Circles · ANSWER (Kosaraju)
#include "forwards.h"

vector<Group> findGroups(const vector<string>& names, const vector<Fwd>& fwd) {
    vector<vector<int>> g, rg;
    build(names, fwd, g, rg);
    int n = names.size();
    vector<bool> seen(n, false);
    vector<int> st;
    function<void(int)> dfs1 = [&](int u) {      // pehli DFS: kaam khatam -> stack
        seen[u] = true;
        for (int v : g[u]) if (!seen[v]) dfs1(v);
        st.push_back(u);
    };
    for (int s = 0; s < n; s++) if (!seen[s]) dfs1(s);

    seen.assign(n, false);
    vector<Group> groups;
    function<void(int, Group&)> dfs2 = [&](int u, Group& grp) {  // doosri DFS: ULTE graph pe
        seen[u] = true; grp.push_back(names[u]);
        for (int v : rg[u]) if (!seen[v]) dfs2(v, grp);
    };
    for (int i = n - 1; i >= 0; i--)             // stack ke top se
        if (!seen[st[i]]) { Group grp; dfs2(st[i], grp); groups.push_back(grp); }
    return groups;
}

int main() { run(findGroups); }
