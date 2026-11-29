// ============================================================================
//  Truck Distance Chart  ·  READY FILE (C++)  ·  @confuse__coder
//  Is file ko chhedne ki zaroorat nahi. Tumhara kaam starter.cpp mein hai.
// ============================================================================
#pragma once
#include <bits/stdc++.h>
using namespace std;

const long long INF = LLONG_MAX / 4;
struct Edge { string u, v; long long w; };
struct Result {
    vector<vector<long long>> d;   // d[i][j] = sabse chhoti doori (INF = pahunch nahi)
    vector<vector<int>> nxt;       // nxt[i][j] = agla shahar (index), -1 = koi nahi
};

// tumhara function (starter.cpp / solution.cpp mein)
Result floyd_warshall(const vector<string>& cities, const vector<Edge>& edges);

// reel ka NH 48 (km). Cities alphabetical, jaise reel ka code padhta hai.
inline vector<string> NH48_CITIES = {"Ahmedabad", "Ajmer", "Delhi", "Jaipur", "Mumbai", "Udaipur"};
inline vector<Edge> NH48_ROADS = {{"Delhi", "Jaipur", 280}, {"Jaipur", "Ajmer", 135},
    {"Ajmer", "Udaipur", 270}, {"Udaipur", "Ahmedabad", 260}, {"Ahmedabad", "Mumbai", 530}};

// bada network: 9 shahar, kai raaste (km lagbhag)
inline vector<string> WEST_CITIES = {"Ahmedabad", "Ajmer", "Delhi", "Jaipur", "Jodhpur",
    "Mumbai", "Surat", "Udaipur", "Vadodara"};
inline vector<Edge> WEST_ROADS = {{"Delhi", "Jaipur", 280}, {"Jaipur", "Ajmer", 135},
    {"Ajmer", "Udaipur", 270}, {"Udaipur", "Ahmedabad", 260}, {"Ahmedabad", "Vadodara", 110},
    {"Vadodara", "Surat", 150}, {"Surat", "Mumbai", 285}, {"Ajmer", "Jodhpur", 200},
    {"Jodhpur", "Udaipur", 250}, {"Jodhpur", "Ahmedabad", 450}, {"Jaipur", "Jodhpur", 340}};

// twist: one-way sadkein, ek pe cashback (negative). Loop banta hai.
inline vector<string> LOOP_CITIES = {"Ahmedabad", "Mumbai", "Surat"};
inline vector<Edge> LOOP_ONEWAY = {{"Ahmedabad", "Mumbai", -1200}, {"Mumbai", "Ahmedabad", 1000},
    {"Ahmedabad", "Surat", 260}, {"Surat", "Mumbai", 285}};

inline vector<Edge> both_ways(const vector<Edge>& roads) {
    vector<Edge> out;
    for (auto& e : roads) { out.push_back(e); out.push_back({e.v, e.u, e.w}); }
    return out;
}

inline int idx(const vector<string>& c, const string& s) { return int(find(c.begin(), c.end(), s) - c.begin()); }

inline string km(long long v) {
    if (v >= INF / 2) return "--";
    string s = to_string(llabs(v)), o;
    for (int i = 0; i < (int)s.size(); i++) { if (i && (s.size() - i) % 3 == 0) o += ','; o += s[i]; }
    return (v < 0 ? "-" : "") + o;
}

// Reel ka bug: loops i, j, k (k sabse andar)
inline vector<vector<long long>> galat_order(const vector<string>& c, const vector<Edge>& edges) {
    int n = c.size();
    vector<vector<long long>> d(n, vector<long long>(n, INF));
    for (int i = 0; i < n; i++) d[i][i] = 0;
    for (auto& e : edges) d[idx(c, e.u)][idx(c, e.v)] = min(d[idx(c, e.u)][idx(c, e.v)], e.w);
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            for (int k = 0; k < n; k++)
                if (d[i][k] < INF && d[k][j] < INF && d[i][k] + d[k][j] < d[i][j]) d[i][j] = d[i][k] + d[k][j];
    return d;
}

inline vector<string> route(const vector<string>& c, const vector<vector<int>>& nxt, const string& a, const string& b) {
    int i = idx(c, a), j = idx(c, b);
    if (nxt[i][j] < 0) return {};
    vector<int> p = {i};
    while (p.back() != j && (int)p.size() <= (int)c.size()) p.push_back(nxt[p.back()][j]);
    vector<string> r;
    for (int x : p) r.push_back(c[x]);
    return r;
}

inline void print_chart(const vector<string>& c, const vector<vector<long long>>& d, const vector<vector<bool>>* mark = nullptr) {
    printf("  %10s", "");
    for (auto& s : c) { string a = s.substr(0, 3); for (auto& ch : a) ch = toupper(ch); printf("%7s", a.c_str()); }
    printf("\n");
    for (int i = 0; i < (int)c.size(); i++) {
        printf("  %-10s", c[i].c_str());
        for (int j = 0; j < (int)c.size(); j++) {
            string s = km(d[i][j]);
            if (mark && (*mark)[i][j]) s = "X" + s;
            printf("%7s", s.c_str());
        }
        printf("\n");
    }
}

inline void show(const string& title, const vector<string>& c, const vector<Edge>& edges, const string& a = "Delhi", const string& b = "Mumbai") {
    printf("\n=== %s ===\n", title.c_str());
    Result r = floyd_warshall(c, edges);
    int n = c.size();
    vector<string> neg;
    for (int i = 0; i < n; i++) if (r.d[i][i] < 0) neg.push_back(c[i]);
    if (!neg.empty()) {
        printf("  PAISE CHHAAPNE KI MACHINE!\n  khud tak doori minus: ");
        for (int i = 0; i < (int)neg.size(); i++) printf("%s%s", i ? ", " : "", neg[i].c_str());
        printf("  (yeh shahar loop mein hain)\n");
        return;
    }
    print_chart(c, r.d);
    auto rt = route(c, r.nxt, a, b);
    printf("  %s -> %s: %s km via ", a.c_str(), b.c_str(), km(r.d[idx(c, a)][idx(c, b)]).c_str());
    for (int i = 0; i < (int)rt.size(); i++) printf("%s%s", i ? " > " : "", rt[i].c_str());
    printf("\n");
    auto g = galat_order(c, edges);
    vector<vector<bool>> bad(n, vector<bool>(n));
    int wrong = 0;
    for (int i = 0; i < n; i++) for (int j = 0; j < n; j++) { bad[i][j] = g[i][j] != r.d[i][j]; wrong += bad[i][j]; }
    if (wrong) { printf("  galat order (i, j, k): %d khaane galat  (X = galat)\n", wrong); print_chart(c, g, &bad); }
    else printf("  galat order (i, j, k): is baar sab sahi (kismat!)\n");
}

inline void run() {
    show("Reel ka NH 48", NH48_CITIES, both_ways(NH48_ROADS));
    show("West India network", WEST_CITIES, both_ways(WEST_ROADS), "Delhi", "Surat");
    show("Cashback wali one-way sadak", LOOP_CITIES, LOOP_ONEWAY, "Ahmedabad", "Surat");
}
