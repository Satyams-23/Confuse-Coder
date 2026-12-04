// Forward Circles · READY FILE (isse chhedna nahi). Dost + forwards + printing + reel wala buggy code.
#pragma once
#include <algorithm>
#include <functional>
#include <iostream>
#include <map>
#include <set>
#include <string>
#include <utility>
#include <vector>
using namespace std;

using Fwd = pair<string, string>;
using Group = vector<string>;
struct Dataset { string name; vector<string> names; vector<Fwd> fwd; };

inline vector<Dataset> datasets() {
    vector<string> reel = {"Aman", "Bina", "Chetan", "Dev", "Esha", "Farhan", "Gita", "Harsh"};
    vector<Fwd> reelFwd = {{"Aman", "Bina"}, {"Bina", "Chetan"}, {"Chetan", "Aman"},  // circle 1
                           {"Chetan", "Dev"},                                        // one-way
                           {"Dev", "Esha"}, {"Esha", "Farhan"}, {"Farhan", "Dev"},   // circle 2
                           {"Farhan", "Gita"},                                       // one-way
                           {"Gita", "Harsh"}, {"Harsh", "Gita"}};                    // circle 3
    vector<Fwd> harsh = reelFwd; harsh.push_back({"Harsh", "Aman"});
    return {{"Reel ka group", reel, reelFwd},
            {"Harsh ne Aman ko bheja", reel, harsh},
            {"Ek akela", {"Ravi", "Sona", "Tara"}, {{"Ravi", "Sona"}, {"Sona", "Ravi"}, {"Sona", "Tara"}}},
            {"Do alag college", {"X-Asha", "X-Babu", "Y-Chris", "Y-Dolly"},
             {{"X-Asha", "X-Babu"}, {"X-Babu", "X-Asha"}, {"Y-Chris", "Y-Dolly"}}}};
}

// g[u] = jinko u bhejta hai, rg[v] = jo v ko bhejte hain (ulta graph). Index = names mein position.
inline void build(const vector<string>& names, const vector<Fwd>& fwd, vector<vector<int>>& g, vector<vector<int>>& rg) {
    map<string, int> ix;
    for (int i = 0; i < (int)names.size(); i++) ix[names[i]] = i;
    g.assign(names.size(), {});
    rg.assign(names.size(), {});
    for (auto& [a, b] : fwd) { g[ix[a]].push_back(ix[b]); rg[ix[b]].push_back(ix[a]); }
}

// Reel wala code: doosri DFS bhi purane arrows (g) pe. Neeche ke group mein leak.
inline vector<Group> buggyGroups(const vector<string>& names, const vector<Fwd>& fwd) {
    vector<vector<int>> g, rg;
    build(names, fwd, g, rg);
    int n = names.size();
    vector<bool> seen(n, false);
    vector<int> st;
    function<void(int)> dfs1 = [&](int u) {
        seen[u] = true;
        for (int v : g[u]) if (!seen[v]) dfs1(v);
        st.push_back(u);
    };
    for (int s = 0; s < n; s++) if (!seen[s]) dfs1(s);
    seen.assign(n, false);
    vector<Group> out;
    function<void(int, Group&)> dfs2 = [&](int u, Group& grp) {
        seen[u] = true; grp.push_back(names[u]);
        for (int v : g[u]) if (!seen[v]) dfs2(v, grp);  // BUG: rg[u] hona chahiye
    };
    for (int i = n - 1; i >= 0; i--) if (!seen[st[i]]) { Group grp; dfs2(st[i], grp); out.push_back(grp); }
    return out;
}

inline void run(vector<Group> (*findGroups)(const vector<string>&, const vector<Fwd>&)) {
    for (auto& d : datasets()) {
        cout << "=== " << d.name << " ===\n";
        auto groups = findGroups(d.names, d.fwd);
        for (auto& grp : groups) sort(grp.begin(), grp.end());
        sort(groups.begin(), groups.end());
        map<string, int> gid;
        for (int i = 0; i < (int)groups.size(); i++) for (auto& a : groups[i]) gid[a] = i;
        for (auto& grp : groups) {
            cout << "  GROUP: ";
            for (size_t i = 0; i < grp.size(); i++) cout << (i ? ", " : "") << grp[i];
            cout << "\n";
        }
        set<pair<int, int>> links;
        for (auto& [a, b] : d.fwd) if (gid.count(a) && gid.count(b) && gid[a] != gid[b]) links.insert({gid[a], gid[b]});
        for (auto& [a, b] : links) cout << "  [" << groups[a][0] << "...] -> [" << groups[b][0] << "...] ko forward karta hai\n";
        if (groups.empty()) cout << "  (koi group nahi mila)\n";
        cout << "  reel wala buggy code: " << buggyGroups(d.names, d.fwd).size() << " group\n\n";
    }
}
