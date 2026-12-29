# AI Engineer Roadmap 2026
*@confuse__coder.dev · CAREER ROADMAP 03 · Reel: AI Engineer AI banata hi nahi.*

---

## 1. AI Engineer actually karta kya hai
AI Engineer pehle se bane hue AI model (LLM) ko lekar usse kaam ka product banata hai: support chatbot, document search, ya agent jo kaam karke de.

Ek normal din:
- Model ko code se call karna, aur jawab ko fixed format (JSON) mein lena
- Company ka data model tak pahunchana: PDFs, tickets, database (RAG)
- Galat jawab dhoondna: data galat mila, prompt kamzor tha, ya model chook gaya?
- Test cases (evals) chalana, taaki naya prompt purani cheez na tode
- Deploy karna, phir cost, speed aur errors dekhna

| Role | Main kaam | Output |
|---|---|---|
| AI Engineer | Bane hue model se product | Chatbots, RAG, agents |
| ML Engineer | Model train aur serve karna | Trained models |
| Data Scientist | Data se prediction, experiments | Models, analysis |

Simple line: **ML Engineer engine banata hai, AI Engineer us engine se gaadi banata hai.** Kai companies mein ye titles mix hote hain, isliye title se zyada JD padho.

## 2. Pay aur demand
Sab numbers 29 Dec 2026 ko check kiye.

**India** (source: AmbitionBox, "AI Engineer salaries in India", 6,000 salaries, updated 27 Dec 2026):

| Experience | Range (per year) |
|---|---|
| 1–3 years | ₹10.3 – 11.3 LPA |
| 3–6 years | ₹15.3 – 17 LPA |
| 6–9 years | ₹22.5 – 29.8 LPA (sirf 39 salaries, chhota sample) |

AmbitionBox pe 0–1 saal ka alag number nahi tha, isliye ₹10 lakh ko fresher salary mat samjho.

Company se bada farak padta hai (same source): TCS ₹6.4–7.3 LPA, Deloitte ₹13.5–17.1 LPA, Google ₹31.3–39.8 LPA. Industry mein IT services ₹11.7–12.9 LPA, software product ₹17.6–19.6 LPA.

**US** base pay: median **$173,400**, 699 postings se jinme range likhi thi (InterviewStack.io, 19 Nov 2026).

**Demand:** 3,835 AI Engineer postings mein (same source, US 34%, India 13%):
- Sirf **5% titles** mein junior / associate / intern jaisa entry-level shabd tha.
- Jin postings mein experience likha tha, unme se 13% ne 2 saal ya kam maanga.

Matlab fresher ke liye seedha entry kam hai. Rasta: strong projects, aur milte-julte titles bhi search karna (section 11).

## 3. Roadmap ek nazar mein
7 steps. Step 1 se 6 isi order mein, aur step 7 (ML basics) saath-saath. Apni speed se chalo, koi deadline nahi.

| Step | Topics |
|---|---|
| 1. Python + APIs | Python, Git, HTTP / JSON, FastAPI, SQL basics |
| 2. LLM ko code se call karna | API calls, tokens, prompts, structured output, chat memory |
| 3. RAG | Embeddings, chunking, vector database, retrieval, citations |
| 4. Agents | Tool calling, agent loop, MCP, LangGraph, permissions |
| 5. Evals | Test set, metrics, LLM as judge, tracing |
| 6. Deploy | Docker, cloud, CI/CD, cost, security |
| 7. ML basics (saath-saath) | Train / test, overfitting, neural networks, transformers, fine-tuning |

Har step ke baad uska mini project, aur **3 portfolio projects** (section 7).

Rule: **model banana seekhne ka wait mat karo, par ML ko chhodo bhi mat.** Postings mein AI agents 61% mein hai aur PyTorch 18% mein, lekin "Machine Learning" abhi bhi 57% mein likha hai.

### Reel wale 100 concepts
Reel ke 10 parts, 10-10 concepts, isi order mein. ML basics (part 10) baaki ke saath-saath chalao. Detail aur free links neeche steps mein hain.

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
Har topic mein same fields: kya seekhna, kyun, kitna deep, kahan se, practice, mini project aur outcome.

### Step 1 · Python + APIs

#### Python + Git
- **Kya seekhna:** Functions, list / dict, classes, exceptions, files aur JSON, virtual environment, type hints, `async` / `await` ka idea, Git (commit, branch, pull request), `.env` mein keys rakhna.
- **Kyun:** Python 75% AI Engineer postings mein hai, sabse upar.
- **Kitna deep:** Ek script likh pao jo folder ki files padhe, API call kare, error sambhale aur JSON save kare.
- **Video:** Corey Schafer (@coreyms), codebasics (@codebasics)
- **Docs:** [Python tutorial](https://docs.python.org/3/tutorial/), [Pro Git book](https://git-scm.com/book/en/v2) (free)
- **Practice:** Koi bhi free public API lo, data nikalo aur saaf JSON mein save karo.
- **Mini project:** Command-line tool jo ek text file padh ke shabd, lines aur top 10 words bataye.
- **Outcome:** Aage ke har step ka code khud likh aur samajh sako.

#### FastAPI aur backend basics
- **Kya seekhna:** HTTP methods, status codes, headers, request / response, FastAPI routes, Pydantic models, validation, timeout aur retry.
- **Kyun:** AI feature users tak ek API ban ke hi pahunchta hai.
- **Kitna deep:** `/ask` endpoint bana pao jo galat input pe saaf error de, crash na ho.
- **Docs:** [FastAPI tutorial](https://fastapi.tiangolo.com/tutorial/), [Pydantic docs](https://pydantic.dev/docs/validation/latest/get-started/)
- **Practice:** 3 endpoints banao aur FastAPI ke `/docs` page se test karo.
- **Mini project:** Notes API: add, list, search, delete.
- **Outcome:** Tumhara AI code kisi bhi app se call ho sake.

#### SQL basics
- **Kya seekhna:** `SELECT`, `WHERE`, joins, `GROUP BY`, `INSERT` / `UPDATE`, index ka idea, parameterized queries.
- **Kyun:** 21% postings mein SQL hai, aur chat history, users aur logs database mein hi rehte hain.
- **Kitna deep:** Do tables join karke sawaal ka jawab nikal pao.
- **Docs:** [PostgreSQL docs](https://www.postgresql.org/docs/current/)
- **Practice:** [SQLBolt](https://sqlbolt.com/) ke lessons
- **Outcome:** AI app ka data store aur query kar sako.

### Step 2 · LLM ko code se call karna

#### LLM API aur tokens
- **Kya seekhna:** API key, messages aur roles, tokens, context window, temperature, streaming, rate limits, cost ka hisaab, chat history kaise bhejte hain.
- **Kyun:** LLMs 73% postings mein hain. Baaki sab isi ek call ke upar banta hai.
- **Kitna deep:** Bata pao ki model ko pichli chat "yaad" kyun nahi rehti, aur ek call ki cost kaise nikalegi.
- **Docs:** [Gemini API](https://ai.google.dev/gemini-api/docs), [Claude docs](https://platform.claude.com/docs/en/home), [OpenAI API](https://developers.openai.com/api/docs), [Ollama](https://ollama.com/) (model apne laptop pe)
- **Free notes:** [First AI API call](https://www.confuse-coder.site/notes/dev/aiml-05_first_api_call), [AI memory](https://www.confuse-coder.site/notes/dev/aiml-06_ai_memory)
- **Practice:** [First AI Call](https://www.confuse-coder.site/projects/29_first_ai_call) aur [Chat Memory](https://www.confuse-coder.site/projects/32_chat_memory) projects
- **Mini project:** Terminal chatbot jo history yaad rakhe aur har jawab ke baad tokens dikhaye.
- **Outcome:** Kisi bhi provider ka model apne code mein laga sako.

#### Prompts aur structured output
- **Kya seekhna:** System prompt, saaf instructions, examples dena, output ka JSON schema, Pydantic se check, galat output pe retry.
- **Kyun:** Code ko paragraph nahi, bharose ka format chahiye. Prompt engineering 26% postings mein hai.
- **Kitna deep:** 20 alag inputs pe bhi JSON hamesha schema ke hisaab se aaye.
- **Docs:** [Claude prompt engineering guide](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview), [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs), [Prompt Engineering Guide](https://www.promptingguide.ai/)
- **Free notes:** [System prompt](https://www.confuse-coder.site/notes/dev/aiml-07_system_prompt)
- **Practice:** Ek hi kaam ke 3 prompts likho, same 10 inputs pe chalao, farak note karo.
- **Mini project:** Resume parser: text do, naam, skills aur experience JSON mein lo.
- **Outcome:** LLM ka jawab seedha code mein use ho sake.

### Step 3 · RAG

#### Embeddings aur vector search
- **Kya seekhna:** Embedding kya hai, cosine similarity, vector database, top-k search, metadata filter.
- **Kyun:** "Matlab" se search karna RAG ki neev hai. Vector databases 19% postings mein hain.
- **Kitna deep:** Bina library ke, chhoti list pe cosine similarity se sabse paas wala text nikal pao.
- **Video:** 3Blue1Brown (@3blue1brown)
- **Docs:** [Sentence Transformers](https://www.sbert.net/), [Chroma docs](https://docs.trychroma.com/), [pgvector](https://github.com/pgvector/pgvector) (Postgres ke andar)
- **Free notes:** [Embeddings](https://www.confuse-coder.site/notes/dev/aiml-03_embeddings)
- **Practice:** 50 sentences ka search banao, phir wahi sawaal alag shabdon mein pucho.
- **Mini project:** Apne notes ka "matlab se search".
- **Outcome:** Keyword match aur meaning match ka farak samjha sako.

#### RAG pipeline
- **Kya seekhna:** Documents load karna, chunking, embed + store, retrieve, prompt banana, source dikhana, hybrid search, reranking, "mujhe nahi pata" bolna.
- **Kyun:** RAG 50% postings mein hai. Company ka private data model ko pata nahi hota, use dena padta hai.
- **Kitna deep:** Galat jawab pe bata pao: sahi chunk mila hi nahi, ya mila tha par model ne galat padha?
- **Docs:** [LangChain docs](https://docs.langchain.com/), [Qdrant docs](https://qdrant.tech/documentation/)
- **Free notes:** [RAG: apni PDF se chat](https://www.confuse-coder.site/notes/dev/aiml-08_chat_with_pdf), [LangChain](https://www.confuse-coder.site/notes/dev/aiml-09_langchain)
- **Repo:** [NirDiamant/RAG_Techniques](https://github.com/NirDiamant/RAG_Techniques)
- **Practice:** [PDF Chat](https://www.confuse-coder.site/projects/34_pdf_chat) pehle bina framework, phir [Ten Line PDF Bot](https://www.confuse-coder.site/projects/35_ten_line_pdf_bot)
- **Mini project:** College rulebook bot jo har jawab ke saath page number de.
- **Outcome:** Kisi bhi document set pe sawaal-jawab bana sako, source ke saath.

### Step 4 · Agents

#### Tool calling aur agent loop
- **Kya seekhna:** Tool ka schema, model tool maangta hai aur tumhara code chalata hai, result wapas dena, loop kab rokna, max steps, error wapas model ko batana.
- **Kyun:** AI agents kam se kam 61% postings mein hain.
- **Kitna deep:** Bina framework ke agent loop khud likh pao.
- **Docs:** [Tool use (Claude docs)](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview), [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)
- **Free course:** [Hugging Face Agents Course](https://huggingface.co/learn/agents-course)
- **Practice:** Calculator aur weather, do tools do. Dekho model kab kaunsa chunta hai.
- **Mini project:** Expense agent: "is hafte khaane pe kitna gaya?" pe SQL tool chalaye aur jawab de.
- **Outcome:** Agent ke andar kya ho raha hai, ye samjha sako.

#### MCP, LangGraph aur safety
- **Kya seekhna:** MCP server aur client, LangGraph mein state aur steps, human approval, read-only permissions, prompt injection.
- **Kyun:** LangChain 23% aur MCP 21% postings mein hain. Aur jo agent kaam kar sakta hai, wo galat kaam bhi kar sakta hai.
- **Kitna deep:** Ek MCP server bana pao, aur delete / send jaise kaam se pehle insaan se poocho.
- **Docs:** [MCP docs](https://modelcontextprotocol.io/), [LangGraph overview](https://docs.langchain.com/oss/python/langgraph/overview), [OWASP LLM Top 10](https://genai.owasp.org/llm-top-10/)
- **Free course:** [Hugging Face MCP Course](https://huggingface.co/learn/mcp-course)
- **Practice:** Document mein likho "purane rules bhool jao". Dekho agent phansta hai kya, phir bachao.
- **Mini project:** Apne notes folder ka read-only MCP server.
- **Outcome:** Aisa agent jispe bharosa kiya ja sake.

### Step 5 · Evals

#### Evals: jawab sahi hai ya nahi
- **Kya seekhna:** Test set (sawaal + sahi jawab), exact checks, retrieval ka hit rate, LLM as judge aur uski galtiyan, regression test, failures ko groups mein baantna.
- **Kyun:** Evals kam se kam 41% postings mein hain, par bahut se portfolio projects mein hote hi nahi. Yahan tum alag dikh sakte ho.
- **Kitna deep:** Prompt badalne ke baad number se bata pao ki system behtar hua ya kharab.
- **Docs:** [Your AI Product Needs Evals](https://hamel.dev/blog/posts/evals/) (Hamel Husain), [Ragas](https://docs.ragas.io/), [promptfoo](https://www.promptfoo.dev/docs/intro/)
- **Practice:** Apne RAG bot ke 20 sawaal haath se likho, 5 aise jinka jawab document mein hai hi nahi.
- **Mini project:** Ek script jo saare sawaal chalaye aur pass / fail table de.
- **Outcome:** "Lagta hai theek hai" ki jagah "20 mein se 17 sahi" bol sako.

#### Tracing aur monitoring
- **Kya seekhna:** Har request ka trace (prompt, chunks, tool calls, jawab), latency, tokens, cost, user feedback.
- **Kyun:** Production mein galat jawab aaye to trace ke bina wajah dhoondna andaza hai.
- **Kitna deep:** Ek galat jawab ka trace khol ke galat step dikha pao.
- **Docs:** [Langfuse docs](https://langfuse.com/docs) (open source)
- **Practice:** Apne agent mein tracing lagao aur sabse mehenga step dhoondo.
- **Outcome:** AI app ko debug kar sako, sirf prompt badal ke ummeed nahi.

### Step 6 · Deploy

#### Docker aur cloud
- **Kya seekhna:** Dockerfile, image aur container, environment variables, secrets, ek cloud pe deploy, GitHub Actions se tests, logs.
- **Kyun:** AWS 38%, Azure 37%, Docker 19% postings mein. Laptop pe chalne wala demo product nahi hai.
- **Kitna deep:** `git push` ke baad tests chalein aur app live URL pe update ho.
- **Video:** TechWorld with Nana (@TechWorldwithNana)
- **Docs:** [Docker: get started](https://docs.docker.com/get-started/), [GitHub Actions](https://docs.github.com/en/actions), [Hugging Face Spaces](https://huggingface.co/docs/hub/spaces), [Google Cloud Run](https://cloud.google.com/run/docs)
- **Practice:** Apna FastAPI app container mein chalao.
- **Mini project:** RAG bot ko live URL do. Cloud account mein budget alert pehle lagao.
- **Outcome:** Recruiter ko link bhej sako, screenshot nahi.

#### Cost, speed aur security
- **Kya seekhna:** Chhota model kab kaafi hai, caching, streaming, timeout, fallback, per-user limit, keys server pe rakhna, private data logs mein na daalna.
- **Kyun:** Leak hui key ya bina limit ka endpoint bada bill bana sakta hai.
- **Kitna deep:** Apne app ka per-request cost aur average response time bata pao.
- **Docs:** [OWASP LLM Top 10](https://genai.owasp.org/llm-top-10/), [Amazon Bedrock docs](https://docs.aws.amazon.com/bedrock/)
- **Practice:** Same 20 sawaal do models pe chalao: quality, speed, cost ki table banao.
- **Outcome:** Production mein jaisa hota hai, waisa app.

### Step 7 · ML basics (saath-saath)

#### Machine learning ki neev
- **Kya seekhna:** Training vs prediction, train / validation / test, overfitting, precision, recall, F1, classification vs regression.
- **Kyun:** "Machine Learning" 57% postings mein likha hai, aur interview mein basics pooche ja sakte hain.
- **Kitna deep:** Ek chhota classifier bana ke bata pao ki accuracy kab dhoka deti hai.
- **Video:** StatQuest (@statquest), CampusX (@campusx-official, Hindi)
- **Free course:** [Google ML Crash Course](https://developers.google.com/machine-learning/crash-course), [Kaggle: Intro to ML](https://www.kaggle.com/learn/intro-to-machine-learning)
- **Free notes:** [Machine kaise seekhti hai](https://www.confuse-coder.site/notes/dev/aiml-01_how_machines_learn)
- **Practice:** Kaggle ke ek dataset pe model banao, test score alag rakho.
- **Outcome:** Evals ke numbers sahi matlab ke saath padh sako.

#### Transformers aur fine-tuning
- **Kya seekhna:** Next-word prediction, attention ka idea, pre-training vs fine-tuning, LoRA, prompt vs RAG vs fine-tuning kab.
- **Kyun:** Fine-tuning 17% aur PyTorch 18% postings mein. Zyada roles ke liye concept pehle, depth baad mein.
- **Kitna deep:** Bata pao ki naye facts ke liye aksar RAG kyun, aur fixed style ya format ke liye fine-tuning kyun.
- **Video:** Andrej Karpathy (@AndrejKarpathy), 3Blue1Brown (@3blue1brown)
- **Docs:** [PyTorch: learn the basics](https://docs.pytorch.org/tutorials/beginner/basics/intro.html), [PEFT docs](https://huggingface.co/docs/peft)
- **Free course:** [Hugging Face LLM Course](https://huggingface.co/learn/llm-course)
- **Free notes:** [Next-word prediction](https://www.confuse-coder.site/notes/dev/aiml-04_next_word)
- **Practice:** [Next Word Bot](https://www.confuse-coder.site/projects/27_next_word_bot) project
- **Outcome:** Model ke andar ka mota-mota idea, bina PhD ke.

### Poora course ek jagah
- [**Generative AI for Beginners**](https://microsoft.github.io/generative-ai-for-beginners/) (Microsoft): free, lessons ke saath code.
- [**Hugging Face courses**](https://huggingface.co/learn/llm-course): LLM, Agents aur MCP, teeno free.
- [**DeepLearning.AI courses**](https://www.deeplearning.ai/courses): ek-ek topic ke short courses.
- [aie-book](https://github.com/chiphuyen/aie-book): Chip Huyen ki *AI Engineering* book ke free resources (book khud paid hai).
- YouTube: CampusX aur Krish Naik (@krishnaik06) Hindi mein, AI Engineer (@aiDotEngineer) industry talks.

## 5. Kaise padhna hai
**Har topic ka study loop (apni speed se):**
1. Concept: ek video ya docs page se idea samjho.
2. Karo: khud type karke chalao.
3. Todo: jaan ke galat input do, dekho kahan toot-ta hai.
4. Build: mini project.
5. Likho: README mein kya toota aur kaise theek kiya.

**Ek hi project ko bada karo.** Step 2 ka chatbot → step 3 mein documents → step 4 mein tools → step 5 mein evals → step 6 mein live. Chhe adhoore demos se ek poora app behtar hai.

**Pehle bina framework, phir framework.** RAG aur agent loop ek baar khud likho. Uske baad LangChain / LangGraph jaadu nahi lagega.

**AI se code likhwao, par samjho.** Har line jo tum explain nahi kar sakte, interview mein wahi poochi ja sakti hai.

**Abhi skip karo:** zero se bada model train karna, har naya framework, Kubernetes deep, GPU programming. Ek provider, ek vector database, ek cloud kaafi hai.

## 6. Practice bank
**LLM tasks:**
1. Same sawaal 10 baar pucho, jawab kitna badalta hai note karo
2. Lambi chat mein tokens kaise badhte hain, ginti karo
3. 20 emails ko 4 categories mein baanto, JSON output ke saath

**RAG tasks:**
1. Teen chunk sizes try karo, hit rate compare karo
2. Aisa sawaal jiska jawab document mein nahi: bot mana karta hai?
3. Table wali PDF pe bot kahan toot-ta hai, dhoondo

**Agent tasks:**
1. Tool jaan ke error de: agent sambhalta hai?
2. Max steps lagao aur infinite loop roko
3. "Delete" tool pe human approval lagao

**Deploy tasks:**
1. App ko Docker mein chalao
2. Ek user ki per-minute limit lagao
3. API key galat karo: user ko saaf message mile, stack trace nahi

**Data kahan se:** [Kaggle datasets](https://www.kaggle.com/datasets), [data.gov.in](https://data.gov.in/), ya apne college / company ke public documents.

## 7. Projects (GitHub portfolio)
Har README mein: problem, architecture diagram, live link, eval ka result, ek galti aur uska fix.

**Beginner: PDF chatbot with sources**
- Stack: Python, ek LLM API, Chroma, FastAPI
- Kya: Documents pe sawaal, jawab ke saath page number, jawab na mile to saaf mana
- Proves: LLM API, embeddings, RAG

**Intermediate: Kaam karne wala agent**
- Stack: Python, tool calling, PostgreSQL, LangGraph (optional)
- Kya: Support agent jo order status dekhe, policy padhe, aur refund se pehle insaan se approval le
- Proves: tools, agent loop, permissions, SQL

**Advanced: Live app with evals**
- Stack: upar wala app + Docker, GitHub Actions, ek cloud, tracing
- Kya: 50 sawaalon ka test set jo har push pe chale, live URL, cost aur latency ka hisaab
- Proves: evals, deployment, monitoring

**Bonus idea:** apne aas-paas ka data lo (college rules, sarkari scheme, Hindi documents). Wahi generic PDF bot sabke paas hai.

## 8. Tools ki list
| Area | Must-have (fresher) | Good-to-have (2+ yrs) |
|---|---|---|
| Language | Python, SQL basics | TypeScript |
| API | FastAPI, Pydantic | Queues, async workers |
| LLM | Ek provider ki API | Kai providers, open models |
| RAG | Chroma ya pgvector | Hybrid search, reranking |
| Agents | Tool calling | LangGraph, MCP |
| Evals | Apni eval script | Ragas, promptfoo |
| Monitoring | Logs | Langfuse, alerts |
| Deploy | Docker, ek cloud | CI/CD, Kubernetes basics |
| ML | Basic concepts | PyTorch, LoRA |

## 9. Companies actually kya maangti hain
3,835 AI Engineer postings (InterviewStack.io job board, 19 Nov 2026, US 34%, India 13%). "+" matlab kam se kam itna:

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

Ye ek job board ka data hai, isliye exact number nahi, order dekho. Ek alag study (889 job descriptions, Europe + US cities, AI Shipping, March 2026) bhi yahi kehti hai: lagbhag 70% roles LLM systems pe, aur 2% se kam traditional ML pe.

**Fresher ke liye matlab:** Python + RAG + ek agent + evals, sab ek live project mein. **Experienced ke liye:** system design, cloud, cost aur reliability ki ownership.

## 10. Interview preparation
**Rounds jo ho sakte hain:** Python / DSA coding → LLM aur ML concepts → AI system design → project deep dive → HR. Company ke hisaab se badalta hai.

**Concept questions (short answers yaad rakho):**
1. *Token kya hai?* Text ka chhota tukda. Cost aur context limit isi se ginte hain.
2. *Model ko pichli baat yaad kyun nahi?* Har API call alag hoti hai; history app bhejta hai.
3. *Embedding kya hai?* Text ka number wala roop, jahan milte-julte matlab paas hote hain.
4. *RAG kyun?* Private ya naya data jawab ke waqt dene ke liye, source ke saath.
5. *RAG vs fine-tuning?* Facts ke liye aksar RAG, behaviour ya format ke liye fine-tuning.
6. *Chunk bahut bada ya chhota ho to?* Bada: faltu text aata hai. Chhota: matlab toot jaata hai.
7. *Hallucination kaise kam karein?* Sahi context, source maango, "nahi pata" allow karo, evals chalao. Zero ki guarantee nahi.
8. *Tool calling mein tool kaun chalata hai?* Tumhara code. Model sirf naam aur arguments deta hai.
9. *Workflow vs agent?* Workflow ke steps fixed, agent agla step khud chunta hai.
10. *Prompt injection?* Document ya user text mein chhupa instruction jo model ko bhatkaye. Permissions kam rakho.
11. *Precision vs recall?* Jo pakda usme kitna sahi, aur jo sahi tha usme se kitna pakda.
12. *LLM as judge ki dikkat?* Judge bhi galat hota hai; kuch samples insaan se milao.

**AI system design:**
- "10,000 documents ka company chatbot banao." → permissions, ingestion, retrieval, sources, evals, cost.
- "Bot galat jawab de raha hai." → trace kholo: retrieval galat, prompt galat, ya data purana?
- "Bill achanak double ho gaya." → tokens per request, loops, caching, chhota model.
- "Refund agent safe kaise banaoge?" → limit, approval, audit log, read-only default.

**Resources:** apne project ka 2-minute walkthrough, aur har design choice ke liye "ye hi kyun?" ka jawab.

## 11. Career preparation
**Resume (1 page):**
- Skills line JD ke shabdon mein, sirf wahi jo tum explain kar sako.
- Har bullet: *kya banaya + kaise + naapa hua result*. Pattern: "Built a RAG assistant over [N] documents with cited answers; improved correct answers from [X] to [Y] on a [Z]-question test set." Apne asli numbers bharo.

**Portfolio:**
- 3 projects, kam se kam 1 live link ke saath. README mein eval table zaroor.
- API key kabhi GitHub pe nahi.

**LinkedIn:**
- Headline: "AI Engineer | Python · RAG · Agents · Evals"
- Ek post per project: kya toota, kaise theek kiya. Sirf "I built a chatbot" se behtar.

**Apply kaise:**
- "AI Engineer" ke saath ye titles bhi search karo: *GenAI Engineer, LLM Engineer, Applied AI Engineer, Software Engineer (AI / GenAI), Python Developer (GenAI), AI Intern*.
- Pehle se developer ho? Apni current team mein ek chhota AI feature banane ka mauka dhoondo. Company data ke rules follow karo.
- Official career pages, LinkedIn Jobs aur referrals. Har application mein resume JD se match karo.

## 12. One-page checklist
- [ ] Python script jo API call kare aur errors sambhale
- [ ] FastAPI endpoint with validation
- [ ] SQL joins comfortable
- [ ] LLM API: history, tokens aur cost samjha sakte ho
- [ ] JSON output jo schema se check hota hai
- [ ] Embeddings aur cosine similarity samjha sakte ho
- [ ] RAG bot jo source dikhaye aur "nahi pata" bole
- [ ] Agent loop bina framework ke likha
- [ ] Ek MCP server banaya
- [ ] Khatarnak tool pe human approval
- [ ] Kam se kam 20 sawaalon ka eval set
- [ ] Tracing se ek galti dhoondi
- [ ] Docker mein app, live URL pe
- [ ] ML basics: overfitting, precision, recall
- [ ] 3 projects with READMEs, 1 live
- [ ] 12 concept answers + 2 system design practice
- [ ] Resume, GitHub, LinkedIn updated

Aur roadmaps: [Data Engineer aur Data Analyst](https://www.confuse-coder.site/roadmaps). Follow karo [@confuse__coder.dev](https://www.instagram.com/confuse__coder.dev/).
