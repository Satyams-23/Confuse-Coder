# Mandi Peti Timer · SOLUTION (pehle khud try karo!)
from collections import deque
from peti import DIRS, run, to_grid


def rot_days(peti):
    g = to_grid(peti)
    rows, cols = len(g), len(g[0])
    q = deque()
    fresh = 0
    for r in range(rows):
        for c in range(cols):
            if g[r][c] == "R":
                q.append((r, c, 0))      # sab ek saath
            elif g[r][c] == "f":
                fresh += 1
    days = 0
    while q:
        r, c, d = q.popleft()
        days = max(days, d)
        for dr, dc in DIRS:
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and g[nr][nc] == "f":
                g[nr][nc] = "R"
                fresh -= 1
                q.append((nr, nc, d + 1))
    return -1 if fresh else days


if __name__ == "__main__":
    run(rot_days)
