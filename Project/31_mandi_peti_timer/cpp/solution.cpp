// Mandi Peti Timer · SOLUTION (pehle khud try karo!)
#include "peti.h"

int rotDays(const Peti& peti) {
    Peti g = peti;
    int rows = g.size(), cols = g[0].size(), fresh = 0, days = 0;
    deque<tuple<int, int, int>> q;
    for (int r = 0; r < rows; r++)
        for (int c = 0; c < cols; c++) {
            if (g[r][c] == 'R') q.push_back({r, c, 0});  // sab ek saath
            else if (g[r][c] == 'f') fresh++;
        }
    while (!q.empty()) {
        auto [r, c, d] = q.front(); q.pop_front();
        days = max(days, d);
        for (int k = 0; k < 4; k++) {
            int nr = r + DR[k], nc = c + DC[k];
            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && g[nr][nc] == 'f') {
                g[nr][nc] = 'R'; fresh--; q.push_back({nr, nc, d + 1});
            }
        }
    }
    return fresh ? -1 : days;
}

int main() { run(rotDays); }
