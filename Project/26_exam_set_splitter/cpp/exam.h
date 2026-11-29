// Exam Set Splitter · READY FILE (isse chhedna nahi). Datasets + printing + reel wala buggy code.
#pragma once
#include <deque>
#include <iostream>
#include <map>
#include <string>
#include <utility>
#include <vector>
using namespace std;

using Pairs = vector<pair<string, string>>;
struct Result {
    bool ok;
    map<string, char> sets;   // ok == true:  naam -> 'A' / 'B'
    vector<string> loop;      // ok == false: odd loop ke naam
};

inline vector<vector<int>> build_adj(const vector<string>& kids, const Pairs& pairs) {
    map<string, int> ix;
    for (int i = 0; i < (int)kids.size(); i++) ix[kids[i]] = i;
    vector<vector<int>> adj(kids.size());
    for (auto& [a, b] : pairs) {
        adj[ix[a]].push_back(ix[b]);
        adj[ix[b]].push_back(ix[a]);
    }
    return adj;
}

struct Dataset { string name; vector<string> kids; Pairs pairs; };

inline vector<Dataset> datasets() {
    vector<string> reel = {"Aditi", "Arjun", "Dev", "Kabir", "Meera", "Riya", "Sam", "Tara"};
    Pairs rp = {{"Aditi", "Arjun"}, {"Aditi", "Meera"}, {"Arjun", "Dev"}, {"Meera", "Tara"},
                {"Dev", "Kabir"}, {"Tara", "Kabir"}, {"Kabir", "Riya"}, {"Kabir", "Sam"}, {"Riya", "Sam"}};
    Pairs moved(rp.begin(), rp.end() - 1);
    vector<string> rooms = {"Ankit", "Bela", "Chirag", "Diya", "Esha", "Farhan", "Gita"};
    Pairs roomp = {{"Ankit", "Bela"}, {"Bela", "Chirag"}, {"Chirag", "Diya"},
                   {"Esha", "Farhan"}, {"Farhan", "Gita"}, {"Gita", "Esha"}};
    vector<string> grid;
    Pairs gp;
    auto nm = [](int r, int c) { return "S" + to_string(r) + to_string(c); };
    for (int r = 0; r < 3; r++) for (int c = 0; c < 3; c++) grid.push_back(nm(r, c));
    for (int r = 0; r < 3; r++) for (int c = 0; c < 2; c++) gp.push_back({nm(r, c), nm(r, c + 1)});
    for (int r = 0; r < 2; r++) for (int c = 0; c < 3; c++) gp.push_back({nm(r, c), nm(r + 1, c)});
    return {{"Reel ki class", reel, rp}, {"Sam ki seat badli", reel, moved},
            {"Do room (Room 2 mein triangle)", rooms, roomp}, {"3x3 bench grid", grid, gp}};
}

// Reel wala code: sirf node 0 se BFS, same-set check hi nahi. Hamesha HAAN.
inline map<string, char> buggy_two_sets(const vector<string>& kids, const Pairs& pairs) {
    auto adj = build_adj(kids, pairs);
    vector<int> color(kids.size(), -1);
    color[0] = 0;
    deque<int> q = {0};
    while (!q.empty()) {
        int u = q.front(); q.pop_front();
        for (int v : adj[u]) if (color[v] == -1) { color[v] = 1 - color[u]; q.push_back(v); }
    }
    map<string, char> s;
    for (int i = 0; i < (int)kids.size(); i++) s[kids[i]] = color[i] == -1 ? '?' : "AB"[color[i]];
    return s;
}

inline string join(const vector<string>& v, const string& sep) {
    string o;
    for (size_t i = 0; i < v.size(); i++) o += (i ? sep : "") + v[i];
    return o;
}

template <class F>
void run(F two_sets) {
    for (auto& d : datasets()) {
        cout << "=== " << d.name << " ===\n";
        Result r = two_sets(d.kids, d.pairs);
        if (r.ok) {
            vector<string> a, b;
            for (auto& k : d.kids) (r.sets[k] == 'A' ? a : b).push_back(k);
            cout << "  HAAN, 2 set kaafi\n  Set A: " << join(a, ", ") << "\n  Set B: " << join(b, ", ") << "\n";
        } else {
            auto l = r.loop;
            if (!l.empty()) l.push_back(l[0]);
            cout << "  NAHI, odd loop: " << join(l, " -> ") << "\n";
        }
        auto bs = buggy_two_sets(d.kids, d.pairs);
        vector<string> bad;
        for (auto& [a, b] : d.pairs)
            if (bs[a] == bs[b] || bs[a] == '?' || bs[b] == '?') bad.push_back(a + "-" + b);
        cout << "  reel wala buggy code: HAAN -> "
             << (r.ok ? "theek" : "GALAT (" + join(bad, ", ") + " same set / bina set)") << "\n\n";
    }
}
