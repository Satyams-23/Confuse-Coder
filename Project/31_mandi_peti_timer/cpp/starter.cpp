// Mandi Peti Timer · TUMHARA KAAM: sirf rotDays() likho.
// Step 1: SAARE sade aam pehle queue mein daalo (r, c, din=0). Fresh gin lo.
// Step 2: BFS. Har fresh padosi ko 'R' karo, queue mein (din + 1).
// Step 3: fresh bacha? -1. Warna sabse bada din.
#include "peti.h"

int rotDays(const Peti& peti) {
    Peti g = peti;  // g[r][c] = 'R' (sada), 'f' (fresh), '.' (khaali)
    int days = 0;
    // TODO: yahan likho (DR, DC ready hain)
    return days;
}

int main() { run(rotDays); }
