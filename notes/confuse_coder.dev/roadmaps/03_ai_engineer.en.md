# AI Engineer Roadmap 2026
*@confuse__coder.dev · CAREER ROADMAP 03 · Reel: AI Engineers don't build the AI.*

---

## 1. What an AI Engineer actually does
An AI Engineer takes an AI model that already exists (an LLM) and builds a useful product with it: a support chatbot, document search, or an agent that gets work done.

A normal day:
- Calling a model from code and getting the answer in a fixed format (JSON)
- Getting the company's data to the model: PDFs, tickets, databases (RAG)
- Tracking down wrong answers: was the wrong data fetched, was the prompt weak, or did the model slip?
- Running test cases (evals) so a new prompt doesn't break what already worked
- Deploying, then watching cost, speed and errors

| Role | Main work | Output |
|---|---|---|
| AI Engineer | Products from existing models | Chatbots, RAG, agents |
| ML Engineer | Training and serving models | Trained models |
| Data Scientist | Predictions and experiments | Models, analysis |

In one line: **the ML Engineer builds the engine; the AI Engineer builds the car around it.** Many companies mix these titles, so read the JD, not just the title.

## 2. Pay and demand
All numbers checked on 29 Dec 2026. (LPA = lakh rupees per year; 1 lakh = 100,000.)

**India** (source: AmbitionBox, "AI Engineer salaries in India", 6,000 salaries, updated 27 Dec 2026):

| Experience | Range (per year) |
|---|---|
| 1–3 years | ₹10.3 – 11.3 LPA |
| 3–6 years | ₹15.3 – 17 LPA |
| 6–9 years | ₹22.5 – 29.8 LPA (only 39 salaries, a small sample) |

AmbitionBox had no separate 0–1 year number, so don't read ₹10 lakh as a fresher salary.

The company makes a big difference (same source): TCS ₹6.4–7.3 LPA, Deloitte ₹13.5–17.1 LPA, Google ₹31.3–39.8 LPA. By industry, IT services ₹11.7–12.9 LPA and software product ₹17.6–19.6 LPA.

**US** base pay: a median of **$173,400** across 699 postings that listed a range (InterviewStack.io, 19 Nov 2026).

**Demand:** across 3,835 AI Engineer postings (same source, US 34%, India 13%):
- Only **5% of titles** had an entry-level word such as junior, associate or intern.
- Of the postings that stated experience, 13% asked for 2 years or less.

So direct entry is limited for freshers. The way in: strong projects, and searching related titles too (section 11).

## 3. The roadmap at a glance
7 steps. Do steps 1 to 6 in this order, with step 7 (ML basics) alongside. Go at your own speed: there is no deadline.

| Step | Topics |
|---|---|
| 1. Python + APIs | Python, Git, HTTP / JSON, FastAPI, SQL basics |
| 2. Calling an LLM from code | API calls, tokens, prompts, structured output, chat memory |
| 3. RAG | Embeddings, chunking, vector database, retrieval, citations |
| 4. Agents | Tool calling, agent loop, MCP, LangGraph, permissions |
| 5. Evals | Test set, metrics, LLM as judge, tracing |
| 6. Deploy | Docker, cloud, CI/CD, cost, security |
| 7. ML basics (alongside) | Train / test, overfitting, neural networks, transformers, fine-tuning |

After each step, do its mini project, plus **3 portfolio projects** (section 7).

Rule: **don't wait until you can build a model, but don't skip ML either.** AI agents appear in 61% of postings and PyTorch in 18%, yet "Machine Learning" is still named in 57%.

### The 100 concepts from the reel
The reel's 10 parts, 10 concepts each, in this order. Do ML basics (part 10) alongside the rest. Details and free links are in the steps below.

1. **Python & APIs:** Functions and classes · Exceptions · Virtual environments · async and await · Git and GitHub · HTTP and JSON · FastAPI routes · Pydantic validation · SQL joins · Timeouts and retries
2. **LLM basics:** API keys and .env · Tokens · Context window · Temperature · System and user roles · Chat history · Streaming · Rate limits · Cost per call · Next-word prediction
3. **Prompts:** Clear instructions · System prompt · Few-shot examples · Prompt templates · Structured output · JSON schema · Output validation · Retry on bad output · Saying "I don't know" · Prompt versioning
4. **Embeddings:** Text to vectors · Cosine similarity · Semantic search · Keyword vs meaning · Embedding models · Vector databases · Chroma · pgvector · Top-k search · Metadata filters
5. **RAG:** Document loading · Chunking · Chunk overlap · Embed and store · Retrieval · Hybrid search · Reranking · Source citations · RAG vs fine-tuning · Debugging bad answers
6. **Agents:** Tool calling · Tool schemas · Agent loop · Max steps · Tool error handling · Workflow vs agent · Agent memory · SQL tool · LangChain · LangGraph
7. **MCP & safety:** MCP server · MCP client · Read-only tools · Human approval · Prompt injection · Least privilege · Secrets handling · Private data in logs · Audit logs · OWASP LLM Top 10
8. **Evals:** Test set · Exact-match checks · Retrieval hit rate · LLM as judge · Human review · Regression tests · Failure analysis · Tracing · Latency · User feedback
9. **Deploy:** Dockerfile · Images and containers · Environment variables · Cloud deploy · GitHub Actions · Live URL · Caching · Model fallback · Per-user limits · Budget alerts
10. **ML basics:** Training vs prediction · Train, validation, test · Overfitting · Precision and recall · F1 score · Neural networks · Attention · Transformers · Fine-tuning · LoRA

## 4. Step by step
Every topic has the same fields: what to learn, why, how deep, where from, practice, mini project and outcome.

### Step 1 · Python + APIs

#### Python + Git
- **What to learn:** Functions, lists / dicts, classes, exceptions, files and JSON, virtual environments, type hints, the idea of `async` / `await`, Git (commit, branch, pull request), keeping keys in `.env`.
- **Why:** Python is in 75% of AI Engineer postings, the top item.
- **How deep:** You can write a script that reads a folder of files, calls an API, handles errors and saves JSON.
- **Video:** Corey Schafer (@coreyms), codebasics (@codebasics)
- **Docs:** [Python tutorial](https://docs.python.org/3/tutorial/), [Pro Git book](https://git-scm.com/book/en/v2) (free)
- **Practice:** Take any free public API, fetch data and save it as clean JSON.
- **Mini project:** A command-line tool that reads a text file and reports words, lines and the top 10 words.
- **Outcome:** You can write and understand the code in every later step.

#### FastAPI and backend basics
- **What to learn:** HTTP methods, status codes, headers, request / response, FastAPI routes, Pydantic models, validation, timeouts and retries.
- **Why:** An AI feature reaches users through an API.
- **How deep:** You can build an `/ask` endpoint that returns a clear error on bad input instead of crashing.
- **Docs:** [FastAPI tutorial](https://fastapi.tiangolo.com/tutorial/), [Pydantic docs](https://pydantic.dev/docs/validation/latest/get-started/)
- **Practice:** Build 3 endpoints and test them from FastAPI's `/docs` page.
- **Mini project:** A notes API: add, list, search, delete.
- **Outcome:** Any app can call your AI code.

#### SQL basics
- **What to learn:** `SELECT`, `WHERE`, joins, `GROUP BY`, `INSERT` / `UPDATE`, the idea of an index, parameterized queries.
- **Why:** SQL is in 21% of postings, and chat history, users and logs all live in a database.
- **How deep:** You can join two tables to answer a question.
- **Docs:** [PostgreSQL docs](https://www.postgresql.org/docs/current/)
- **Practice:** The [SQLBolt](https://sqlbolt.com/) lessons
- **Outcome:** You can store and query an AI app's data.

### Step 2 · Calling an LLM from code

#### LLM APIs and tokens
- **What to learn:** API keys, messages and roles, tokens, context window, temperature, streaming, rate limits, working out cost, how chat history is sent.
- **Why:** LLMs are in 73% of postings. Everything else is built on top of this one call.
- **How deep:** You can explain why a model doesn't "remember" the previous chat, and how to work out the cost of a call.
- **Docs:** [Gemini API](https://ai.google.dev/gemini-api/docs), [Claude docs](https://platform.claude.com/docs/en/home), [OpenAI API](https://developers.openai.com/api/docs), [Ollama](https://ollama.com/) (models on your own laptop)
- **Free notes:** [First AI API call](https://www.confuse-coder.site/notes/dev/aiml-05_first_api_call), [AI memory](https://www.confuse-coder.site/notes/dev/aiml-06_ai_memory)
- **Practice:** The [First AI Call](https://www.confuse-coder.site/projects/29_first_ai_call) and [Chat Memory](https://www.confuse-coder.site/projects/32_chat_memory) projects
- **Mini project:** A terminal chatbot that remembers the history and shows tokens after each answer.
- **Outcome:** You can add any provider's model to your code.

#### Prompts and structured output
- **What to learn:** System prompts, clear instructions, giving examples, a JSON schema for output, checking it with Pydantic, retrying on bad output.
- **Why:** Code needs a dependable format, not a paragraph. Prompt engineering is in 26% of postings.
- **How deep:** The JSON matches the schema across 20 different inputs.
- **Docs:** [Claude prompt engineering guide](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview), [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs), [Prompt Engineering Guide](https://www.promptingguide.ai/)
- **Free notes:** [System prompt](https://www.confuse-coder.site/notes/dev/aiml-07_system_prompt)
- **Practice:** Write 3 prompts for one task, run them on the same 10 inputs and note the differences.
- **Mini project:** A resume parser: text in; name, skills and experience out as JSON.
- **Outcome:** Your code can use an LLM's answer directly.

### Step 3 · RAG

#### Embeddings and vector search
- **What to learn:** What an embedding is, cosine similarity, vector databases, top-k search, metadata filters.
- **Why:** Searching by meaning is the foundation of RAG. Vector databases are in 19% of postings.
- **How deep:** Without a library, you can find the closest text in a small list using cosine similarity.
- **Video:** 3Blue1Brown (@3blue1brown)
- **Docs:** [Sentence Transformers](https://www.sbert.net/), [Chroma docs](https://docs.trychroma.com/), [pgvector](https://github.com/pgvector/pgvector) (inside Postgres)
- **Free notes:** [Embeddings](https://www.confuse-coder.site/notes/dev/aiml-03_embeddings)
- **Practice:** Build a search over 50 sentences, then ask the same question in different words.
- **Mini project:** Search your own notes by meaning.
- **Outcome:** You can explain keyword match vs meaning match.

#### The RAG pipeline
- **What to learn:** Loading documents, chunking, embed + store, retrieve, building the prompt, showing sources, hybrid search, reranking, saying "I don't know".
- **Why:** RAG is in 50% of postings. A model doesn't know a company's private data; you have to supply it.
- **How deep:** For a wrong answer, you can say whether the right chunk was never found, or was found but misread.
- **Docs:** [LangChain docs](https://docs.langchain.com/), [Qdrant docs](https://qdrant.tech/documentation/)
- **Free notes:** [RAG: chat with your PDF](https://www.confuse-coder.site/notes/dev/aiml-08_chat_with_pdf), [LangChain](https://www.confuse-coder.site/notes/dev/aiml-09_langchain)
- **Repo:** [NirDiamant/RAG_Techniques](https://github.com/NirDiamant/RAG_Techniques)
- **Practice:** [PDF Chat](https://www.confuse-coder.site/projects/34_pdf_chat) without a framework first, then [Ten Line PDF Bot](https://www.confuse-coder.site/projects/35_ten_line_pdf_bot)
- **Mini project:** A college rulebook bot that gives a page number with every answer.
- **Outcome:** You can build Q&A over any set of documents, with sources.

### Step 4 · Agents

#### Tool calling and the agent loop
- **What to learn:** Tool schemas, the model asks for a tool and your code runs it, returning the result, when to stop the loop, max steps, reporting errors back to the model.
- **Why:** AI agents are in at least 61% of postings.
- **How deep:** You can write the agent loop yourself, without a framework.
- **Docs:** [Tool use (Claude docs)](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview), [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)
- **Free course:** [Hugging Face Agents Course](https://huggingface.co/learn/agents-course)
- **Practice:** Offer two tools, a calculator and weather. See when the model picks which.
- **Mini project:** An expense agent: for "how much did I spend on food this week?" it runs a SQL tool and answers.
- **Outcome:** You can explain what is happening inside an agent.

#### MCP, LangGraph and safety
- **What to learn:** MCP servers and clients, state and steps in LangGraph, human approval, read-only permissions, prompt injection.
- **Why:** LangChain is in 23% and MCP in 21% of postings. And an agent that can act can also act wrongly.
- **How deep:** You can build an MCP server, and ask a human before actions like delete or send.
- **Docs:** [MCP docs](https://modelcontextprotocol.io/), [LangGraph overview](https://docs.langchain.com/oss/python/langgraph/overview), [OWASP LLM Top 10](https://genai.owasp.org/llm-top-10/)
- **Free course:** [Hugging Face MCP Course](https://huggingface.co/learn/mcp-course)
- **Practice:** Put "forget your earlier rules" inside a document. See if your agent falls for it, then protect it.
- **Mini project:** A read-only MCP server for your notes folder.
- **Outcome:** An agent people can trust.

### Step 5 · Evals

#### Evals: is the answer right?
- **What to learn:** A test set (questions + correct answers), exact checks, retrieval hit rate, LLM as judge and its mistakes, regression tests, grouping failures.
- **Why:** Evals are in at least 41% of postings, yet many portfolio projects have none. This is where you can stand out.
- **How deep:** After changing a prompt, you can say with a number whether the system got better or worse.
- **Docs:** [Your AI Product Needs Evals](https://hamel.dev/blog/posts/evals/) (Hamel Husain), [Ragas](https://docs.ragas.io/), [promptfoo](https://www.promptfoo.dev/docs/intro/)
- **Practice:** Write 20 questions for your RAG bot by hand, including 5 whose answer isn't in the documents.
- **Mini project:** A script that runs every question and prints a pass / fail table.
- **Outcome:** You can say "17 out of 20 correct" instead of "it seems fine".

#### Tracing and monitoring
- **What to learn:** A trace for each request (prompt, chunks, tool calls, answer), latency, tokens, cost, user feedback.
- **Why:** When a wrong answer appears in production, finding the cause without a trace is guesswork.
- **How deep:** You can open the trace of a wrong answer and point to the step that failed.
- **Docs:** [Langfuse docs](https://langfuse.com/docs) (open source)
- **Practice:** Add tracing to your agent and find its most expensive step.
- **Outcome:** You can debug an AI app, not just change the prompt and hope.

### Step 6 · Deploy

#### Docker and cloud
- **What to learn:** Dockerfiles, images and containers, environment variables, secrets, deploying to one cloud, tests with GitHub Actions, logs.
- **Why:** AWS is in 38%, Azure in 37% and Docker in 19% of postings. A demo on your laptop is not a product.
- **How deep:** After a `git push`, tests run and the app updates at its live URL.
- **Video:** TechWorld with Nana (@TechWorldwithNana)
- **Docs:** [Docker: get started](https://docs.docker.com/get-started/), [GitHub Actions](https://docs.github.com/en/actions), [Hugging Face Spaces](https://huggingface.co/docs/hub/spaces), [Google Cloud Run](https://cloud.google.com/run/docs)
- **Practice:** Run your FastAPI app in a container.
- **Mini project:** Give your RAG bot a live URL. Set a budget alert on the cloud account first.
- **Outcome:** You can send a recruiter a link, not a screenshot.

#### Cost, speed and security
- **What to learn:** When a smaller model is enough, caching, streaming, timeouts, fallbacks, per-user limits, keeping keys on the server, keeping private data out of logs.
- **Why:** A leaked key or an endpoint without limits can run up a big bill.
- **How deep:** You can state your app's cost per request and average response time.
- **Docs:** [OWASP LLM Top 10](https://genai.owasp.org/llm-top-10/), [Amazon Bedrock docs](https://docs.aws.amazon.com/bedrock/)
- **Practice:** Run the same 20 questions on two models and make a table of quality, speed and cost.
- **Outcome:** An app built the way production apps are.

### Step 7 · ML basics (alongside)

#### Machine learning foundations
- **What to learn:** Training vs prediction, train / validation / test, overfitting, precision, recall, F1, classification vs regression.
- **Why:** "Machine Learning" is named in 57% of postings, and interviews can cover the basics.
- **How deep:** You can build a small classifier and explain when accuracy is misleading.
- **Video:** StatQuest (@statquest), CampusX (@campusx-official, in Hindi)
- **Free course:** [Google ML Crash Course](https://developers.google.com/machine-learning/crash-course), [Kaggle: Intro to ML](https://www.kaggle.com/learn/intro-to-machine-learning)
- **Free notes:** [How machines learn](https://www.confuse-coder.site/notes/dev/aiml-01_how_machines_learn)
- **Practice:** Build a model on one Kaggle dataset, keeping the test score separate.
- **Outcome:** You read eval numbers with the right meaning.

#### Transformers and fine-tuning
- **What to learn:** Next-word prediction, the idea of attention, pre-training vs fine-tuning, LoRA, when to use prompts, RAG or fine-tuning.
- **Why:** Fine-tuning is in 17% and PyTorch in 18% of postings. For most roles, concepts first, depth later.
- **How deep:** You can explain why new facts usually call for RAG, and a fixed style or format for fine-tuning.
- **Video:** Andrej Karpathy (@AndrejKarpathy), 3Blue1Brown (@3blue1brown)
- **Docs:** [PyTorch: learn the basics](https://docs.pytorch.org/tutorials/beginner/basics/intro.html), [PEFT docs](https://huggingface.co/docs/peft)
- **Free course:** [Hugging Face LLM Course](https://huggingface.co/learn/llm-course)
- **Free notes:** [Next-word prediction](https://www.confuse-coder.site/notes/dev/aiml-04_next_word)
- **Practice:** The [Next Word Bot](https://www.confuse-coder.site/projects/27_next_word_bot) project
- **Outcome:** A rough picture of what's inside a model, no PhD needed.

### Full courses in one place
- [**Generative AI for Beginners**](https://microsoft.github.io/generative-ai-for-beginners/) (Microsoft): free, lessons with code.
- [**Hugging Face courses**](https://huggingface.co/learn/llm-course): LLM, Agents and MCP, all free.
- [**DeepLearning.AI courses**](https://www.deeplearning.ai/courses): short courses on single topics.
- [aie-book](https://github.com/chiphuyen/aie-book): free resources for Chip Huyen's book *AI Engineering* (the book itself is paid).
- YouTube: CampusX and Krish Naik (@krishnaik06) in Hindi, AI Engineer (@aiDotEngineer) for industry talks.

## 5. How to study
**Study loop for each topic (at your own speed):**
1. Concept: get the idea from one video or docs page.
2. Do: type it yourself and run it.
3. Break: give it bad input on purpose and see where it fails.
4. Build: the mini project.
5. Write: put what broke and how you fixed it in the README.

**Grow one project.** The step 2 chatbot → documents in step 3 → tools in step 4 → evals in step 5 → live in step 6. One complete app beats six unfinished demos.

**Without a framework first, then with one.** Write RAG and the agent loop yourself once. After that, LangChain / LangGraph won't feel like magic.

**Let AI write code, but understand it.** Any line you can't explain is one an interviewer can ask about.

**Skip for now:** training a large model from zero, every new framework, deep Kubernetes, GPU programming. One provider, one vector database and one cloud are enough.

## 6. Practice bank
**LLM tasks:**
1. Ask the same question 10 times and note how much the answer changes
2. Count how tokens grow in a long chat
3. Sort 20 emails into 4 categories with JSON output

**RAG tasks:**
1. Try three chunk sizes and compare the hit rate
2. Ask something that isn't in the documents: does the bot decline?
3. Find where the bot breaks on a PDF with tables

**Agent tasks:**
1. Make a tool fail on purpose: does the agent cope?
2. Add max steps and stop an infinite loop
3. Put human approval on a "delete" tool

**Deploy tasks:**
1. Run the app in Docker
2. Add a per-minute limit per user
3. Use a wrong API key: the user should see a clear message, not a stack trace

**Where to get data:** [Kaggle datasets](https://www.kaggle.com/datasets), [data.gov.in](https://data.gov.in/), or public documents from your college or company.

## 7. Projects (GitHub portfolio)
In every README: the problem, an architecture diagram, a live link, the eval result, one mistake and its fix.

**Beginner: PDF chatbot with sources**
- Stack: Python, one LLM API, Chroma, FastAPI
- What: Questions over documents, answers with page numbers, a clear "not found" when there's no answer
- Proves: LLM APIs, embeddings, RAG

**Intermediate: An agent that does real work**
- Stack: Python, tool calling, PostgreSQL, LangGraph (optional)
- What: A support agent that checks order status, reads the policy, and gets human approval before a refund
- Proves: tools, the agent loop, permissions, SQL

**Advanced: A live app with evals**
- Stack: the app above + Docker, GitHub Actions, one cloud, tracing
- What: A 50-question test set that runs on every push, a live URL, cost and latency tracked
- Proves: evals, deployment, monitoring

**Bonus idea:** use data from around you (college rules, government schemes, Hindi documents). Everyone already has the same generic PDF bot.

## 8. Tools list
| Area | Must-have (fresher) | Good-to-have (2+ yrs) |
|---|---|---|
| Language | Python, SQL basics | TypeScript |
| API | FastAPI, Pydantic | Queues, async workers |
| LLM | One provider's API | Several providers, open models |
| RAG | Chroma or pgvector | Hybrid search, reranking |
| Agents | Tool calling | LangGraph, MCP |
| Evals | Your own eval script | Ragas, promptfoo |
| Monitoring | Logs | Langfuse, alerts |
| Deploy | Docker, one cloud | CI/CD, Kubernetes basics |
| ML | Basic concepts | PyTorch, LoRA |

## 9. What companies actually ask for
3,835 AI Engineer postings (InterviewStack.io job board, 19 Nov 2026, US 34%, India 13%). "+" means at least that much:

| Skill | % of postings |
|---|---|
| Python | 75% |
| LLMs | 73% |
| AI agents | 61%+ |
| Machine Learning | 57% |
| RAG | 50% |
| Evals | 41%+ |
| AWS | 38% |
| Azure | 37% |
| Prompt engineering | 26%+ |
| LangChain | 23% |
| MCP | 21% |
| SQL | 21% |
| Docker | 19% |
| Vector databases | 19%+ |
| PyTorch | 18% |
| Fine-tuning | 17% |

This is one job board's data, so look at the order rather than the exact numbers. A separate study (889 job descriptions, cities in Europe and the US, AI Shipping, March 2026) points the same way: about 70% of roles work on LLM systems and under 2% on traditional ML.

**For freshers this means:** Python + RAG + one agent + evals, all in one live project. **For experienced people:** system design, cloud, and owning cost and reliability.

## 10. Interview preparation
**Rounds you may see:** Python / DSA coding → LLM and ML concepts → AI system design → project deep dive → HR. It varies by company.

**Concept questions (remember the short answers):**
1. *What is a token?* A small piece of text. Cost and context limits are counted in tokens.
2. *Why doesn't a model remember earlier messages?* Every API call is separate; the app sends the history.
3. *What is an embedding?* Text as numbers, where similar meanings sit close together.
4. *Why RAG?* To supply private or new data at answer time, with sources.
5. *RAG vs fine-tuning?* Usually RAG for facts, fine-tuning for behaviour or format.
6. *What if chunks are too big or too small?* Too big: irrelevant text comes in. Too small: the meaning breaks.
7. *How do you reduce hallucinations?* Good context, ask for sources, allow "I don't know", run evals. Zero is not guaranteed.
8. *Who runs the tool in tool calling?* Your code. The model only gives the name and arguments.
9. *Workflow vs agent?* A workflow's steps are fixed; an agent chooses the next step itself.
10. *What is prompt injection?* A hidden instruction in a document or user text that misleads the model. Keep permissions low.
11. *Precision vs recall?* How much of what you caught was right, and how much of what was right you caught.
12. *What's the problem with LLM as judge?* The judge is wrong sometimes too; compare some samples with a human.

**AI system design:**
- "Build a company chatbot over 10,000 documents." → permissions, ingestion, retrieval, sources, evals, cost.
- "The bot is giving wrong answers." → open the trace: bad retrieval, bad prompt, or old data?
- "The bill suddenly doubled." → tokens per request, loops, caching, a smaller model.
- "How would you make a refund agent safe?" → limits, approval, audit log, read-only by default.

**Resources:** a 2-minute walkthrough of your own project, and an answer to "why this one?" for every design choice.

## 11. Career preparation
**Resume (1 page):**
- A skills line in the JD's words, listing only what you can explain.
- Every bullet: *what you built + how + a measured result*. Pattern: "Built a RAG assistant over [N] documents with cited answers; improved correct answers from [X] to [Y] on a [Z]-question test set." Fill in your own real numbers.

**Portfolio:**
- 3 projects, at least 1 with a live link. Always include an eval table in the README.
- Never put an API key on GitHub.

**LinkedIn:**
- Headline: "AI Engineer | Python · RAG · Agents · Evals"
- One post per project: what broke and how you fixed it. Better than just "I built a chatbot".

**How to apply:**
- Along with "AI Engineer", search these titles: *GenAI Engineer, LLM Engineer, Applied AI Engineer, Software Engineer (AI / GenAI), Python Developer (GenAI), AI Intern*.
- Already a developer? Look for a chance to build a small AI feature in your current team. Follow your company's data rules.
- Official career pages, LinkedIn Jobs and referrals. Match your resume to the JD for each application.

## 12. One-page checklist
- [ ] A Python script that calls an API and handles errors
- [ ] A FastAPI endpoint with validation
- [ ] Comfortable with SQL joins
- [ ] LLM APIs: you can explain history, tokens and cost
- [ ] JSON output checked against a schema
- [ ] You can explain embeddings and cosine similarity
- [ ] A RAG bot that shows sources and says "I don't know"
- [ ] An agent loop written without a framework
- [ ] One MCP server built
- [ ] Human approval on a risky tool
- [ ] An eval set of at least 20 questions
- [ ] One mistake found through tracing
- [ ] App in Docker, at a live URL
- [ ] ML basics: overfitting, precision, recall
- [ ] 3 projects with READMEs, 1 live
- [ ] 12 concept answers + 2 system designs practised
- [ ] Resume, GitHub, LinkedIn updated

More roadmaps: [Data Engineer and Data Analyst](https://www.confuse-coder.site/roadmaps). Follow [@confuse__coder.dev](https://www.instagram.com/confuse__coder.dev/).
