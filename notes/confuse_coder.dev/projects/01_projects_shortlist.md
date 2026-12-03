# 50 portfolio projects that get you shortlisted (with GitHub links)
*@confuse__coder.dev · Projects EP 01 · Reel: 10 AI projects jo shortlist karwa sakte hain*

---

## 1. Idea in one line
50 projects, 5 categories, har ek ke saath ek real GitHub reference aur ek twist jo use tumhara apna bana de. Pehle EP01 ke 10 AI projects, phir baaki 40.

Ye list job posts se banayi hai, random "top 10" se nahi. Software engineer ki **64% job posts ab AI mention karti hain** (source: InterviewStack, 35,063 Software Engineer postings, updated 26 Nov 2026). India mein data engineering ki demand bhi tezi se badh rahi hai, isliye ek poori category usi pe hai.

## 2. Project kab "count" hota hai
Recruiter ko 20 aadhe repos nahi chahiye. 3-5 aise projects chahiye jo:
- **Deployed hon.** Link khule, chale. Screenshot nahi.
- **Ek mushkil cheez solve karein.** Race condition, retry, cost, scale, security. Todo app mein ye kuch nahi hota.
- **README mein "kya toota, kaise fix kiya" ho.** Interview mein sawaal yahin se aate hain.
- **Tumhara twist ho.** Reference repo copy karna project nahi hai. Neeche har project ke saath ek twist diya hai.

Reference repos **padhne aur idea lene** ke liye hain. Apna version scratch se banao, chhota rakho, par poora finish karo.

## 3. AI & LLM apps (EP01)
| # | Project | Skill | Reference |
|---|---|---|---|
| 1 | Chat with your PDFs | RAG | [rag-from-scratch](https://github.com/langchain-ai/rag-from-scratch) |
| 2 | AI PR reviewer | LLM + webhooks | [pr-agent](https://github.com/The-PR-Agent/pr-agent) |
| 3 | Text-to-SQL | Tool use | [WrenAI](https://github.com/Canner/WrenAI) |
| 4 | Multi-agent researcher | AI agents | [gpt-researcher](https://github.com/assafelovic/gpt-researcher) |
| 5 | Offline voice assistant | Local models | [whisper.cpp](https://github.com/ggml-org/whisper.cpp) |
| 6 | MCP server for your app | MCP | [MCP servers](https://github.com/modelcontextprotocol/servers) |
| 7 | Resume ↔ JD matcher | Embeddings | [Resume-Matcher](https://github.com/srbhr/Resume-Matcher) |
| 8 | Semantic notes search | Vector DB | [khoj](https://github.com/khoj-ai/khoj) |
| 9 | Browser agent | Agentic automation | [browser-use](https://github.com/browser-use/browser-use) |
| 10 | LLM eval harness | Evals | [promptfoo](https://github.com/promptfoo/promptfoo) |

**Twist for each:**
1. **PDF chat:** apne college ke syllabus + previous papers daalo. Har answer ke saath **page number** dikhao, aur jab answer PDF mein na ho toh "nahi pata" bole.
2. **PR reviewer:** GitHub App banao jo sirf ek cheez check kare, jaise secrets ya missing tests, aur comment mein exact line bataye.
3. **Text-to-SQL:** DB user **read-only** rakho. AI ki query chalane se pehle `EXPLAIN` karke dikhao, aur `DROP`/`DELETE` waali query block karo.
4. **Multi-agent researcher:** 3 agents (planner, searcher, writer). Har claim ke saath source link, aur ek "fact-checker" agent jo bina source waali line hata de.
5. **Offline voice assistant:** Hindi + English commands, internet off karke demo video. Laptop pe kitni RAM/CPU li, README mein likho.
6. **MCP server:** apne kisi purane project (expense tracker, todo, notes) ke 3 functions MCP tools bana do, taaki Claude jaisa AI unhe khud call kare.
7. **Resume matcher:** Naukri/LinkedIn ki 1 job post + resume do, output = missing skills ki list aur har skill ke liye 1 mini project idea.
8. **Semantic notes search:** apne class notes pe. "paisa kaise bachaye" search karo toh "budget tips" waala note mile. Keyword search vs semantic search side by side dikhao.
9. **Browser agent:** ek boring kaam automate karo, jaise college portal se attendance nikaalna. Har step ka screenshot log karo, aur payment/login waale pages pe ruk jaaye.
10. **Eval harness:** apne PDF chat (project 1) ke liye 20 test questions likho. Model ya prompt badlo, aur table mein dikhao kaunse tests fail hue. **Ye wahi hai jo production teams karti hain: pehle test, phir release.**

## 4. Backend & developer tools (EP02)
| # | Project | Skill | Reference |
|---|---|---|---|
| 1 | Link shortener with analytics | Hashing, redirects | [dub](https://github.com/dubinc/dub.link) |
| 2 | API rate limiter | Redis, token bucket | [rate-limiter-flexible](https://github.com/animir/node-rate-limiter-flexible) |
| 3 | Webhook inspector + replay | HTTP internals | [webhook-tester](https://github.com/tarampampam/webhook-tester) |
| 4 | Feature-flag service | Gradual rollout | [Unleash](https://github.com/Unleash/unleash) |
| 5 | Terminal dashboard (TUI) | CLI, Go | [bubbletea](https://github.com/charmbracelet/bubbletea) |
| 6 | Job queue with retries | Async workers | [BullMQ](https://github.com/taskforcesh/bullmq) |
| 7 | Uptime monitor + status page | Cron, alerts | [Uptime Kuma](https://github.com/louislam/uptime-kuma) |
| 8 | Build your own Redis | Protocols | [build-your-own-x](https://github.com/codecrafters-io/build-your-own-x) |
| 9 | API gateway | Middleware | [Kong](https://github.com/Kong/kong) |
| 10 | Secret leak scanner | Secure coding | [gitleaks](https://github.com/gitleaks/gitleaks) |

**Twist for each:**
1. Har link ke clicks city + device ke hisaab se, aur ek "expire after 100 clicks" option.
2. 3 algorithms (fixed window, sliding window, token bucket) ek hi API pe, aur load test ka result README mein.
3. Razorpay/Stripe test webhook capture karo aur ek click mein dobara bhejo (replay), signature check ke saath.
4. "10% users ko naya button dikhao" ko live switch karo, bina redeploy ke.
5. Apne laptop ka CPU, RAM, disk aur git status ek terminal screen pe.
6. Email bhejne ka job fail ho toh 3 retry, phir dead-letter queue. Same job do baar na chale (idempotency key).
7. Apni 3 websites monitor karo, down hone pe Telegram alert, aur public status page.
8. Sirf `SET`, `GET`, `EXPIRE` support karo, par asli Redis client se connect ho jaaye.
9. Ek gateway jo 2 services ke aage baithe: auth, rate limit aur logging ek jagah.
10. Pre-commit hook jo `.env` aur API keys commit hone se pehle rok de, aur GitHub Action mein bhi chale.

## 5. Real-time apps (EP03)
| # | Project | Skill | Reference |
|---|---|---|---|
| 1 | Collaborative whiteboard | Canvas + sync | [Excalidraw](https://github.com/excalidraw/excalidraw) |
| 2 | Live co-editing notes | CRDTs | [Yjs](https://github.com/yjs/yjs) |
| 3 | Video meeting app | WebRTC | [LiveKit](https://github.com/livekit/livekit) |
| 4 | Live quiz game | WebSockets | [Socket.IO](https://github.com/socketio/socket.io) |
| 5 | Live bidding auction | Race conditions | [Centrifugo](https://github.com/centrifugal/centrifugo) |
| 6 | Live delivery tracking | GPS streams | [Traccar](https://github.com/traccar/traccar) |
| 7 | Multiplayer game server | State sync | [Colyseus](https://github.com/colyseus/colyseus) |
| 8 | Notification service | Fan-out, queues | [Novu](https://github.com/novuhq/novu) |
| 9 | Team chat with presence | Presence, scale | [Mattermost](https://github.com/mattermost/mattermost) |
| 10 | Live cricket score feed | Server-Sent Events | build from scratch |

**Twist for each:**
1. Class ke liye whiteboard: teacher ka pen sabko dikhe, students sirf "raise hand" kar sakein.
2. Internet band karke edit karo, wapas aao toh dono ke changes bina conflict merge hon. Demo video banao.
3. 1-on-1 mock interview app: video + shared code editor + timer.
4. Kahoot jaisa quiz, 50 bots se load test, aur leaderboard har answer pe update.
5. Do log ek hi second mein bid karein toh **sirf ek jeete**. Ye test se prove karo.
6. Fake delivery boy ka GPS simulate karo, map pe live chale, aur ETA update ho.
7. Chhota 2-player game jahan server decide kare kaun jeeta, client cheat na kar sake.
8. Ek API call se in-app + email + push teeno, user ki preference ke hisaab se.
9. "Online / typing… / seen" teeno dikhao, 2 browser tabs mein demo.
10. Ek fake match ka score SSE se push karo, 1,000 viewers simulate karo, server pe load kitna hai README mein likho.

## 6. SaaS & business (EP04)
| # | Project | Skill | Reference |
|---|---|---|---|
| 1 | Multi-tenant SaaS starter | Multi-tenancy, RBAC | [saas-starter-kit](https://github.com/boxyhq/saas-starter-kit) |
| 2 | Appointment booking | Scheduling, locking | [cal.diy](https://github.com/calcom/cal.diy) |
| 3 | E-signature tool | PDF, audit trail | [Documenso](https://github.com/documenso/documenso) |
| 4 | Customer support inbox | Integrations | [Chatwoot](https://github.com/chatwoot/chatwoot) |
| 5 | Admin panel generator | CRUD, codegen | [refine](https://github.com/refinedev/refine) |
| 6 | GST invoice + UPI payment link | Billing, PDFs | [Invoice Ninja](https://github.com/invoiceninja/invoiceninja) |
| 7 | Subscription billing | Webhooks | [Lago](https://github.com/getlago/lago) |
| 8 | Form / survey builder | Dynamic schemas | [Formbricks](https://github.com/formbricks/formbricks) |
| 9 | Kirana shop POS + inventory | Offline-first | [Open Source POS](https://github.com/opensourcepos/opensourcepos) |
| 10 | Newsletter / email campaigns | Bulk email, queues | [listmonk](https://github.com/knadh/listmonk) |

**Twist for each:**
1. Har company (tenant) ka data alag. Test se prove karo ki company A, company B ka data kabhi na dekh sake.
2. Doctor/salon booking: ek slot do log ek saath book karein toh ek hi mile. Timezone bhi sahi.
3. Sign karne waale ka IP, time aur document hash audit log mein, taaki baad mein badla na ja sake.
4. Email + WhatsApp-style chat ek inbox mein, har ticket ka "first reply time" track ho.
5. Kisi bhi Postgres table se 1 minute mein list + edit screen ban jaaye.
6. GST ke saath invoice PDF, aur UPI QR/payment link jo paid hone pe status khud badle.
7. Monthly plan + usage based charge, payment fail ho toh retry aur email.
8. Drag-drop form builder, responses ka chhota summary page (count, average).
9. Internet jaaye tab bhi bill bane, wapas aaye toh sync. Low stock alert.
10. 10,000 emails queue se bhejo, unsubscribe link aur bounce handling ke saath.

## 7. Data & analytics (EP05)
| # | Project | Skill | Reference |
|---|---|---|---|
| 1 | Product analytics dashboard | Event tracking | [PostHog](https://github.com/PostHog/posthog) |
| 2 | Nightly ETL pipeline | Orchestration | [Airflow](https://github.com/apache/airflow) |
| 3 | Live event stream | Streaming | [Kafka](https://github.com/apache/kafka) |
| 4 | Price / page change tracker | Scraping, diffing | [changedetection.io](https://github.com/dgtlmoon/changedetection.io) |
| 5 | Log search dashboard | Indexing | [OpenObserve](https://github.com/openobserve/openobserve) |
| 6 | Warehouse models with dbt | SQL modelling | [dbt](https://github.com/dbt-labs/dbt) |
| 7 | Self-hosted BI dashboard | BI, SQL | [Metabase](https://github.com/metabase/metabase) |
| 8 | Privacy-friendly web analytics | Aggregation | [Plausible](https://github.com/plausible/analytics) |
| 9 | Data quality checks | Data testing | [Great Expectations](https://github.com/fivetran/great_expectations) |
| 10 | Analyse 1 GB CSV on a laptop | Columnar engines | [DuckDB](https://github.com/duckdb/duckdb) |

**Twist for each:**
1. Apni website ke events (signup, click) track karo aur ek funnel banao: kitne log kis step pe chhod gaye.
2. Roz raat ek public dataset (jaise IPL ya weather) download, clean, aur database mein load. Fail ho toh retry + alert.
3. Fake clicks generate karo → Kafka → live counter dashboard.
4. Amazon/Flipkart product ka price roz check karo, girne pe alert.
5. Apne backend ke logs ek jagah, "error" search 1 second mein.
6. Raw → clean → report, teen layers ke dbt models, har model ka test.
7. Kisi bhi dataset pe 3 dashboards jo ek non-tech dost samajh sake.
8. Bina cookies ke visitors count karo, aur README mein samjhao ki privacy kaise bachi.
9. Pipeline mein check: null values, duplicate rows, galat dates. Check fail toh pipeline ruke.
10. Pandas vs DuckDB, same 1 GB CSV, time ka comparison table README mein.

## 8. Kahan se shuru karein
- **Ek category chuno** jo tumhare target role se match kare: AI engineer → section 3, backend → section 4, data → section 7.
- **Usme se 1 project** jo 2 hafte mein deploy ho sake. Phir doosra.
- Har project ke README mein 3 cheezein: live link, 1 minute ka demo video, "kya toota aur kaise fix kiya".

Star counts aur repo names 3 Dec 2026 ko check kiye. Kuch repos ke naam badle hain (pr-agent, dub, cal.com, dbt, Great Expectations): upar diye links naye naam waale hain.
