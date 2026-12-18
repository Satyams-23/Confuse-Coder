# 50 portfolio projects that get you shortlisted (with GitHub links)
*@confuse__coder.dev · Projects EP 01 · Reel: 10 AI projects that can get you shortlisted*

---

## 1. Idea in one line
50 projects in 5 categories, each with a real GitHub reference and a twist that makes it your own. First EP01's 10 AI projects, then the other 40.

This list is built from job posts, not a random "top 10". **64% of software engineer job posts now mention AI** (source: InterviewStack, 35,063 Software Engineer postings, updated 26 Nov 2026). Demand for data engineering in India is also growing fast, so one whole category is about that.

## 2. When a project "counts"
A recruiter doesn't want 20 half-done repos. They want 3-5 projects that:
- **Are deployed.** The link opens and works. Not a screenshot.
- **Solve one hard thing.** A race condition, retries, cost, scale, security. A todo app has none of these.
- **Have "what broke and how I fixed it" in the README.** That's where interview questions come from.
- **Have your twist.** Copying a reference repo isn't a project. Each project below comes with a twist.

The reference repos are for **reading and getting ideas**. Build your own version from scratch; keep it small, but finish it completely.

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
1. **PDF chat:** use your college syllabus + previous papers. Show the **page number** with every answer, and have it say "I don't know" when the answer isn't in the PDF.
2. **PR reviewer:** build a GitHub App that checks just one thing, like secrets or missing tests, and names the exact line in its comment.
3. **Text-to-SQL:** keep the DB user **read-only**. Show an `EXPLAIN` before running the AI's query, and block `DROP`/`DELETE` queries.
4. **Multi-agent researcher:** 3 agents (planner, searcher, writer). A source link with every claim, and a "fact-checker" agent that removes any line without a source.
5. **Offline voice assistant:** Hindi + English commands, a demo video with the internet off. Write in the README how much RAM/CPU it used on your laptop.
6. **MCP server:** turn 3 functions of one of your old projects (expense tracker, todo, notes) into MCP tools, so an AI like Claude can call them itself.
7. **Resume matcher:** give it 1 job post from Naukri/LinkedIn + a resume; the output = a list of missing skills and 1 mini project idea per skill.
8. **Semantic notes search:** on your class notes. Search "how to save money" and get the "budget tips" note. Show keyword search vs semantic search side by side.
9. **Browser agent:** automate one boring task, like pulling your attendance from the college portal. Log a screenshot of every step, and make it stop on payment/login pages.
10. **Eval harness:** write 20 test questions for your PDF chat (project 1). Change the model or prompt, and show in a table which tests failed. **This is exactly what production teams do: test first, then release.**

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
1. Clicks per link by city + device, and an "expire after 100 clicks" option.
2. 3 algorithms (fixed window, sliding window, token bucket) on the same API, with load test results in the README.
3. Capture a Razorpay/Stripe test webhook and resend it in one click (replay), with a signature check.
4. Switch "show the new button to 10% of users" live, without a redeploy.
5. Your laptop's CPU, RAM, disk and git status on one terminal screen.
6. If an email job fails, 3 retries, then a dead-letter queue. The same job must never run twice (idempotency key).
7. Monitor your 3 websites, a Telegram alert when one goes down, and a public status page.
8. Support only `SET`, `GET`, `EXPIRE`, but let a real Redis client connect to it.
9. A gateway in front of 2 services: auth, rate limiting and logging in one place.
10. A pre-commit hook that stops `.env` and API keys before they're committed, also running in a GitHub Action.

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
1. A whiteboard for a class: everyone sees the teacher's pen, students can only "raise hand".
2. Edit with the internet off; when you're back, both people's changes merge without conflict. Make a demo video.
3. A 1-on-1 mock interview app: video + a shared code editor + a timer.
4. A Kahoot-like quiz, load tested with 50 bots, with the leaderboard updating on every answer.
5. When two people bid in the same second, **only one wins**. Prove it with a test.
6. Simulate a fake delivery person's GPS, moving live on a map, with the ETA updating.
7. A small 2-player game where the server decides who won, so the client can't cheat.
8. In-app + email + push from one API call, based on the user's preference.
9. Show "online / typing… / seen", with a demo in 2 browser tabs.
10. Push a fake match's score over SSE, simulate 1,000 viewers, and write the server load in the README.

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
1. Each company's (tenant's) data is separate. Prove with a test that company A can never see company B's data.
2. Doctor/salon booking: when two people book one slot at the same time, only one gets it. Timezones correct too.
3. The signer's IP, time and document hash in an audit log, so it can't be changed later.
4. Email + WhatsApp-style chat in one inbox, tracking the "first reply time" of every ticket.
5. A list + edit screen from any Postgres table in 1 minute.
6. An invoice PDF with GST, and a UPI QR/payment link whose status changes by itself when it's paid.
7. A monthly plan + a usage-based charge; if a payment fails, retry and email.
8. A drag-drop form builder, with a small summary page for responses (count, average).
9. Bills still work when the internet goes; they sync when it's back. A low-stock alert.
10. Send 10,000 emails through a queue, with an unsubscribe link and bounce handling.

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
1. Track your website's events (signup, click) and build a funnel: how many people dropped off at which step.
2. Every night, download a public dataset (like IPL or weather), clean it and load it into a database. Retry + alert on failure.
3. Generate fake clicks → Kafka → a live counter dashboard.
4. Check an Amazon/Flipkart product's price daily, alert when it drops.
5. Your backend's logs in one place, searching "error" in 1 second.
6. Raw → clean → report, three layers of dbt models, a test for every model.
7. 3 dashboards on any dataset that a non-tech friend can understand.
8. Count visitors without cookies, and explain in the README how privacy was protected.
9. Checks in the pipeline: null values, duplicate rows, wrong dates. If a check fails, the pipeline stops.
10. Pandas vs DuckDB on the same 1 GB CSV, with a timing comparison table in the README.

## 8. Where to start
- **Pick one category** that matches your target role: AI engineer → section 3, backend → section 4, data → section 7.
- **1 project from it** that you can deploy in 2 weeks. Then the next.
- 3 things in every project's README: a live link, a 1-minute demo video, "what broke and how I fixed it".

Star counts and repo names checked on 3 Dec 2026. Some repos have been renamed (pr-agent, dub, cal.com, dbt, Great Expectations): the links above use the new names.
