// Mandi Peti Timer · READY FILE (isse chhedna nahi). Petiyan + din-by-din printing + reel wala buggy code.
#pragma once
#include <algorithm>
#include <deque>
#include <functional>
#include <iostream>
#include <string>
#include <tuple>
#include <vector>
using namespace std;

// R = sada aam, f = fresh aam, . = khaali khaana
using Peti = vector<string>;
struct Dataset { string name; Peti peti; };

inline vector<Dataset> datasets() {
    return {{"Reel ki peti", {"Rfffff", "ffffff", "ffffff", "fffffR"}},
            {"Pinned sawaal", {"Rfff.f", "fffff.", "ffffff", "fffffR"}},
            {"Ek hi sada aam", {"Rfffff", "ffffff", "ffffff", "ffffff"}},
            {"Mandi ki lambi line", {"RffffRffffR"}},
            {"Koi sada nahi", {"fff", "fff"}}};
}

const int DR[4] = {1, -1, 0, 0};
const int DC[4] = {0, 0, 1, -1};

// Reel wala code: pehla sada aam milte hi wahin se BFS. Baaki sade aam baad mein.
inline int buggyDays(Peti g) {
    int rows = g.size(), cols = g[0].size(), days = 0;
    for (int r = 0; r < rows; r++)
        for (int c = 0; c < cols; c++)
            if (g[r][c] == 'R') {
                deque<tuple<int, int, int>> q = {{r, c, 0}};  // BUG: sirf yeh ek
                while (!q.empty()) {
                    auto [a, b, d] = q.front(); q.pop_front();
                    days = max(days, d);
                    for (int k = 0; k < 4; k++) {
                        int nr = a + DR[k], nc = b + DC[k];
                        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && g[nr][nc] == 'f') { g[nr][nc] = 'R'; q.push_back({nr, nc, d + 1}); }
                    }
                }
            }
    for (auto& row : g) if (row.find('f') != string::npos) return -1;
    return days;
}

// Seedha tareeka (reel ka brute force): har din poori peti scan. Sirf printing ke liye.
inline vector<Peti> daily(Peti g) {
    vector<Peti> out = {g};
    int rows = g.size(), cols = g[0].size();
    while (true) {
        vector<pair<int, int>> nw;
        for (int r = 0; r < rows; r++)
            for (int c = 0; c < cols; c++) {
                if (g[r][c] != 'f') continue;
                for (int k = 0; k < 4; k++) {
                    int nr = r + DR[k], nc = c + DC[k];
                    if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && g[nr][nc] == 'R') { nw.push_back({r, c}); break; }
                }
            }
        if (nw.empty()) return out;
        for (auto [r, c] : nw) g[r][c] = 'R';
        out.push_back(g);
    }
}

inline void run(const function<int(const Peti&)>& rotDays) {
    for (auto& ds : datasets()) {
        cout << "=== " << ds.name << " ===\n";
        auto frames = daily(ds.peti);
        for (int d = 0; d < (int)frames.size(); d++) {
            cout << "  din " << d << ":";
            for (int i = 0; i < (int)frames[d].size(); i++) cout << (i ? "  " : " ") << frames[d][i];
            cout << "\n";
        }
        cout << "  tumhara jawab: " << rotDays(ds.peti) << " din\n";
        cout << "  reel wala buggy code: " << buggyDays(ds.peti) << " din\n\n";
    }
}
