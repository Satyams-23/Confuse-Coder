# Projects 🛠️

Sirf dekho mat, **banao**. Har project ka boilerplate ready hai; tum sirf woh core logic likhte ho jo reel mein sikhaya. Built-in tests turant batate hain: **PASSED** ya **FAILED**.

| # | Project | Reel | Concept | Language |
|---|---|---|---|---|
| 01 | [College Timetable Generator](01_college_timetable/) | Recursion EP 11 · Sudoku Solver | Backtracking + pruning | Python + C++ |
| 02 | [Leaderboard Merge](02_leaderboard_merge/) | Recursion EP 12 · Merge Sort | Divide & conquer | Python + C++ |
| 03 | [UPI Change Maker](03_upi_change_maker/) | Recursion EP 13 · Combination Sum | Backtracking with reuse | Python + C++ |
| 04 | [Newspaper Word Puzzle Solver](04_word_puzzle_solver/) | Recursion EP 14 · Word Search | Grid DFS, mark / unmark | Python + C++ |
| 05 | [Auto Fare Learner](05_auto_fare_learner/) | @confuse__coder.dev · AI/ML EP 01 | Gradient descent | Python |
| 06 | [Mutual Friends Finder](06_mutual_friends_finder/) | Graphs EP 01 · What is a Graph | Adjacency list | Python + C++ |
| 07 | [Referral Finder](07_referral_finder/) | Graphs EP 02 · BFS | BFS + shortest path | Python + C++ |
| 08 | [Maze Race · BFS vs DFS](08_maze_race/) | Graphs EP 02 · BFS | Browser race + game 🎮 | Web + Python + C++ |
| 10 | [Brief Checker](10_brief_checker/) | @confuse__coder.dev · DEV 10 · MrBeast clipping | Rule checks (whole-tag regex, 9:16), CPM earnings | Node.js |
| 11 | [Campaign Ranker](11_campaign_ranker/) | @confuse__coder.dev · DEV 11 · GTA 6 clipping | Max cap + country + platform earnings, sort | Node.js |
| 12 | [Mini Clipper](12_mini_clipper/) | @confuse__coder.dev · DEV 12 · free AI clipping tools | Sliding window + top-k no overlap, Whisper + FFmpeg | Python |
| 13 | [Island Counter](13_island_counter/) | Graphs EP 03 · DFS / Number of Islands | Grid DFS flood fill, bounds check (Python -1 trap) | Python + C++ |
| 17 | [Stream Parts](17_stream_parts/) | @confuse__coder.dev · DEV 18 · Carry ka 9 ghante ka GTA 6 stream → clips | Split by time (not line count), prompt per part, yt-dlp sections + FFmpeg 9:16 | Python |
| 18 | [Lyric Visualizer](18_lyric_visualizer/) | @confuse__coder.dev · DEV 24 · 1 Claude skill = ye lyric video | Claude skill: forced alignment (Whisper + demucs), theme + style per song, Remotion springs | Claude skill (Node + Python) |
| 19 | [Auto Route Finder](19_auto_route_finder/) | Graphs EP 06 · Dijkstra | Min-heap of (distance, node), finalize on pop | Python + C++ |
| 20 | [Shaadi Seating](20_shaadi_seating/) | Graphs EP 07 · Union-Find | find + union, path compression, union by size | Python + C++ |
| 21 | [Bijli Network](21_bijli_network/) | Graphs EP 08 · Kruskal MST | Sort wires, skip when find(u) == find(v), stop at n − 1 | Python + C++ |
| 22 | [Cashback Trip Planner](22_cashback_trip/) | Graphs EP 09 · Bellman-Ford | Relax every ticket n − 1 times, one more round to catch a cashback loop | Python + C++ |
| 23 | [Party Brain](23_party_brain/) | AI/ML EP 02 · Neuron → Network | Weighted sum + bias + step; one neuron maxes 3/4 on XOR; 3 neurons in 2 layers get 4/4 | Python |
| 24 | [Truck Distance Chart](24_truck_distance_chart/) | Graphs EP 10 · Floyd-Warshall | Every city as a middle stop, k loop outermost; dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]) | Python + C++ |
| 25 | [Reel Recommender](25_reel_recommender/) | AI/ML EP 03 · Embeddings | Reel = list of numbers; you = average of what you watched; feed = nearest reels by distance | Python |
| 26 | [Exam Set Splitter](26_exam_set_splitter/) | Graphs EP 11 · Bipartite graph | BFS 2-coloring; same color on an edge = odd cycle = not bipartite | Python + C++ |
| 29 | [First AI Call](29_first_ai_call/) | AI/ML S2 EP 01 · First API call | Request body = model + input; key in x-goog-api-key header; answer = steps → model_output → text | Python |
| 33 | [Hidden Line](33_hidden_line/) | AI/ML S2 EP 03 · System prompt | One line above the question changes every answer: ROLE + RULES + FORMAT in system_instruction | Python |
| 34 | [PDF Chat](34_pdf_chat/) | AI/ML S2 EP 04 · RAG | 300 pages, the AI reads only the right few: cosine similarity, top-k search, grounded prompt with NOT FOUND | Python |
| 35 | [Ten Line PDF Bot](35_ten_line_pdf_bot/) | AI/ML S2 EP 05 · LangChain | Vector store + similarity search + chat model; change the AI in one line | Python |
| 36 | [Messy Take](36_messy_take/) | @confuse__coder.dev · DEV 37 · Galtiyon wali recording → edited reel | Claude skill: silence split + Whisper, last good take wins, word-timed captions, Remotion themes | Claude skill (Node + Python) |
| 38 | [Code Made Video](38_code_made_video/) | @confuse__coder.dev · DEV 57 · Code se 3D video | Motion as a function of time, Three.js scene rendered frame by frame with Remotion | Remotion + Three.js (TypeScript) |
| 41 | [7 Real Words](41_seven_real_words/) | @confuse__coder.dev · DEV 68 · Realistic 3D prompt | Textures, normal map, roughness, golden hour, soft shadows, fog and bloom, one button each | Three.js (JavaScript) |
| 00 | [Diwali Card Generator](00_diwali_card_generator/) | @confuse__coder.dev | HTML + Canvas | Web |

## Kaise use karein
1. Project folder kholo, `README.md` padho.
2. `starter` file mein core function likho.
3. Run karo, tests dekho. Atak gaye? Pehle hint padho, phir `solution`.
