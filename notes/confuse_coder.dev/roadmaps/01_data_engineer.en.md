# Data Engineer Roadmap 2026
*@confuse__coder.dev · CAREER ROADMAP 01 · Reel: Started straight with Spark? The order is wrong*

---

## 1. What a Data Engineer actually does
A Data Engineer brings a company's data into one place, cleans it, and keeps it so that the Analyst, Scientist and AI teams can use it without it breaking.

A normal day:
- Morning check: did last night's pipeline run or fail? (Airflow / Databricks Jobs)
- Adding a new source: the app's Postgres, a payment API, or live events from Kafka
- Writing transformations in SQL / PySpark: removing duplicates, joins, daily summary tables
- Designing tables in the warehouse (Snowflake / BigQuery / Redshift)
- Data quality checks: why is today's count 90% lower than yesterday's?

| Role | Main work | Output |
|---|---|---|
| Data Engineer | Bring data in, clean it, run pipelines | Reliable tables + pipelines |
| Data Analyst | Answer questions with data | Dashboards, reports |
| Data Scientist | Predictions / models from data | Models, experiments |

In one line: **Analysts and Scientists use data; the Data Engineer builds the road the data travels on for them.**

## 2. Pay and demand
All numbers checked on 27 Nov 2026. (LPA = lakh rupees per year; 1 lakh = 100,000.)

**India** (source: AmbitionBox, "Data Engineer salaries in India", 120,000 salaries, updated 26 Nov 2026):

| Experience | Range (per year) |
|---|---|
| Fresher (0 yr) | ~₹4–8 LPA services, ₹8–15 LPA product (estimate*) |
| 1–3 years | ₹7.5 – 8.3 LPA |
| 3–6 years | ₹11.3 – 12.5 LPA |
| 6–9 years | ₹17.5 – 19.4 LPA |

\*AmbitionBox doesn't give a separate fresher band. This range comes from salary blogs that quote the same data, so treat it as an estimate.

The type of company makes a big difference: IT services ₹9.3–10.2 LPA, software product ₹14.3–15.8 LPA, financial services ₹17–18.8 LPA (same source).

**US** base pay:
- Glassdoor range: **$94K – $146K** per year
- A real posting: Amazon *Data Engineer I* (Bellevue, posted 23 Nov 2026): **$101,300 – $160,000**

**Demand:** In May 2026 the InterviewStack.io job board had 6,877 active Data Engineer postings (US 29%, India 23%). Only **3% had entry-level** titles. So freshers often get in through an *Associate / Trainee / Analyst* role and become DEs while learning on the job. That's why strong projects and SQL matter.

## 3. The roadmap at a glance
10 steps, in this order. Go at your own speed: no deadline, move on only once a step is solid.

| Step | Topics |
|---|---|
| 1. Programming fundamentals | Python, OOP, Git, Linux, Bash |
| 2. SQL & databases | Joins, CTEs, window functions, indexing, PostgreSQL |
| 3. Data modelling | OLTP vs OLAP, star schema, snowflake schema, normalisation, SCD |
| 4. Data warehousing & ETL | ETL vs ELT, data lakes, data warehouses, data pipelines |
| 5. Data transformation | dbt, incremental models, testing, documentation |
| 6. Big data processing | Apache Spark, PySpark, Spark SQL, partitioning |
| 7. Workflow orchestration | Apache Airflow, DAGs, scheduling, monitoring |
| 8. Streaming | Apache Kafka, producers, consumers, event streaming |
| 9. Cloud & modern data platforms | AWS S3, IAM, Glue, Redshift, Snowflake, Databricks, Delta / Iceberg |
| 10. Deployment & production | Docker, CI/CD, logging, monitoring, data quality |

Alongside: after each step its mini project, and **3 portfolio projects** (section 7). Start interview prep (section 10) once steps 1–6 are done.

Rule: **put the most focus on SQL and Python.** In the JD data these two appear in 71% of postings, Spark in 33%. Tools keep changing; SQL doesn't.

## 4. Step by step
Topics inside each step. Every topic has the same fields: what to learn, why, how deep, where from (video, docs, repo), practice, mini project and outcome.

### Step 1 · Programming fundamentals

#### Linux, Git and the command line
- **What to learn:** `ls cd cp mv grep find`, pipes `|`, file permissions, env vars, `ssh`, cron. Git: commit, branch, merge, pull request, `.gitignore`.
- **Why:** Servers run on Linux, and every pipeline is deployed through Git.
- **How deep:** Everyday commands without Googling. Basic shell scripting.
- **Video:** Kunal Kushwaha, Git & GitHub full course (YouTube @KunalKushwaha)
- **Docs / free course:** [MIT Missing Semester](https://missing.csail.mit.edu/), [Learn Git Branching](https://learngitbranching.js.org/)
- **Practice:** Get the line count of every `.csv` file in a folder with one command (`wc -l *.csv`).
- **Mini project:** A Bash script that downloads a public CSV every day, saves it in a dated folder, and runs from cron.
- **Outcome:** No more fear of the terminal, every project on GitHub.

#### Python for data
- **What to learn:** Data types, list/dict, functions, files (CSV, JSON), error handling (`try/except`), virtual env, API calls with `requests`, **pandas** (read, filter, groupby, merge), basic OOP, logging.
- **Why:** Pipelines, Airflow DAGs and PySpark are all written in Python.
- **How deep:** You should be able to handle messy data (missing values, wrong dates, broken rows). You don't need web-dev Python.
- **Video:** Corey Schafer (Python + pandas series, @coreyms), codebasics (pandas, @codebasics)
- **Docs:** [Python tutorial](https://docs.python.org/3/tutorial/), [pandas docs](https://pandas.pydata.org/docs/), [Kaggle Learn: Pandas](https://www.kaggle.com/learn/pandas)
- **Practice:** Get JSON from an API, flatten it, write it to CSV. Read a 1 GB CSV with `chunksize`.
- **Mini project:** Fetch weather data for 30 cities every day and insert it into Postgres (bad rows go to a separate file).
- **Outcome:** You can clean data from any file/API with Python and write it anywhere.

### Step 2 · SQL & databases

#### SQL (the most important)
- **What to learn:**
  1. Basics: `SELECT WHERE GROUP BY HAVING ORDER BY`, joins (inner, left, self), `CASE`
  2. Intermediate: subqueries, CTE (`WITH`), `UNION`, date functions, NULL handling
  3. Advanced: **window functions** (`ROW_NUMBER RANK LAG LEAD SUM() OVER`), dedupe, running totals, gaps & islands
  4. Performance: indexes, `EXPLAIN`, partitioning, why `SELECT *` is costly
  5. DDL / DML: `CREATE`, `INSERT`, `MERGE` / upsert, transactions
- **Why:** The first round of every DE interview is SQL. At companies like Amazon, up to 2 rounds.
- **How deep:** You can write window-function and dedupe queries in 10 minutes. You can read `EXPLAIN`.
- **Video:** Ankit Bansal (interview SQL, @ankitbansal6), techTFQ (@techTFQ), Data with Baraa (full SQL course, @DataWithBaraa)
- **Docs:** [PostgreSQL docs](https://www.postgresql.org/docs/current/)
- **Practice:** [SQLBolt](https://sqlbolt.com/) (start), [PG Exercises](https://pgexercises.com/), [LeetCode SQL 50](https://leetcode.com/studyplan/top-sql-50/), [DataLemur](https://datalemur.com/), [StrataScratch](https://www.stratascratch.com/)
- **Mini project:** Build an e-commerce schema (users, orders, products) in a local Postgres and write queries for 20 business questions: monthly revenue, repeat customers, the top product in each category.
- **Outcome:** Any business question in SQL. The interview SQL round cleared.

### Step 3 · Data modelling

#### Data modelling
- **What to learn:** OLTP vs OLAP, normalisation (1NF–3NF), **star schema** (fact + dimension tables), snowflake schema, **SCD Type 1 / 2** (slowly changing dimensions), grain, surrogate keys.
- **Why:** If the pipeline is right but the table design is wrong, every query will be slow and confusing. "Design a schema for this business" is common in interviews.
- **How deep:** You can draw a star schema for any business (Swiggy, a bank) on a whiteboard. You can write the SQL for SCD2.
- **Video:** Data with Baraa, *SQL Data Warehouse project* (@DataWithBaraa)
- **Book:** Kimball, [*The Data Warehouse Toolkit*](https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/books/data-warehouse-dw-toolkit/) (paid, a classic)
- **Practice:** Build a star schema for Ola/Uber: fact = rides, dims = driver, rider, city, date.
- **Mini project:** Convert the e-commerce Postgres data into a star schema + SCD2 for customer addresses.
- **Outcome:** You can design tables that still make sense a year later.

### Step 4 · Data warehousing & ETL

#### ETL / ELT and pipelines
- **What to learn:** ETL vs ELT, batch vs incremental load, **idempotency** (even if the pipeline runs twice, the data doesn't double), upsert / `MERGE`, the idea of CDC. Data warehouse vs data lake vs lakehouse, and the stages of a pipeline: ingest → store → transform → serve.
- **Why:** The real job of every Data Engineer is pipelines. Data pipelines appear in 74% of JDs, the top item.
- **How deep:** You can draw a pipeline on a whiteboard and explain why re-running it after a failure won't double the data.
- **Video:** Seattle Data Guy (@SeattleDataGuy), DataTalksClub Zoomcamp Modules 1–2
- **Docs / book:** [*Fundamentals of Data Engineering*](https://www.oreilly.com/library/view/fundamentals-of-data/9781098108298/) (Reis & Housley), chapters on the data engineering lifecycle
- **Practice:** Run the Python + Postgres pipeline twice. Did duplicates appear? Make it idempotent with `MERGE` / delete-insert.
- **Mini project:** CSV files → raw table → clean table → summary table, each step a separate SQL script.
- **Outcome:** You can confidently explain ETL/ELT, lake/warehouse and idempotency in an interview.

### Step 5 · Data transformation

#### dbt
- **What to learn:** **dbt:** models, `ref()`, sources, tests (`unique`, `not_null`), docs, **incremental models**, seeds, snapshots.
- **Why:** These days most teams load data into the warehouse first and transform it with SQL (dbt). dbt appears in 24% of JDs.
- **How deep:** You can write an incremental dbt model + tests (`unique`, `not_null`).
- **Free course:** [dbt Learn](https://www.getdbt.com/dbt-learn) (dbt Fundamentals is free) + [dbt guides](https://docs.getdbt.com/guides)
- **Docs:** [docs.getdbt.com](https://docs.getdbt.com/)
- **Repo:** [dbt-labs/jaffle-shop](https://github.com/dbt-labs/jaffle-shop) (the official demo project)
- **Practice:** Clone Jaffle Shop and add a new model `customer_lifetime_value` with tests.
- **Mini project:** Raw CSVs → Postgres/DuckDB → dbt staging → marts (star schema) → a dbt docs site.
- **Outcome:** You can build the transform layer of the modern data stack yourself.

### Step 6 · Big data processing

#### Apache Spark / PySpark
- **What to learn:** Why distributed? Driver/executor, partitions, lazy evaluation, transformations vs actions, the DataFrame API, Spark SQL, joins and the **shuffle**, broadcast joins, caching, file formats (**Parquet**), handling skew, reading the Spark UI.
- **Why:** For when the data doesn't fit on one machine. Spark 33% + Databricks 29% of JDs.
- **How deep:** You can write ETL with PySpark DataFrames and explain why a job is slow (shuffle, skew, small files).
- **Video:** Darshil Parmar (@DarshilParmar), Sumit Mittal (@sumitmittal07), DataTalksClub Zoomcamp Module 6
- **Docs:** [spark.apache.org/docs](https://spark.apache.org/docs/latest/)
- **Repo:** [databricks/LearningSparkV2](https://github.com/databricks/LearningSparkV2) (examples from the book *Learning Spark*)
- **Practice:** On the NYC Taxi data (available in the Zoomcamp): hourly trips, top zones, average fare. Time the same query on Parquet vs CSV.
- **Mini project:** Clean 10M+ rows with PySpark and write them to partitioned Parquet (year/month).
- **Outcome:** Confident with big data, able to answer Spark interview questions.

### Step 7 · Workflow orchestration

#### Apache Airflow
- **What to learn:** DAGs, tasks, operators, scheduling (cron), dependencies, retries, backfill, XCom, sensors, connections/variables, the TaskFlow API.
- **Why:** To run pipelines on time every day, in the right order, with retries on failure. Still the default orchestrator in India. 29% of JDs.
- **How deep:** You can write a daily DAG that does extract → load → dbt run, with retries and alerts.
- **Free course:** [Astronomer Academy](https://academy.astronomer.io/)
- **Docs:** [airflow.apache.org/docs](https://airflow.apache.org/docs/)
- **Practice:** Turn the weather script into a DAG; try `catchup` and backfill.
- **Mini project:** Airflow + Postgres on Docker Compose; a DAG that fetches API data daily and runs dbt.
- **Outcome:** You can schedule and monitor pipelines like in production.

### Step 8 · Streaming

#### Apache Kafka
- **What to learn:** Topics, partitions, offsets, producers, consumers, consumer groups, retention, at-least-once vs exactly-once, the idea of Kafka Connect, reading with Spark Structured Streaming.
- **Why:** For live data (orders, clicks, payments). 17% of JDs, but more in senior roles.
- **How deep:** You can write a producer/consumer in Python and explain partitions and consumer groups.
- **Free course:** [Confluent Developer courses](https://developer.confluent.io/courses/)
- **Docs:** [kafka.apache.org/documentation](https://kafka.apache.org/documentation/)
- **Practice:** Run Kafka in Docker, produce fake orders, run 2 consumers in one group and watch how the partitions get split.
- **Mini project:** Fake click events → Kafka → Python consumer → per-minute counts in Postgres.
- **Outcome:** You understand both batch and streaming.

### Step 9 · Cloud & modern data platforms

#### One cloud (AWS first)
- **What to learn (AWS):** S3, IAM (roles, policies), Glue (catalog + jobs), Athena, Redshift, EMR, Lambda, Kinesis basics. Set up billing alerts on day one.
- **Why:** 63% of JDs ask for some cloud. AWS 44%, Azure 33%, GCP 25%. Go deep on one cloud; for the others, knowing the name mapping is enough.
- **Azure / GCP mapping:** S3 = ADLS / GCS · Glue = Data Factory / Dataflow · Redshift = Synapse-Fabric / BigQuery · Kinesis = Event Hubs / Pub/Sub
- **How deep:** You can build an S3 → Glue → Athena pipeline yourself and fix IAM errors yourself.
- **Free:** [AWS Skill Builder](https://skillbuilder.aws/), [AWS Glue docs](https://docs.aws.amazon.com/glue/)
- **Certification (optional, paid):** [AWS Certified Data Engineer – Associate](https://aws.amazon.com/certification/certified-data-engineer-associate/) or, for Azure, [Microsoft Fabric Data Engineer (DP-700)](https://learn.microsoft.com/en-us/credentials/certifications/fabric-data-engineer-associate/)
- **Practice:** Put a CSV in S3, run a Glue crawler, query it with Athena.
- **Mini project:** A Lambda puts API data into S3 every day; query the Athena table.
- **Outcome:** You can write "AWS" on your resume and defend it in an interview.

#### Snowflake, Databricks and the lakehouse
- **What to learn:** Snowflake: warehouses (compute), stages, `COPY INTO`, time travel. Databricks: notebooks, clusters, jobs, Unity Catalog. Lakehouse table formats: **Delta Lake** and **Apache Iceberg** (ACID on files, time travel, schema evolution).
- **Why:** Snowflake is in 31% and Databricks in 29% of JDs. Both have free trials.
- **How deep:** You can run an end-to-end pipeline on one platform. The other's concepts are clear.
- **Free:** [Databricks free training](https://www.databricks.com/learn/training), [Snowflake docs](https://docs.snowflake.com/), [Databricks docs](https://docs.databricks.com/), [delta.io](https://delta.io/), [iceberg.apache.org](https://iceberg.apache.org/)
- **Certification (optional):** [Databricks Certified Data Engineer Associate](https://www.databricks.com/learn/certification/data-engineer-associate)
- **Practice:** Make the NYC Taxi data a Delta table on Databricks Free Edition; try `MERGE` and time travel.
- **Mini project:** Bronze → Silver → Gold (medallion) tables on Databricks or Snowflake.
- **Outcome:** Hands-on experience with a modern warehouse/lakehouse.

### Step 10 · Deployment & production

#### Docker and CI/CD
- **What to learn:** Images, containers, Dockerfiles, `docker compose`, volumes. Tests and lint on every push with GitHub Actions.
- **Why:** So every project gets beyond "it runs on my laptop". CI/CD is in 30% of JDs.
- **Docs:** [Docker get started](https://docs.docker.com/get-started/)
- **Practice:** Write a Dockerfile for your Python ETL.
- **Mini project:** The whole Airflow + Postgres + dbt project runs with `docker compose up`, and dbt tests run on GitHub Actions.
- **Outcome:** Any recruiter can run your project with one command.

#### Data quality and monitoring
- **What to learn:** Row count checks, null/unique checks, freshness, schema change detection, alerting (Slack/email), the idea of lineage. Tools: dbt tests, Great Expectations.
- **Why:** Data quality is in 43% of JDs. Wrong data quietly reaching a dashboard is the worst kind of bug.
- **Docs:** [Great Expectations docs](https://docs.greatexpectations.io/)
- **Practice:** Add 5 checks to your pipeline, fail one on purpose and watch the alert.
- **Outcome:** Your pipeline doesn't just run, it's trusted too.

### The whole course in one place
- [**DataTalksClub Data Engineering Zoomcamp**](https://github.com/DataTalksClub/data-engineering-zoomcamp): free, 47k+ GitHub stars. Docker, Terraform, GCP, BigQuery, dbt, Spark, Kafka, homework and a final project. Self-paced any time, with a live cohort in January.
- [**Data Engineer Handbook**](https://github.com/DataExpert-io/data-engineer-handbook) (Zach Wilson): 45k+ stars, books, communities, newsletters, free bootcamp links.
- [awesome-data-engineering](https://github.com/igorbarinov/awesome-data-engineering): a big list of tools, for when you're looking for an alternative to some tool.
- Paid, structured: [IBM Data Engineering Professional Certificate](https://www.coursera.org/professional-certificates/ibm-data-engineer) (Coursera). Book: [*Fundamentals of Data Engineering*](https://www.oreilly.com/library/view/fundamentals-of-data/9781098108298/) (Reis & Housley).
- Career + industry talk: Seattle Data Guy (@SeattleDataGuy), DataExpert / Zach Wilson (@EcZachly_).

## 5. How to study
**The study loop for every topic (at your own speed):**
1. Concept: understand the idea from a video or the docs.
2. Code: type it yourself and run it. No copy-paste.
3. Build: that topic's mini project.
4. Practice: a few SQL problems + the topic's notes on 1 page.
5. Revise: go over it once before the next topic. If you're stuck, don't rush ahead.

**Why this order:** Without SQL + Python, Spark/dbt/Airflow is just running tools. Foundation first, then tools, and after each tool, plug it into your previous project. One project that keeps growing through every phase is best.

**How to handle hard topics:**
- **Spark internals:** Open the Spark UI and look at a join's shuffle stage. Change the partitions and note the time. You learn more from watching than from reading.
- **Kafka partitions:** 1 producer, 3 partitions, 2 consumers; print logs in the terminal showing who reads what.
- **Window functions:** First draw the result table by hand on paper, then write the query.
- **SCD2:** Build the history by hand in Excel with 3 rows, then the SQL.

**What to skip (for now):** Deep Hadoop MapReduce, Scala (unless the JD asks for it), deep Kubernetes, every new tool. One orchestrator, one cloud, one warehouse is enough.

## 6. Practice bank
**SQL (daily):**
1. All of LeetCode SQL 50
2. DataLemur free questions (FAANG style)
3. StrataScratch (company-wise questions)
4. Solve along with Ankit Bansal's interview SQL playlist yourself first, then watch the video

**Must-do SQL patterns:** second highest salary, dedupe with `ROW_NUMBER`, running total, month-over-month growth with `LAG`, consecutive-day logins (gaps & islands), top N per group, pivot with `CASE`, users who did A but not B (anti join).

**PySpark exercises:**
1. CSV → DataFrame → fix the schema → Parquet
2. groupBy + window function (top 3 per category)
3. Broadcast join vs normal join, compare the time
4. Fix a skewed key with salting

**Assignments (for yourself):**
- A pipeline that creates no duplicates even if it runs twice (idempotent)
- Make a dbt model incremental and compare it with full-refresh
- An Airflow DAG that backfills 7 days

## 7. Projects (GitHub portfolio)
Every project has: a README with an architecture diagram, one-command setup, sample data, and "what I learned".

**Beginner: API to Postgres ETL**
- Stack: Python, requests, pandas, Postgres, cron, Docker
- What: Daily data from a public API (weather / crypto prices / cricket), cleaned, upserted into Postgres
- Proves: Python, SQL, idempotent loads

**Intermediate: Batch analytics pipeline**
- Stack: Airflow, dbt, Postgres / DuckDB or a Snowflake trial, Docker Compose, GitHub Actions
- What: Raw e-commerce / NYC Taxi data → staging → star schema marts → a simple dashboard (Metabase / Streamlit)
- Proves: Modelling, orchestration, testing, the modern data stack

**Advanced: Streaming lakehouse**
- Stack: Kafka, Spark Structured Streaming, Delta Lake / Iceberg, S3 (or MinIO), Airflow, Terraform (optional)
- What: Fake orders/clicks into Kafka → Spark stream → Bronze/Silver/Gold tables → a live metrics dashboard + data quality alerts
- Proves: Streaming, big data, cloud, production thinking

**Bonus idea:** Do the Zoomcamp final project and get a peer review. A real dataset (Indian government open data, IPL ball-by-ball) makes it unique.

## 8. The list of tools
| Area | Must-have (fresher) | Good-to-have (2+ yrs) |
|---|---|---|
| Languages | SQL, Python | Scala, Java |
| Processing | pandas, PySpark | Flink, Spark tuning |
| Orchestration | Airflow | Dagster, Prefect |
| Transform | dbt | dbt advanced macros |
| Warehouse | Postgres + 1 of Snowflake / BigQuery / Redshift | Multiple |
| Lakehouse | Parquet, Delta basics | Iceberg, Unity Catalog |
| Streaming | Kafka basics | Kafka Connect, CDC (Debezium) |
| Cloud | AWS (S3, Glue, Athena, IAM) | Azure / GCP, Terraform |
| DevOps | Git, Docker, GitHub Actions | Kubernetes |
| Quality | dbt tests | Great Expectations, observability tools |

## 9. What companies actually ask for
An analysis of 6,877 Data Engineer postings (InterviewStack.io job board, May 2026, US 29% + India 23%):

| Skill | % of postings |
|---|---|
| Data pipelines / ETL | 74% |
| SQL | 71% |
| Python | 71% |
| AWS | 44% |
| Data quality | 43% |
| Data modelling | 38% |
| Azure | 33% |
| Spark | 33% |
| Snowflake | 31% |
| CI/CD | 30% |
| Databricks | 29% |
| Airflow | 29% |
| dbt | 24% |
| Kafka | 17% |
| Docker / Terraform | 14% each |

**Real JDs (Nov 2026):**
- **Amazon Data Engineer I** (US, 23 Nov 2026): 1+ yr DE, data modelling + warehousing + ETL, SQL, Python, AWS (Redshift, S3, Glue, EMR, Kinesis, Lambda, IAM). Preferred: Spark, Hive.
- **Walmart Staff Data Engineer** (US, 13 Nov 2026): Spark, Kafka, deep SQL, GCP (BigQuery, Dataflow, Pub/Sub), Airflow, 3+ yrs.
- **India fresher / early-career DE listings:** strong SQL + Python + DSA, PySpark, data modelling basics, and **pipeline projects on GitHub**.

**What this means for a fresher:** SQL + Python + 1 cloud + Spark basics + 2–3 end-to-end projects. **For experienced people:** system design, cost/performance tuning, streaming, data quality and ownership.

## 10. Interview preparation
**Round pattern (common):** SQL coding → Python/PySpark coding → concepts → pipeline/system design → behavioural/project deep dive.

**Concept questions (remember the short answers):**
1. *ETL vs ELT?* In ETL the transform happens before the load; in ELT it happens inside the warehouse (dbt).
2. *Star vs snowflake schema?* In star the dims are flat (fast queries); in snowflake the dims are normalised.
3. *SCD Type 1 vs 2?* Type 1 overwrites; Type 2 adds a new row + history via `valid_from / valid_to`.
4. *What is an idempotent pipeline?* Run it any number of times and the result is the same. `MERGE` / delete-insert by partition.
5. *Partitioning vs bucketing?* Partition = a folder per column value (date); bucket = a fixed number of files by hash.
6. *When does a shuffle happen in Spark?* On `groupBy`, `join`, `distinct`, `repartition`. It's expensive.
7. *When to use a broadcast join?* When one table is small (MBs), send it to every executor and avoid the shuffle.
8. *How to fix data skew?* Salting, broadcast, AQE (adaptive query execution).
9. *Why Parquet?* Columnar, compressed, reads only the columns you need.
10. *Ordering guarantee in Kafka?* Only within a single partition.
11. *What is CDC?* Capturing a source DB's changes (insert/update/delete) from its log and passing them on.
12. *Data lake vs warehouse vs lakehouse?* Lake = cheap raw files, warehouse = structured fast SQL, lakehouse = warehouse-like ACID on files (Delta/Iceberg).

**SQL coding (expect 2–4):** top N per group, MoM growth, consecutive days, dedupe to the latest record, median, cumulative sum.

**Python coding:** dict/list problems (easy–medium DSA), parse a file and aggregate, flatten JSON.

**Scenario questions:**
- "The pipeline failed at 3 a.m. and the dashboard is empty in the morning. What do you do?" → logs, retry, root cause, backfill, alert, post-mortem, add a test.
- "Today's data came in 90% lower than yesterday's." → check the source, freshness, schema change, partial load; a quality check should have caught it first.
- "A Spark job went from 10 min to 2 hours." → Spark UI, skew, small files, shuffle partitions, data growth.
- "Design a daily revenue dashboard for Swiggy's orders." → sources, batch vs stream, star schema, orchestration, quality, cost.
- "The source renamed a column." → schema contracts, alerting, versioned models.

**Resources:** DataLemur + StrataScratch (SQL), Zoomcamp homework (concepts), *Fundamentals of Data Engineering* (design).

## 11. Career preparation
**Resume (1 page):**
- Top: a skills line in exactly the JD's words (SQL, Python, PySpark, Airflow, dbt, AWS S3/Glue, Snowflake).
- Projects > courses. Every bullet: *what you built + the tool + a number*. Example: "Built Airflow + dbt pipeline loading 2M NYC taxi rows daily into a star schema; 12 dbt tests catch bad loads."
- Certifications only if they're real (AWS DE Associate / Databricks Associate).

**GitHub:**
- 3 pinned projects (beginner, intermediate, advanced), each with an architecture image + `docker compose up`.
- Profile README: one line, "Data Engineer: SQL, PySpark, Airflow, dbt, AWS".
- Regular commits; never push `.env`.

**LinkedIn:**
- Headline: "Aspiring Data Engineer | SQL · Python · PySpark · Airflow · AWS"
- About: 3 lines: what you build, which tools, the result of one project.
- A short post for every project (architecture diagram + 3 learnings). Recruiters search for "Data Engineer" + skills.

**How to apply:**
- Entry-level DE roles are few (3%), so search these titles too: *Associate Data Engineer, Data Engineer Trainee, Big Data Engineer, ETL Developer, Analytics Engineer, Data Analyst (SQL heavy)*.
- The Data/Cloud practices of service companies (TCS, Infosys, Accenture, Deloitte, Fractal) hire freshers, who then move into DE internally.
- Official career pages + LinkedIn Jobs (last-24h filter) + referrals. For every application, match your resume's skills to the JD.
- Daily: 5 targeted applications > 50 random ones.

## 12. One-page checklist
- [ ] Linux + Git: daily commands, all projects on GitHub
- [ ] Python: an API → clean → DB script
- [ ] SQL: LeetCode SQL 50 done, comfortable with window functions
- [ ] You can build a star schema + SCD2
- [ ] A dbt project with tests
- [ ] PySpark ETL on 10M+ rows, you can read the Spark UI
- [ ] An Airflow DAG with retries + backfill
- [ ] A Kafka producer/consumer
- [ ] AWS: an S3 + Glue + Athena pipeline
- [ ] Medallion tables on Snowflake or Databricks
- [ ] Docker Compose + GitHub Actions
- [ ] 3 portfolio projects with READMEs
- [ ] 100+ SQL problems, 12 concept answers ready
- [ ] Resume, GitHub, LinkedIn updated
- [ ] 5 targeted applications per day

Next roadmap: Data Analyst. Follow [@confuse__coder.dev](https://www.instagram.com/confuse__coder.dev/).
