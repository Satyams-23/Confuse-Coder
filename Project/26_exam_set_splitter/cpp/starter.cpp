// Exam Set Splitter · TUMHARA KAAM: two_sets() likho.
// g++ -std=c++17 starter.cpp -o starter && ./starter
#include "exam.h"

// Lautao: ok = true + sets (naam -> 'A'/'B'), ya ok = false + loop (odd loop ke naam).
// Steps: har bachche s se BFS (color -1 = khaali), padosi ko ulta rang + parent,
// padosi ka rang same mila -> NAHI, u aur v se parent ke raaste upar chadho jab tak mil na jaayein.
Result two_sets(const vector<string>& kids, const Pairs& pairs) {
    auto adj = build_adj(kids, pairs);
    Result r{true, {}, {}};
    for (auto& k : kids) r.sets[k] = 'A';   // TODO: yeh hata ke BFS likho
    return r;
}

int main() { run(two_sets); }
