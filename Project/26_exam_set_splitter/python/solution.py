# Exam Set Splitter · ANSWER
from collections import deque
from exam import build_adj, run


def two_sets(kids, pairs):
    adj = build_adj(kids, pairs)
    n = len(kids)
    color = [-1] * n
    parent = [-1] * n
    for s in range(n):                      # har room / alag hissa
        if color[s] != -1:
            continue
        color[s] = 0
        q = deque([s])
        while q:
            u = q.popleft()
            for v in adj[u]:
                if color[v] == -1:
                    color[v] = 1 - color[u]
                    parent[v] = u
                    q.append(v)
                elif color[v] == color[u]:  # same set = NAHI
                    return False, odd_loop(kids, parent, u, v)
    return True, {k: "AB"[c] for k, c in zip(kids, color)}


def odd_loop(kids, parent, u, v):
    """u aur v ke BFS raaste upar chadho jab tak mil na jaayein."""
    up_u, up_v = [u], [v]
    while parent[up_u[-1]] != -1:
        up_u.append(parent[up_u[-1]])
    while parent[up_v[-1]] != -1:
        up_v.append(parent[up_v[-1]])
    while len(up_u) > 1 and len(up_v) > 1 and up_u[-2] == up_v[-2]:
        up_u.pop()
        up_v.pop()
    # up_u[-1] == up_v[-1] = milne wala bachcha
    loop = up_u + up_v[-2::-1]
    return [kids[i] for i in loop]


if __name__ == "__main__":
    run(two_sets)
