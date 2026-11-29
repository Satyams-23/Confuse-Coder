# Exam Set Splitter · TUMHARA KAAM: two_sets() likho. Phir: python starter.py
from collections import deque
from exam import build_adj, run


def two_sets(kids, pairs):
    """kids = naam ki list, pairs = [(a, b)] jo ek dusre ki copy kar sakte hain.
    Lautao:
      (True, {naam: "A" ya "B"})   agar 2 set kaafi hain
      (False, [odd loop ke naam])  agar nahi, jaise ["Kabir", "Riya", "Sam"]
    Steps:
      1. adj = build_adj(kids, pairs); color = [-1] * n; parent = [-1] * n
      2. HAR bachche s se (agar color[s] == -1): color[s] = 0, BFS (deque, popleft)
      3. padosi v khaali? color[v] = 1 - color[u], parent[v] = u, queue mein daalo
      4. padosi v ka rang == u ka rang? -> NAHI. Loop: u aur v se parent ke
         raaste upar chadho jab tak dono raaste mil na jaayein.
    """
    adj = build_adj(kids, pairs)
    # TODO
    return True, {k: "A" for k in kids}


if __name__ == "__main__":
    run(two_sets)
