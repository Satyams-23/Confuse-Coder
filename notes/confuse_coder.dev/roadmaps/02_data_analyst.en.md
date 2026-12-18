# Data Analyst Roadmap 2026
*@confuse__coder.dev · CAREER ROADMAP 02 · Reel: Data Analyst means just Excel? No.*

---

## 1. What a Data Analyst actually does
A Data Analyst answers the company's questions with data: "why did sales drop?", "which city gives the most profit?", "did the new feature work?". Then they show the answer in a dashboard or a short report so a manager can decide in 30 seconds.

A normal day:
- Morning: checking yesterday's numbers on the dashboard (Power BI / Tableau / Looker)
- A manager's question comes in: pull the data with SQL, clean it in Excel or Python
- Fighting messy data: duplicates, missing values, wrong dates, different names for the same city
- Updating a dashboard or building a new one, and writing a 3-line insight: what happened, why, what to do now
- Sometimes: reading an A/B test result, "is this difference real or luck?"

| Role | Main work | Output |
|---|---|---|
| Data Analyst | Answer questions with data | Dashboards, reports, insights |
| Data Engineer | Bring data in, clean it, pipelines | Reliable tables + pipelines |
| Data Scientist | Predictions / models from data | Models, experiments |

In one line: **the Data Engineer builds the road for the data; the Data Analyst travels that road and tells the business what lies ahead.**

## 2. Pay and demand
All numbers checked on 1 Dec 2026. (LPA = lakh rupees per year; 1 lakh = 100,000.)

**India** (source: AmbitionBox, "Data Analyst salaries in India", 150,000 salaries, updated 28 Nov 2026):

| Experience | Range (per year) |
|---|---|
| Fresher (0–1 yr) | ₹3.5 – 5.1 LPA (only 30 salaries, a small sample*) |
| 1–3 years | ₹5.2 – 5.7 LPA |
| 3–6 years | ₹7.2 – 7.9 LPA |
| 6–9 years | ₹7.7 – 11.3 LPA |

\*The fresher band is based on very few people, so treat it as a rough idea.

The type of company makes a big difference: IT services ₹5.8–6.4 LPA, internet / product ₹8.1–8.9 LPA, financial services ₹9.4–10.4 LPA (same source). The average salary grew 14% in 2 years.

**US** base pay:
- Median base across 479 US postings: **$87,200** (InterviewStack.io, May 2026). Indeed's US average is also ~$87K.
- A real posting: Amazon *Business Intelligence Engineer I* (Seattle / Bellevue): **$82,300 – $144,000**. At Amazon, this is the title for a SQL-heavy analyst.
- Which skills raise pay (US median base): A/B testing and dbt ~$115K, Looker ~$110K, Snowflake ~$104K. Excel alone ~$82K.

**Demand:** Of 2,585 Data Analyst postings (InterviewStack.io job board, May 2026, US 39%, India 10%), only **8% had entry-level** titles. So freshers often get in through titles like *MIS Analyst, Associate Analyst, Junior Data Analyst, Business Analyst*. That's why SQL and portfolio dashboards need to be strong.

## 3. The roadmap at a glance
8 steps, in this order. Go at your own speed: no deadline, move on only once a step is solid.

| Step | Topics |
|---|---|
| 1. Excel & spreadsheets | Formulas, XLOOKUP, pivot tables, charts, Power Query basics |
| 2. Statistics & business basics | Mean / median, distribution, correlation, sampling, KPIs, business metrics |
| 3. SQL | Joins, GROUP BY, CTEs, window functions, PostgreSQL |
| 4. Data visualization & BI | Power BI (DAX, data model) or Tableau, dashboard design |
| 5. Python for analysis | pandas, NumPy, matplotlib / seaborn, Jupyter |
| 6. Data cleaning & modelling | Messy data, Power Query, star schema, data quality checks |
| 7. Storytelling & business sense | Writing insights, presentation, stakeholder questions, A/B testing |
| 8. Modern data stack (bonus) | BigQuery / Snowflake, Looker, dbt basics, AI tools for analysis |

Alongside: after each step its mini project, and **3 portfolio projects** (section 7). Start interview prep (section 10) once steps 1–5 are done.

Rule: **start with Excel, don't stop at Excel.** In the JD data SQL appears in 72% of postings, Python in 53%, and Excel in only 35%. Excel is the entry ticket; SQL is the real work.

## 4. Step by step
Topics inside each step. Every topic has the same fields: what to learn, why, how deep, where from (video, docs, repo), practice, mini project and outcome.

### Step 1 · Excel & spreadsheets

#### Excel for analysis
- **What to learn:** Cell references (`$A$1`), `IF`, `SUMIFS`, `COUNTIFS`, `AVERAGEIFS`, **`XLOOKUP`** (and `VLOOKUP` so you can read it), text/date functions, **pivot tables**, conditional formatting, charts, data validation, `FILTER` / `UNIQUE` / `SORT`.
- **Why:** In India, first jobs like MIS Analyst and Associate Analyst are Excel-heavy. And every manager ends up opening Excel.
- **How deep:** Take 10,000 rows of sales data and, without Googling, get "region-wise monthly revenue" and the top 5 products with a pivot.
- **Video:** Chandoo (@chandoo_), Alex The Analyst Excel playlist (@AlexTheAnalyst)
- **Docs:** [Exceljet](https://exceljet.net/) (a simple example for every formula), [Microsoft Excel help](https://support.microsoft.com/en-us/excel), [Chandoo.org](https://chandoo.org/)
- **Practice:** Take a retail dataset from the [Maven Analytics data playground](https://mavenanalytics.io/data-playground) and solve 15 questions with pivots.
- **Mini project:** A sales tracker: raw data sheet → pivot → 4 charts → a "summary" sheet where a slicer changes the month.
- **Outcome:** No more fear of Excel; you can build any MIS-style report.

#### Power Query (inside Excel)
- **What to learn:** Importing data (CSV, folder), splitting/merging columns, fixing types, removing duplicates, append and merge queries, refresh.
- **Why:** The daily copy-paste work becomes one refresh button. The same skill carries straight over to Power BI.
- **How deep:** 12 monthly CSV files from a folder into one clean table, refreshed with one click.
- **Docs:** [Microsoft Learn: Power BI training](https://learn.microsoft.com/en-us/training/powerplatform/power-bi) (the Power Query modules work the same in Excel)
- **Practice:** Clean a messy file (mixed date formats, extra spaces) with Power Query.
- **Outcome:** Your first data-cleaning tool in hand.

### Step 2 · Statistics & business basics

#### Statistics for analysts
- **What to learn:** Mean, median, mode (and when the median is better), variance / standard deviation, percentiles, distributions, outliers, correlation vs causation, sampling, the idea of a confidence interval, the simple meaning of a hypothesis test and a p-value.
- **Why:** 38% of JDs ask for statistics. Whether "the average order value went up" is real or due to one big order, only stats can tell you.
- **How deep:** For any number, you can say how reliable it is. No need to memorise formulas; understand the meaning.
- **Video:** StatQuest with Josh Starmer (@statquest)
- **Free course / book:** [Khan Academy: Statistics & probability](https://www.khanacademy.org/math/statistics-probability), [OpenIntro Statistics](https://www.openintro.org/book/os/) (free PDF)
- **Practice:** Find the mean and median of a salary dataset, then again after removing the top 1%. Which changed more, and why?
- **Mini project:** "Do more orders come in on weekends?": check it with data and write the answer in one paragraph, including how confident you are.
- **Outcome:** You learn to question numbers, not just show them.

#### Business metrics and KPIs
- **What to learn:** Revenue, profit margin, AOV (average order value), conversion rate, retention / churn, CAC, LTV, DAU/MAU, funnels, the idea of cohorts, YoY / MoM growth.
- **Why:** An analyst's job is to speak the language of the business. Interviews ask questions like "Swiggy's orders dropped 10%, what will you check?".
- **How deep:** You can name the 5 main KPIs of any app (Zomato, Netflix, a bank) and how you'd get them with SQL.
- **Practice:** Pick 3 apps and draw each one's funnel (visit → signup → first order → repeat) on paper.
- **Outcome:** You can decide what a dashboard should show.

### Step 3 · SQL

#### SQL (the most important)
- **What to learn:**
  1. Basics: `SELECT WHERE GROUP BY HAVING ORDER BY`, joins (inner, left, self), `CASE`, `DISTINCT`
  2. Intermediate: subqueries, CTE (`WITH`), `UNION`, date functions, NULL handling (`COALESCE`)
  3. Advanced: **window functions** (`ROW_NUMBER RANK LAG LEAD SUM() OVER`), running totals, MoM growth, top N per group
  4. Analysis patterns: cohort / retention tables, funnel conversion, pivot with `CASE`
  5. A little performance: what indexes are, why to avoid `SELECT *`
- **Why:** SQL is in 72% of Data Analyst JDs, the top item. Every analyst interview has a SQL round.
- **How deep:** You can write a window-function or cohort query in 10–15 minutes. You hear a business question and think of the query straight away.
- **Video:** Alex The Analyst (SQL series, @AlexTheAnalyst), Luke Barousse (SQL for data analytics, @LukeBarousse), techTFQ (@techTFQ), Ankit Bansal (interview SQL, @ankitbansal6)
- **Docs / free course:** [Kaggle Learn: Intro to SQL](https://www.kaggle.com/learn/intro-to-sql), [PostgreSQL docs](https://www.postgresql.org/docs/current/)
- **Practice:** [SQLBolt](https://sqlbolt.com/) (start), [LeetCode SQL 50](https://leetcode.com/studyplan/top-sql-50/), [DataLemur](https://datalemur.com/), [StrataScratch](https://www.stratascratch.com/)
- **Repo:** [lukebarousse/SQL_Project_Data_Job_Analysis](https://github.com/lukebarousse/SQL_Project_Data_Job_Analysis) (a SQL project on real job postings data; look at how the README is written)
- **Mini project:** Load an e-commerce dataset into a local Postgres and write queries for 20 business questions: monthly revenue, repeat customers, the top product in each category, monthly retention.
- **Outcome:** Any business question in SQL. The interview SQL round cleared.

### Step 4 · Data visualization & BI

#### Power BI (or Tableau)
- **What to learn:** Data import + Power Query, the **data model** (relationships, star schema), **DAX** basics (`SUM`, `CALCULATE`, `FILTER`, time intelligence like `TOTALYTD`, `SAMEPERIODLASTYEAR`), measures vs calculated columns, visuals, slicers, drill-through, publish & share.
- **Why:** Visualization is in 68% and a BI tool in ~74% of JDs. Power BI and Tableau are level at 40% each; companies ask for "either one". Power BI is more common in India, so start with it.
- **How deep:** You can build a multi-page dashboard with a YoY growth DAX measure and filters that work correctly.
- **Video:** Guy in a Cube (Power BI, @GuyinaCube), codebasics (Power BI, @codebasics), Alex The Analyst (Tableau / Power BI, @AlexTheAnalyst)
- **Docs / free:** [Microsoft Learn: Power BI training](https://learn.microsoft.com/en-us/training/powerplatform/power-bi), [Power BI docs](https://learn.microsoft.com/en-us/power-bi/), [Tableau Public](https://public.tableau.com/) (free, put your dashboards online), [Tableau help](https://help.tableau.com/current/pro/desktop/en-us/default.htm)
- **Certification (optional, paid):** [Microsoft Power BI Data Analyst (PL-300)](https://learn.microsoft.com/en-us/credentials/certifications/data-analyst-associate/)
- **Practice:** 3 kinds of dashboard from the same dataset: executive (4 KPIs), sales manager (region / product), operations (daily trend).
- **Mini project:** A sales dashboard: KPI cards, monthly trend, region map, top products, slicers. Publish it (Tableau Public, or a Power BI screenshot + the .pbix on GitHub).
- **Outcome:** A dashboard worth showing in your portfolio.

#### Dashboard design
- **What to learn:** Choosing the right chart (trend = line, comparison = bar, part of a whole = rarely a pie), removing clutter, one colour for highlighting, the most important number at the top left, titles that state the insight ("North region fell 12%", not "Sales by region").
- **Why:** Good data with a bad dashboard = nobody will use it.
- **Book / blog:** [Storytelling with Data](https://www.storytellingwithdata.com/) (Cole Nussbaumer Knaflic)
- **Practice:** Take anyone's bad dashboard (you'll find them on Tableau Public) and redesign it.
- **Outcome:** A dashboard that makes sense in 30 seconds.

### Step 5 · Python for analysis

#### Python + pandas
- **What to learn:** Python basics (variables, list, dict, loops, functions), **Jupyter notebooks**, **pandas** (read CSV/Excel, filter, `groupby`, `merge`, `pivot_table`, missing values, dates), NumPy basics, charts with matplotlib / seaborn.
- **Why:** Python is in 53% of JDs, more than Excel (35%). For big data (hundreds of thousands of rows), automation and recurring reports.
- **How deep:** You can clean a messy CSV with pandas and make 5 charts and a summary table. You don't need web-dev or DSA-heavy Python.
- **Video:** Alex The Analyst (pandas series, @AlexTheAnalyst), Corey Schafer (pandas, @coreyms), codebasics (@codebasics)
- **Docs / free course:** [Python tutorial](https://docs.python.org/3/tutorial/), [Kaggle Learn: Pandas](https://www.kaggle.com/learn/pandas), [Kaggle Learn: Data Visualization](https://www.kaggle.com/learn/data-visualization), [pandas docs](https://pandas.pydata.org/docs/)
- **Repo:** [codebasics/py](https://github.com/codebasics/py) (7k+ stars, code for Python + pandas tutorials)
- **Practice:** Take any Kaggle dataset; in one notebook: load → clean → 5 questions → 5 charts.
- **Mini project:** An EDA (exploratory data analysis) notebook: an IPL / Zomato / Netflix dataset, 10 insights, each with a chart and one line.
- **Outcome:** You can keep working past Excel's limits, and automate reports.

### Step 6 · Data cleaning & modelling

#### Data cleaning
- **What to learn:** Missing values (drop, fill, or flag), duplicates, inconsistent text ("Bangalore" vs "Bengaluru"), date formats, outliers, data types, keeping a "cleaning log" of what changed.
- **Why:** Half an analyst's time goes into cleaning data. Data quality is listed separately in 24% of JDs.
- **How deep:** You can clean any messy file with SQL, Excel or pandas, any of the three, and say what assumptions you made.
- **Video:** Alex The Analyst, *Data cleaning in SQL* and *in pandas* (@AlexTheAnalyst)
- **Repo:** [AlexTheAnalyst/PortfolioProjects](https://github.com/AlexTheAnalyst/PortfolioProjects) (data cleaning + exploration SQL projects, 1.6k stars)
- **Practice:** Take a messy dataset like Nashville housing and clean it with SQL.
- **Outcome:** Instead of saying "the data is wrong", you can fix it.

#### Data modelling basics
- **What to learn:** Fact vs dimension tables, **star schema**, primary / foreign keys, one-to-many relationships, grain ("what is one row?"), a date table.
- **Why:** If the Power BI data model is wrong, every number comes out wrong. 15% of JDs ask for data modelling directly.
- **How deep:** You can build a star schema for sales data: fact = orders, dims = customer, product, date, store.
- **Docs:** [Power BI docs](https://learn.microsoft.com/en-us/power-bi/) (the star schema guidance page)
- **Practice:** Split a flat Excel sheet into 1 fact + 3 dimension tables and build the relationships in Power BI.
- **Outcome:** Dashboards that stay correct and fast even on big data.

### Step 7 · Storytelling & business sense

#### Insight and storytelling
- **What to learn:** What happened → why it happened → what to do now (the 3-line rule), executive summaries, one message per slide, the "so what?" test, giving numbers context (vs last month, vs target).
- **Why:** An analyst's value isn't in the chart, it's in the decision. Explaining your project in an interview is this same skill.
- **How deep:** You can give a 1-minute explanation of each of your projects without slides.
- **Book / blog:** [Storytelling with Data](https://www.storytellingwithdata.com/)
- **Practice:** At the end of every mini project, write a 5-line "insight memo" as if sending it to a manager.
- **Outcome:** You can turn data into decisions.

#### A/B testing basics
- **What to learn:** Control vs variant, choosing a metric, the idea of sample size, statistical significance, common mistakes (stopping the test early, too many metrics).
- **Why:** At product companies (Swiggy, Flipkart, Meesho) analysts read experiments. In the US data, postings with A/B testing have a median base of ~$115K, the highest.
- **How deep:** Looking at a test result, you can say: it's a winner, a loser, or we can't tell yet.
- **Video:** StatQuest (hypothesis testing, @statquest)
- **Practice:** Find an "A/B test" dataset on Kaggle and compare conversion in Python.
- **Outcome:** Ready for product analyst interviews.

### Step 8 · Modern data stack (bonus)

#### Cloud warehouse, Looker and dbt
- **What to learn:** Running SQL on BigQuery (free sandbox) or Snowflake (free trial), a free dashboard with [Looker Studio](https://lookerstudio.google.com/), the idea of dbt (SQL models + tests).
- **Why:** At big companies the data isn't in Excel, it's in a warehouse. Looker 15%, Snowflake 12%, dbt 9% of JDs, and they come with higher pay (US median $104K–115K).
- **How deep:** You can query a public dataset in BigQuery and build a Looker Studio dashboard.
- **Practice:** 10 queries on one of the BigQuery public datasets.
- **Outcome:** You can defend "cloud warehouse" on your resume.

#### AI tools for analysis
- **What to learn:** Having ChatGPT / Claude / Copilot draft SQL or formulas and **verifying it yourself**, the idea of Excel Copilot / Power BI Copilot, when AI output goes wrong.
- **Why:** AI writes the query, but catching a wrong join or a wrong number is the analyst's job. 20% of JDs ask for ML & AI skills.
- **How deep:** You can read SQL from an AI and say where it's wrong.
- **Practice:** Have AI write 5 SQL queries, test each one yourself, note the mistakes.
- **Outcome:** AI speeds you up instead of replacing you.

### The whole course in one place
- [**Google Data Analytics Professional Certificate**](https://www.coursera.org/professional-certificates/google-data-analytics) (Coursera): beginner friendly, spreadsheets + SQL + Tableau + R. Paid, but financial aid is available.
- [**Microsoft Learn: Power BI**](https://learn.microsoft.com/en-us/training/powerplatform/power-bi): free, the full PL-300 syllabus.
- [**Kaggle Learn**](https://www.kaggle.com/learn/intro-to-sql): free short courses (SQL, pandas, data viz) with practice in the browser.
- [Data-Analyst-Roadmap](https://github.com/mrankitgupta/Data-Analyst-Roadmap) (1k+ stars): a list of free resources, for when you need an alternative for some topic.
- YouTube: Alex The Analyst (bootcamp + portfolio projects), Luke Barousse (SQL / Python for analysts), Maven Analytics (@MavenAnalytics), Ken Jee (career, @KenJee_ds).

## 5. How to study
**The study loop for every topic (at your own speed):**
1. Concept: understand the idea from a video or the docs.
2. Do: type it yourself and run it. No copy-paste.
3. Build: that topic's mini project.
4. Practice: a few SQL problems + the topic's notes on 1 page.
5. Revise: go over it once before the next topic. If you're stuck, don't rush ahead.

**Why this order:** Excel gives you a feel for data, stats the right questions, SQL pulls the data, BI shows it, Python scales it. Use one dataset (like one e-commerce dataset) in every step: Excel pivot → SQL queries → Power BI dashboard → pandas EDA. One dataset, four tools, one strong portfolio.

**How to handle hard topics:**
- **Window functions:** First draw the result table by hand on paper, then write the query.
- **DAX `CALCULATE`:** On a small 10-row table, first work out each measure's result by hand in Excel, then match it with DAX.
- **p-value:** "If there really were no difference, what are the chances a difference this big would come from luck?" That's all.
- **Cohort retention:** Build the triangle table by hand in Excel with 5 users, then the SQL.

**What to skip (for now):** Deep machine learning, R and Python both at once, every BI tool, VBA macros (unless the job asks for them), big data (Spark). One BI tool, one database and Python basics are enough.

## 6. Practice bank
**SQL (daily):**
1. All of LeetCode SQL 50
2. DataLemur free questions
3. StrataScratch (company-wise questions)
4. Ankit Bansal / techTFQ's interview SQL playlists: solve it yourself first, then the video

**Must-do SQL patterns:** second highest salary, top N per group, running total, MoM growth with `LAG`, monthly retention / cohort, funnel conversion, consecutive active days, users who did A but not B (anti join), pivot with `CASE`.

**Excel tasks:**
1. Join two sheets with `XLOOKUP` (and handle missing matches)
2. A region × month report with a pivot + slicer
3. A target vs actual table with `SUMIFS`
4. 12 files into one table with Power Query

**Power BI / Tableau tasks:**
1. DAX measures for YoY growth and a running total
2. Build a date table for time intelligence
3. A drill-through page (region → city → store)
4. A dashboard in mobile layout

**Python tasks:**
1. Messy CSV → clean DataFrame (types, nulls, duplicates)
2. A monthly summary with `groupby` + `pivot_table`
3. `merge` two datasets into one insight
4. A weekly report script that produces an Excel file

**Where to get datasets:** [Kaggle datasets](https://www.kaggle.com/datasets), [Maven data playground](https://mavenanalytics.io/data-playground), [data.gov.in](https://data.gov.in/) (Indian government data, for unique projects).

## 7. Projects (GitHub portfolio)
Every project has: a README with the problem statement, a dataset link, a dashboard screenshot, 5 insights and "what I learned".

**Beginner: Sales performance dashboard**
- Stack: Excel (Power Query + pivots) or Power BI
- What: KPIs from retail / superstore data, monthly trend, region and product performance, top / bottom 10
- Proves: Excel, BI basics, KPI thinking

**Intermediate: E-commerce SQL + Power BI analysis**
- Stack: PostgreSQL, SQL (CTEs, window functions), Power BI (star schema, DAX)
- What: On orders data, a customer retention cohort, repeat purchase rate, funnel, category growth → a multi-page dashboard + an insight memo
- Proves: SQL, data modelling, DAX, business metrics

**Advanced: End-to-end analysis with Python + A/B test**
- Stack: Python (pandas, seaborn), SQL / BigQuery, Looker Studio or Tableau Public
- What: A product question ("did the new checkout work?"): clean the data → EDA → A/B test result → recommendation, all in one notebook + dashboard
- Proves: Python, statistics, experimentation, storytelling

**Bonus idea:** Use Indian data (IPL, data.gov.in, Zomato / Swiggy public datasets). Everyone builds "Titanic"; yours will stand out.

## 8. The list of tools
| Area | Must-have (fresher) | Good-to-have (2+ yrs) |
|---|---|---|
| Spreadsheet | Excel (pivots, XLOOKUP, Power Query) | Google Sheets, VBA basics |
| Query | SQL (PostgreSQL / MySQL) | BigQuery, Snowflake |
| BI | Power BI or Tableau (one) | Both, Looker |
| Programming | Python (pandas, matplotlib) | seaborn, plotly, R |
| Stats | Descriptive stats, basic hypothesis test | A/B testing, regression |
| Modelling | Star schema basics | dbt, semantic layer |
| Cloud | — | BigQuery / Snowflake basics |
| AI | ChatGPT / Copilot (with verification) | Power BI / Excel Copilot |
| Sharing | GitHub, Tableau Public | Notion / Confluence docs |

## 9. What companies actually ask for
An analysis of 2,585 Data Analyst postings (InterviewStack.io job board, May 2026, US 39% + India 10%):

| Skill | % of postings |
|---|---|
| SQL | 72% |
| Data visualization | 68% |
| Python | 53% |
| Power BI | 40% |
| Tableau | 40% |
| Statistics | 38% |
| Excel | 35% |
| Data quality | 24% |
| Automation | 23% |
| Looker | 15% |
| Data modelling | 15% |
| Snowflake | 12% |
| Machine learning | 11% |
| dbt | 9% |
| A/B testing | 7% |

In India (AmbitionBox job listings, Dec 2026) Python and SQL are at the top, and Excel / Advanced Excel still appears in many listings, especially for MIS and Associate Analyst roles.

**What this means for a fresher:** strong Excel + SQL, one BI tool (Power BI), Python basics, and 2–3 dashboards visible on GitHub / Tableau Public. **For experienced people:** stats + A/B testing, a cloud warehouse, dbt / Looker, and business ownership.

## 10. Interview preparation
**Round pattern (common):** online test (aptitude + SQL / Excel) → live SQL coding → case / guesstimate → project + dashboard walkthrough → HR.

**Concept questions (remember the short answers):**
1. *WHERE vs HAVING?* WHERE filters rows before grouping, HAVING after grouping.
2. *INNER vs LEFT JOIN?* Inner keeps only matching rows; left keeps every row of the left table (NULL where there's no match).
3. *RANK vs DENSE_RANK vs ROW_NUMBER?* On a tie RANK leaves a gap, DENSE_RANK doesn't, ROW_NUMBER gives every row a different number.
4. *When mean vs median?* With outliers (salary, order value), the median.
5. *Correlation vs causation?* Rising together ≠ one causing the other. Ice cream and AC sales both rise because of the heat.
6. *What does a p-value of 0.03 mean?* If there really were no difference, a difference this big would come from luck 3% of the time.
7. *Measure vs calculated column (Power BI)?* A measure is calculated on the fly according to the filters; a column is stored for every row.
8. *Why a star schema?* The fact in the middle, the dims around it: simple joins, fast and correct filtering.
9. *VLOOKUP vs XLOOKUP?* XLOOKUP can look left too, uses exact match by default, and has its own message for missing values.
10. *How do you handle missing values?* How many and why, then drop / fill with the median / flag as "unknown". Write down every choice.
11. *If you find an outlier?* First check whether it's an error or real; fix an error, analyse a real one separately.
12. *Dashboard vs report?* A dashboard is for live monitoring; a report answers one specific question.

**SQL coding (expect 2–4):** top N per group, MoM growth, retention, find duplicate rows, second highest, running total.

**Case / guesstimate:**
- "Zomato's orders dropped 15% last week. What will you check?" → is the data right? which city / segment / platform? an internal change (app update, price) or external (festival, competitor)? which step of the funnel?
- "A new feature launched; how will you measure success?" → goal metric, guardrail metric, A/B test, how many days.
- "How many pizzas are sold in Bengaluru every day?" → population → % who eat pizza → frequency. The logic matters, not the answer.
- "Your manager thinks your number is wrong." → check the source, share the query, match the filters / date range.

**Resources:** DataLemur + StrataScratch (SQL), StatQuest (stats), practising a 1-minute walkthrough of your own projects.

## 11. Career preparation
**Resume (1 page):**
- Top: a skills line in the JD's words (SQL, Excel, Power BI, DAX, Python, pandas, Tableau, Statistics).
- Projects > courses. Every bullet: *what you analysed + the tool + the result*. Example: "Built a Power BI dashboard on 50K e-commerce orders; found 3 categories driving 60% of revenue and a 22% drop in repeat buyers after month 2."
- Certifications only if they're real (PL-300 / Google Data Analytics).

**Portfolio:**
- 3 projects on GitHub (README + screenshots), dashboards on Tableau Public, or Power BI screenshots + a video walkthrough.
- A simple portfolio page / GitHub profile README: "Data Analyst: SQL · Power BI · Python".

**LinkedIn:**
- Headline: "Aspiring Data Analyst | SQL · Excel · Power BI · Python"
- A post for every project: dashboard screenshot + 3 insights. Recruiters message people after seeing their dashboards.

**How to apply:**
- Entry-level DA titles are only 8%, so search these titles too: *MIS Analyst, Associate Analyst, Junior Data Analyst, Business Analyst, Reporting Analyst, Data Analyst Intern, Operations Analyst*.
- Service + analytics companies (TCS, Accenture, Deloitte, EXL, Mu Sigma, Tiger Analytics, Fractal, NielsenIQ) hire freshers. Product companies (Swiggy, Flipkart, Meesho) through an internship or after 1–2 years.
- Official career pages + LinkedIn Jobs (last-24h filter) + referrals. For every application, match your resume's skills to the JD.
- Daily: 5 targeted applications > 50 random ones.

## 12. One-page checklist
- [ ] Excel: XLOOKUP, SUMIFS, pivot tables, charts
- [ ] Multiple files into one table with Power Query
- [ ] Stats: mean / median, distributions, what a p-value means
- [ ] You can name 10 business KPIs
- [ ] SQL: LeetCode SQL 50 done, comfortable with window functions
- [ ] You can write a cohort / retention query
- [ ] Power BI or Tableau: a multi-page dashboard with DAX / calculated fields
- [ ] You can build a star schema
- [ ] Python: a pandas EDA notebook
- [ ] A messy dataset cleaned, with a cleaning log
- [ ] You can read an A/B test result
- [ ] 3 portfolio projects with READMEs + dashboards online
- [ ] 100+ SQL problems, 12 concept answers ready
- [ ] Resume, GitHub, LinkedIn updated
- [ ] 5 targeted applications per day

Next roadmap: Data Scientist. Follow [@confuse__coder.dev](https://www.instagram.com/confuse__coder.dev/).
