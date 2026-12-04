# Mandi Peti Timer · TUMHARA KAAM: sirf rot_days() likho.
from collections import deque
from peti import DIRS, run, to_grid


def rot_days(peti):
    """Kitne din mein poori peti sadegi? Koi aam kabhi nahi sadega toh -1.

    g = to_grid(peti)   ->  g[r][c] = 'R' (sada), 'f' (fresh), '.' (khaali)
    Step 1: SAARE sade aam pehle queue mein daalo (r, c, din=0). Fresh gin lo.
    Step 2: BFS. Har fresh padosi ko 'R' karo, queue mein (din + 1).
    Step 3: fresh bacha? -1. Warna sabse bada din.
    """
    days = 0
    # TODO: yahan likho
    return days


if __name__ == "__main__":
    run(rot_days)
