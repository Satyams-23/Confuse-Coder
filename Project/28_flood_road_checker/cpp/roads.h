// Flood Road Checker · READY FILE (isse chhedna nahi). Shehar ke naqshe + printing + reel wala buggy code.
#pragma once
#include <algorithm>
#include <functional>
#include <iostream>
#include <map>
#include <queue>
#include <set>
#include <string>
#include <utility>
#include <vector>
using namespace std;

using Road = pair<string, string>;
struct Edge { int v, id; };

struct Dataset { string name; vector<string> areas; vector<Road> roads; };

inline vector<Dataset> datasets() {
    vector<string> reel = {"Bazaar", "College", "Ghat", "Hospital", "Mandir", "School", "Station"};
    vector<Road> reelRoads = {{"Bazaar", "Hospital"}, {"Hospital", "Station"}, {"Station", "Bazaar"},
                              {"Station", "College"},  // nadi ka pul
                              {"College", "Mandir"}, {"Mandir", "School"}, {"School", "College"},
                              {"Mandir", "Ghat"}};     // ghat ki kachchi sadak
    vector<Road> newRoads = reelRoads; newRoads.push_back({"Ghat", "School"});
    vector<Road> twoPul = reelRoads;  twoPul.push_back({"Station", "College"});
    vector<string> towns = {"Rampur-1", "Rampur-2", "Rampur-3", "Sitapur-1", "Sitapur-2", "Sitapur-3"};
    vector<Road> townRoads = {{"Rampur-1", "Rampur-2"}, {"Rampur-2", "Rampur-3"},
                              {"Sitapur-1", "Sitapur-2"}, {"Sitapur-2", "Sitapur-3"}, {"Sitapur-3", "Sitapur-1"}};
    return {{"Reel ka shehar", reel, reelRoads},
            {"Ghat-School nayi sadak", reel, newRoads},
            {"Nadi pe do pul", reel, twoPul},
            {"Do alag shehar", towns, townRoads}};
}

// adj[u] = {(v, road_id)}. Road id = roads list mein index.
inline vector<vector<Edge>> buildAdj(const vector<string>& areas, const vector<Road>& roads) {
    map<string, int> ix;
    for (int i = 0; i < (int)areas.size(); i++) ix[areas[i]] = i;
    vector<vector<Edge>> adj(areas.size());
    for (int id = 0; id < (int)roads.size(); id++) {
        int a = ix[roads[id].first], b = ix[roads[id].second];
        adj[a].push_back({b, id});
        adj[b].push_back({a, id});
    }
    return adj;
}

inline Road roadKey(const vector<string>& areas, int u, int v) {
    return areas[u] < areas[v] ? Road{areas[u], areas[v]} : Road{areas[v], areas[u]};
}

// Reel wala code: jis area se aaye, usko skip hi nahi kiya. Hamesha 0 bridge.
inline vector<Road> buggyBridges(const vector<string>& areas, const vector<Road>& roads) {
    auto adj = buildAdj(areas, roads);
    int n = areas.size(), timer = 1;
    vector<int> disc(n, 0), low(n, 0);
    vector<Road> out;
    function<void(int, int)> dfs = [&](int u, int parent) {
        disc[u] = low[u] = timer++;
        for (auto [v, id] : adj[u]) {
            if (disc[v] == 0) {
                dfs(v, u);
                low[u] = min(low[u], low[v]);
                if (low[v] > disc[u]) out.push_back(roadKey(areas, u, v));
            } else {
                low[u] = min(low[u], disc[v]);
            }
        }
    };
    for (int s = 0; s < n; s++) if (disc[s] == 0) dfs(s, -1);
    return out;
}

// Ek sadak hatao: kaun se areas kat jaate hain (jis taraf A-Z pehla area hai, woh 'shehar').
inline vector<string> cutOff(const vector<string>& areas, const vector<Road>& roads, const Road& road) {
    vector<Road> rest = roads;
    for (size_t i = 0; i < rest.size(); i++) {
        auto& r = rest[i];
        if ((r.first == road.first && r.second == road.second) || (r.first == road.second && r.second == road.first)) {
            rest.erase(rest.begin() + i);
            break;
        }
    }
    map<string, vector<string>> adj;
    for (auto& a : areas) adj[a];
    for (auto& [x, y] : rest) { adj[x].push_back(y); adj[y].push_back(x); }
    auto reach = [&](const string& src) {
        set<string> seen = {src};
        queue<string> q; q.push(src);
        while (!q.empty()) {
            string u = q.front(); q.pop();
            for (auto& v : adj[u]) if (!seen.count(v)) { seen.insert(v); q.push(v); }
        }
        return seen;
    };
    auto A = reach(road.first), B = reach(road.second);
    if (A.count(road.second)) return {};
    string city = min(*A.begin(), *B.begin());
    auto& side = A.count(city) ? B : A;
    return vector<string>(side.begin(), side.end());
}

inline void run(vector<Road> (*findBridges)(const vector<string>&, const vector<Road>&)) {
    for (auto& d : datasets()) {
        cout << "=== " << d.name << " ===\n";
        auto got = findBridges(d.areas, d.roads);
        sort(got.begin(), got.end());
        if (got.empty()) cout << "  Critical sadak: koi nahi\n";
        for (auto& br : got) {
            cout << "  BRIDGE " << br.first << " - " << br.second << "  -> toota toh kate: ";
            auto cut = cutOff(d.areas, d.roads, br);
            for (size_t i = 0; i < cut.size(); i++) cout << (i ? ", " : "") << cut[i];
            cout << "\n";
        }
        cout << "  reel wala buggy code: " << buggyBridges(d.areas, d.roads).size() << " bridge\n\n";
    }
}
