# Data Analyst Roadmap 2026
*@confuse__coder.dev · CAREER ROADMAP 02 · Reel: Data Analyst matlab sirf Excel? Nahi.*

---

## 1. Data Analyst actually karta kya hai
Data Analyst company ke sawaalon ka jawab data se deta hai: "sales kyun gire?", "kaunsa city sabse zyada profit deta hai?", "naya feature chala ya nahi?". Phir jawab ko ek dashboard ya chhoti report mein aise dikhata hai ki manager 30 second mein decision le sake.

Ek normal din:
- Subah: kal ke numbers dashboard pe check karna (Power BI / Tableau / Looker)
- Manager ka sawaal aaya: SQL se data nikalna, Excel ya Python mein saaf karna
- Gande data se ladna: duplicates, missing values, galat dates, alag-alag naam same city ke
- Dashboard update ya naya banana, aur 3 line ka insight likhna: kya hua, kyun, ab kya karein
- Kabhi kabhi: A/B test ka result padhna, "ye farak asli hai ya luck?"

| Role | Main kaam | Output |
|---|---|---|
| Data Analyst | Data se sawaal ka jawab | Dashboards, reports, insights |
| Data Engineer | Data laana, saaf karna, pipeline | Reliable tables + pipelines |
| Data Scientist | Data se prediction / model | Models, experiments |

Simple line: **Data Engineer data ka road banata hai, Data Analyst us road pe chal ke business ko batata hai ki aage kya hai.**

## 2. Pay aur demand
Sab numbers 1 Dec 2026 ko check kiye.

**India** (source: AmbitionBox, "Data Analyst salaries in India", 1.5 lakh salaries, updated 28 Nov 2026):

| Experience | Range (per year) |
|---|---|
| Fresher (0–1 yr) | ₹3.5 – 5.1 LPA (sirf 30 salaries, chhota sample*) |
| 1–3 years | ₹5.2 – 5.7 LPA |
| 3–6 years | ₹7.2 – 7.9 LPA |
| 6–9 years | ₹7.7 – 11.3 LPA |

\*Fresher band bahut kam logon ka data hai, isko rough idea samjho.

Company type se bada farak: IT services ₹5.8–6.4 LPA, internet / product ₹8.1–8.9 LPA, financial services ₹9.4–10.4 LPA (same source). Average salary 2 saal mein 14% badhi.

**US** base pay:
- 479 US postings ka median base: **$87,200** (InterviewStack.io, May 2026). Indeed ka US average bhi ~$87K.
- Real posting: Amazon *Business Intelligence Engineer I* (Seattle / Bellevue): **$82,300 – $144,000**. Amazon mein SQL-heavy analyst ka title yahi hai.
- Kaunsi skill pay badhati hai (US median base): A/B testing aur dbt ~$115K, Looker ~$110K, Snowflake ~$104K. Sirf Excel ~$82K.

**Demand:** 2,585 Data Analyst postings (InterviewStack.io job board, May 2026, US 39%, India 10%) mein sirf **8% entry-level** title wale. Matlab freshers aksar *MIS Analyst, Associate Analyst, Junior Data Analyst, Business Analyst* jaise titles se andar aate hain. Isliye SQL aur portfolio dashboards strong hone chahiye.

## 3. Roadmap ek nazar mein
8 steps, isi order mein. Apni speed se chalo: koi deadline nahi, ek step pakka hone ke baad hi agla.

| Step | Topics |
|---|---|
| 1. Excel & spreadsheets | Formulas, XLOOKUP, pivot tables, charts, Power Query basics |
| 2. Statistics & business basics | Mean / median, distribution, correlation, sampling, KPIs, business metrics |
| 3. SQL | Joins, GROUP BY, CTEs, window functions, PostgreSQL |
| 4. Data visualization & BI | Power BI (DAX, data model) ya Tableau, dashboard design |
| 5. Python for analysis | pandas, NumPy, matplotlib / seaborn, Jupyter |
| 6. Data cleaning & modelling | Messy data, Power Query, star schema, data quality checks |
| 7. Storytelling & business sense | Insight likhna, presentation, stakeholder sawaal, A/B testing |
| 8. Modern data stack (bonus) | BigQuery / Snowflake, Looker, dbt basics, AI tools for analysis |

Saath-saath: har step ke baad uska mini project, aur **3 portfolio projects** (section 7). Interview prep (section 10) tab shuru karo jab steps 1–5 ho jaayein.

Rule: **Excel se shuru karo, Excel pe ruko mat.** JD data mein SQL 72% postings mein hai, Python 53% mein, aur Excel sirf 35% mein. Excel entry ticket hai, SQL asli kaam hai.

## 4. Step by step
Har step ke andar topics. Har topic mein same fields: kya seekhna, kyun, kitna deep, kahan se (video, docs, repo), practice, mini project aur outcome.

### Step 1 · Excel & spreadsheets

#### Excel for analysis
- **Kya seekhna:** Cell references (`$A$1`), `IF`, `SUMIFS`, `COUNTIFS`, `AVERAGEIFS`, **`XLOOKUP`** (aur `VLOOKUP` padhne ke liye), text/date functions, **pivot tables**, conditional formatting, charts, data validation, `FILTER` / `UNIQUE` / `SORT`.
- **Kyun:** India mein MIS Analyst aur Associate Analyst jaise pehle jobs Excel-heavy hote hain. Aur har manager last mein Excel hi kholta hai.
- **Kitna deep:** 10,000 rows ka sales data lo aur bina Google kiye pivot se "region-wise monthly revenue" aur top 5 products nikal pao.
- **Video:** Chandoo (@chandoo_), Alex The Analyst Excel playlist (@AlexTheAnalyst)
- **Docs:** [Exceljet](https://exceljet.net/) (har formula ka simple example), [Microsoft Excel help](https://support.microsoft.com/en-us/excel), [Chandoo.org](https://chandoo.org/)
- **Practice:** [Maven Analytics data playground](https://mavenanalytics.io/data-playground) se ek retail dataset lo aur 15 sawaal pivot se solve karo.
- **Mini project:** Ek sales tracker: raw data sheet → pivot → 4 charts → ek "summary" sheet jahan slicer se month change ho.
- **Outcome:** Excel se dar khatam, MIS jaisa koi bhi report bana sako.

#### Power Query (Excel ke andar)
- **Kya seekhna:** Data import (CSV, folder), columns split/merge, type fix, remove duplicates, append aur merge queries, refresh.
- **Kyun:** Roz ka copy-paste wala kaam ek refresh button mein. Yahi skill Power BI mein seedha kaam aati hai.
- **Kitna deep:** 12 monthly CSV files ek folder se ek clean table mein, ek click refresh.
- **Docs:** [Microsoft Learn: Power BI training](https://learn.microsoft.com/en-us/training/powerplatform/power-bi) (Power Query modules Excel mein bhi same hain)
- **Practice:** Ek gandi file (mixed date formats, extra spaces) Power Query se saaf karo.
- **Outcome:** Data cleaning ka pehla tool haath mein.

### Step 2 · Statistics & business basics

#### Statistics for analysts
- **Kya seekhna:** Mean, median, mode (aur median kab better hai), variance / standard deviation, percentiles, distribution, outliers, correlation vs causation, sampling, confidence interval ka idea, hypothesis test aur p-value ka simple matlab.
- **Kyun:** 38% JDs statistics maangte hain. "Average order value badh gayi" sach hai ya ek bade order ki wajah se, ye stats se hi pata chalta hai.
- **Kitna deep:** Kisi bhi number ke saath ye bata pao ki ye kitna reliable hai. Formulas ratne ki zaroorat nahi, matlab samajhna hai.
- **Video:** StatQuest with Josh Starmer (@statquest)
- **Free course / book:** [Khan Academy: Statistics & probability](https://www.khanacademy.org/math/statistics-probability), [OpenIntro Statistics](https://www.openintro.org/book/os/) (free PDF)
- **Practice:** Ek salary dataset mein mean aur median nikalo, phir top 1% hata ke dobara. Kaunsa zyada badla aur kyun?
- **Mini project:** "Kya weekend pe orders zyada aate hain?": data se check karo aur ek paragraph mein jawab likho, kitna confident ho ye bhi.
- **Outcome:** Numbers pe sawaal karna aa jaaye, sirf dikhana nahi.

#### Business metrics aur KPIs
- **Kya seekhna:** Revenue, profit margin, AOV (average order value), conversion rate, retention / churn, CAC, LTV, DAU/MAU, funnel, cohort ka idea, YoY / MoM growth.
- **Kyun:** Analyst ka kaam business ki bhasha mein bolna hai. Interview mein "Swiggy ke orders 10% gire, kya check karoge?" jaise sawaal aate hain.
- **Kitna deep:** Kisi bhi app (Zomato, Netflix, bank) ke 5 main KPIs bata pao aur unhe SQL se kaise nikaloge.
- **Practice:** 3 apps chuno aur har ek ka funnel (visit → signup → first order → repeat) kagaz pe banao.
- **Outcome:** Dashboard pe kya dikhana hai, ye tum decide kar sako.

### Step 3 · SQL

#### SQL (sabse important)
- **Kya seekhna:**
  1. Basics: `SELECT WHERE GROUP BY HAVING ORDER BY`, joins (inner, left, self), `CASE`, `DISTINCT`
  2. Intermediate: subqueries, CTE (`WITH`), `UNION`, date functions, NULL handling (`COALESCE`)
  3. Advanced: **window functions** (`ROW_NUMBER RANK LAG LEAD SUM() OVER`), running totals, MoM growth, top N per group
  4. Analysis patterns: cohort / retention table, funnel conversion, pivot with `CASE`
  5. Thoda performance: indexes kya hote hain, `SELECT *` kyun avoid karo
- **Kyun:** 72% Data Analyst JDs mein SQL hai, sabse upar. Har analyst interview mein ek SQL round hota hai.
- **Kitna deep:** Window function aur cohort query 10–15 minute mein likh pao. Business sawaal sunke seedha query soch pao.
- **Video:** Alex The Analyst (SQL series, @AlexTheAnalyst), Luke Barousse (SQL for data analytics, @LukeBarousse), techTFQ (@techTFQ), Ankit Bansal (interview SQL, @ankitbansal6)
- **Docs / free course:** [Kaggle Learn: Intro to SQL](https://www.kaggle.com/learn/intro-to-sql), [PostgreSQL docs](https://www.postgresql.org/docs/current/)
- **Practice:** [SQLBolt](https://sqlbolt.com/) (start), [LeetCode SQL 50](https://leetcode.com/studyplan/top-sql-50/), [DataLemur](https://datalemur.com/), [StrataScratch](https://www.stratascratch.com/)
- **Repo:** [lukebarousse/SQL_Project_Data_Job_Analysis](https://github.com/lukebarousse/SQL_Project_Data_Job_Analysis) (real job postings data pe SQL project, README dekho kaise likha hai)
- **Mini project:** Local Postgres mein ek e-commerce dataset load karo aur 20 business sawaalon ki queries likho: monthly revenue, repeat customers, har category ka top product, monthly retention.
- **Outcome:** Koi bhi business sawaal SQL mein. Interview SQL round clear.

### Step 4 · Data visualization & BI

#### Power BI (ya Tableau)
- **Kya seekhna:** Data import + Power Query, **data model** (relationships, star schema), **DAX** basics (`SUM`, `CALCULATE`, `FILTER`, time intelligence jaise `TOTALYTD`, `SAMEPERIODLASTYEAR`), measures vs calculated columns, visuals, slicers, drill-through, publish & share.
- **Kyun:** Visualization 68% aur BI tool ~74% JDs mein. Power BI aur Tableau dono 40% pe barabar hain, companies "koi ek" maangti hain. India mein Power BI zyada common hai, isliye pehle wahi.
- **Kitna deep:** Ek multi-page dashboard bana pao jisme YoY growth ka DAX measure ho aur filter sahi kaam karein.
- **Video:** Guy in a Cube (Power BI, @GuyinaCube), codebasics (Power BI, @codebasics), Alex The Analyst (Tableau / Power BI, @AlexTheAnalyst)
- **Docs / free:** [Microsoft Learn: Power BI training](https://learn.microsoft.com/en-us/training/powerplatform/power-bi), [Power BI docs](https://learn.microsoft.com/en-us/power-bi/), [Tableau Public](https://public.tableau.com/) (free, apne dashboards online daalo), [Tableau help](https://help.tableau.com/current/pro/desktop/en-us/default.htm)
- **Certification (optional, paid):** [Microsoft Power BI Data Analyst (PL-300)](https://learn.microsoft.com/en-us/credentials/certifications/data-analyst-associate/)
- **Practice:** Ek hi dataset ka 3 tarah ka dashboard: executive (4 KPIs), sales manager (region / product), operations (daily trend).
- **Mini project:** Sales dashboard: KPI cards, monthly trend, region map, top products, slicers. Publish karo (Tableau Public ya Power BI ka screenshot + .pbix GitHub pe).
- **Outcome:** Portfolio mein dikhane layak dashboard.

#### Dashboard design
- **Kya seekhna:** Sahi chart chunna (trend = line, comparison = bar, part of whole = kam hi pie), clutter hatana, ek color highlight ke liye, top-left pe sabse important number, titles jo insight bolein ("North region 12% gira" na ki "Sales by region").
- **Kyun:** Accha data, kharab dashboard = koi use nahi karega.
- **Book / blog:** [Storytelling with Data](https://www.storytellingwithdata.com/) (Cole Nussbaumer Knaflic)
- **Practice:** Kisi ka bhi kharab dashboard (Tableau Public pe milenge) lo aur usko dobara design karo.
- **Outcome:** Dashboard jo 30 second mein samajh aaye.

### Step 5 · Python for analysis

#### Python + pandas
- **Kya seekhna:** Python basics (variables, list, dict, loops, functions), **Jupyter notebook**, **pandas** (read CSV/Excel, filter, `groupby`, `merge`, `pivot_table`, missing values, dates), NumPy basics, charts with matplotlib / seaborn.
- **Kyun:** 53% JDs mein Python hai, Excel (35%) se zyada. Bade data (lakhs of rows), automation aur repeat hone wali reports ke liye.
- **Kitna deep:** Ek gandi CSV ko pandas se saaf karke 5 charts aur ek summary table bana pao. Web dev ya DSA-heavy Python nahi chahiye.
- **Video:** Alex The Analyst (pandas series, @AlexTheAnalyst), Corey Schafer (pandas, @coreyms), codebasics (@codebasics)
- **Docs / free course:** [Python tutorial](https://docs.python.org/3/tutorial/), [Kaggle Learn: Pandas](https://www.kaggle.com/learn/pandas), [Kaggle Learn: Data Visualization](https://www.kaggle.com/learn/data-visualization), [pandas docs](https://pandas.pydata.org/docs/)
- **Repo:** [codebasics/py](https://github.com/codebasics/py) (7k+ stars, Python + pandas tutorials ka code)
- **Practice:** Kaggle ka koi bhi dataset lo, ek notebook mein: load → clean → 5 sawaal → 5 charts.
- **Mini project:** EDA (exploratory data analysis) notebook: IPL / Zomato / Netflix dataset, 10 insights, har insight ke saath chart aur ek line.
- **Outcome:** Excel ki limit ke baad bhi kaam kar sako, aur report automate kar sako.

### Step 6 · Data cleaning & modelling

#### Data cleaning
- **Kya seekhna:** Missing values (hatao, bharo, ya flag karo), duplicates, inconsistent text ("Bangalore" vs "Bengaluru"), date formats, outliers, data types, ek "cleaning log" rakhna ki kya badla.
- **Kyun:** Analyst ka aadha time data saaf karne mein jaata hai. Data quality 24% JDs mein alag se likhi hoti hai.
- **Kitna deep:** Kisi bhi gandi file ko SQL, Excel ya pandas, teeno mein se kisi se saaf kar pao aur bata pao kya assumptions liye.
- **Video:** Alex The Analyst, *Data cleaning in SQL* aur *in pandas* (@AlexTheAnalyst)
- **Repo:** [AlexTheAnalyst/PortfolioProjects](https://github.com/AlexTheAnalyst/PortfolioProjects) (data cleaning + exploration SQL projects, 1.6k stars)
- **Practice:** Nashville housing jaisa koi messy dataset lo aur SQL se clean karo.
- **Outcome:** "Data galat hai" bolne ki jagah usko theek kar sako.

#### Data modelling basics
- **Kya seekhna:** Fact vs dimension table, **star schema**, primary / foreign key, one-to-many relationship, grain ("ek row kya hai?"), date table.
- **Kyun:** Power BI ka data model galat ho to har number galat aata hai. 15% JDs seedha data modelling maangte hain.
- **Kitna deep:** Sales data ka star schema bana pao: fact = orders, dims = customer, product, date, store.
- **Docs:** [Power BI docs](https://learn.microsoft.com/en-us/power-bi/) (star schema guidance page)
- **Practice:** Ek flat Excel sheet ko 1 fact + 3 dimension tables mein todo aur Power BI mein relationships banao.
- **Outcome:** Dashboards jo bade data pe bhi sahi aur fast chalein.

### Step 7 · Storytelling & business sense

#### Insight aur storytelling
- **Kya seekhna:** Kya hua → kyun hua → ab kya karein (3 line rule), executive summary, slide pe ek message, "so what?" test, numbers ko context dena (pichhle mahine se, target se).
- **Kyun:** Analyst ki value chart mein nahi, decision mein hai. Interview mein project explain karna yahi skill hai.
- **Kitna deep:** Apne har project ka 1-minute explanation bina slides ke de pao.
- **Book / blog:** [Storytelling with Data](https://www.storytellingwithdata.com/)
- **Practice:** Har mini project ke end mein 5 line ka "insight memo" likho jaise manager ko bhej rahe ho.
- **Outcome:** Data ko decision mein badal sako.

#### A/B testing basics
- **Kya seekhna:** Control vs variant, metric chunna, sample size ka idea, statistical significance, common galtiyan (jaldi test rokna, bahut saare metrics).
- **Kyun:** Product companies (Swiggy, Flipkart, Meesho) mein analysts experiments padhte hain. US data mein A/B testing wali postings ka median base ~$115K, sabse upar.
- **Kitna deep:** Ek test result dekh ke bata pao: winner hai, loser hai, ya abhi pata nahi.
- **Video:** StatQuest (hypothesis testing, @statquest)
- **Practice:** Kaggle pe "A/B test" dataset dhoondo aur Python mein conversion compare karo.
- **Outcome:** Product analyst interviews ke liye taiyaar.

### Step 8 · Modern data stack (bonus)

#### Cloud warehouse, Looker aur dbt
- **Kya seekhna:** BigQuery (free sandbox) ya Snowflake (free trial) pe SQL chalana, [Looker Studio](https://lookerstudio.google.com/) se free dashboard, dbt ka idea (SQL models + tests).
- **Kyun:** Bade companies mein data Excel mein nahi, warehouse mein hota hai. Looker 15%, Snowflake 12%, dbt 9% JDs, aur inke saath pay zyada (US median $104K–115K).
- **Kitna deep:** Ek public dataset BigQuery mein query karke Looker Studio dashboard bana pao.
- **Practice:** BigQuery public datasets mein se ek pe 10 queries.
- **Outcome:** Resume pe "cloud warehouse" defend kar sako.

#### AI tools for analysis
- **Kya seekhna:** ChatGPT / Claude / Copilot se SQL ya formula draft karwana aur **khud verify karna**, Excel Copilot / Power BI Copilot ka idea, AI ka output kab galat hota hai.
- **Kyun:** AI query likh deta hai, par galat join ya galat number pakadna analyst ka kaam hai. 20% JDs ML & AI wali skills maangte hain.
- **Kitna deep:** AI ka diya SQL padh ke bata pao ki galat kahan hai.
- **Practice:** AI se 5 SQL queries likhwao, har ek ko khud test karo, galti note karo.
- **Outcome:** AI tumhari speed badhaye, tumhari jagah na le.

### Poora course ek jagah
- [**Google Data Analytics Professional Certificate**](https://www.coursera.org/professional-certificates/google-data-analytics) (Coursera): beginner friendly, spreadsheets + SQL + Tableau + R. Paid, par financial aid milta hai.
- [**Microsoft Learn: Power BI**](https://learn.microsoft.com/en-us/training/powerplatform/power-bi): free, PL-300 ka poora syllabus.
- [**Kaggle Learn**](https://www.kaggle.com/learn/intro-to-sql): free chhote courses (SQL, pandas, data viz) with browser mein practice.
- [Data-Analyst-Roadmap](https://github.com/mrankitgupta/Data-Analyst-Roadmap) (1k+ stars): free resources ki list, jab kisi topic ka alternative chahiye.
- YouTube: Alex The Analyst (bootcamp + portfolio projects), Luke Barousse (SQL / Python for analysts), Maven Analytics (@MavenAnalytics), Ken Jee (career, @KenJee_ds).

## 5. Kaise padhna hai
**Har topic ka study loop (apni speed se):**
1. Concept: video ya docs se idea samjho.
2. Karo: khud type karke chalao. Copy-paste nahi.
3. Build: us topic ka mini project.
4. Practice: kuch SQL problems + topic ki notes 1 page mein.
5. Revise: agle topic se pehle ek baar dohrao. Atke ho to aage mat bhaago.

**Order kyun ye hai:** Excel se data ka feel aata hai, stats se sahi sawaal, SQL se data nikalna, BI se dikhana, Python se scale. Ek hi dataset (jaise ek e-commerce data) har step mein use karo: Excel pivot → SQL queries → Power BI dashboard → pandas EDA. Ek dataset, chaar tools, ek strong portfolio.

**Mushkil topics kaise:**
- **Window functions:** Pehle result table haath se kagaz pe banao, phir query.
- **DAX `CALCULATE`:** Ek chhoti 10-row table pe har measure ka result pehle Excel mein haath se nikalo, phir DAX se match karo.
- **p-value:** "Agar sach mein koi farak nahi hota, to itna farak luck se aane ke kitne chances?" Bas itna.
- **Cohort retention:** Excel mein 5 users ke saath haath se triangle table banao, phir SQL.

**Kya skip karo (abhi):** Machine learning deep, R aur Python dono ek saath, har BI tool, VBA macros (jab tak job na maange), Big data (Spark). Ek BI tool, ek database, Python basics kaafi hai.

## 6. Practice bank
**SQL (rozana):**
1. LeetCode SQL 50 poora
2. DataLemur free questions
3. StrataScratch (company-wise questions)
4. Ankit Bansal / techTFQ ki interview SQL playlist: pehle khud solve karo, phir video

**Must-do SQL patterns:** second highest salary, top N per group, running total, MoM growth with `LAG`, monthly retention / cohort, funnel conversion, consecutive days active, users jo A kiya par B nahi (anti join), pivot with `CASE`.

**Excel tasks:**
1. `XLOOKUP` se do sheets jodo (aur missing match handle karo)
2. Pivot + slicer se region × month report
3. `SUMIFS` se target vs actual table
4. Power Query se 12 files ek table mein

**Power BI / Tableau tasks:**
1. YoY growth aur running total ka DAX measure
2. Date table bana ke time intelligence
3. Drill-through page (region → city → store)
4. Ek dashboard ko mobile layout mein

**Python tasks:**
1. Messy CSV → clean DataFrame (types, nulls, duplicates)
2. `groupby` + `pivot_table` se monthly summary
3. Do datasets `merge` karke ek insight
4. Weekly report script jo Excel file bana de

**Datasets kahan se:** [Kaggle datasets](https://www.kaggle.com/datasets), [Maven data playground](https://mavenanalytics.io/data-playground), [data.gov.in](https://data.gov.in/) (Indian govt data, unique projects ke liye).

## 7. Projects (GitHub portfolio)
Har project mein: README with problem statement, dataset link, dashboard screenshot, 5 insights aur "maine kya seekha".

**Beginner: Sales performance dashboard**
- Stack: Excel (Power Query + pivots) ya Power BI
- Kya: Retail / superstore data se KPIs, monthly trend, region aur product performance, top / bottom 10
- Proves: Excel, BI basics, KPI thinking

**Intermediate: E-commerce SQL + Power BI analysis**
- Stack: PostgreSQL, SQL (CTEs, window functions), Power BI (star schema, DAX)
- Kya: Orders data pe customer retention cohort, repeat purchase rate, funnel, category growth → multi-page dashboard + insight memo
- Proves: SQL, data modelling, DAX, business metrics

**Advanced: End-to-end analysis with Python + A/B test**
- Stack: Python (pandas, seaborn), SQL / BigQuery, Looker Studio ya Tableau Public
- Kya: Ek product sawaal ("naya checkout chala ya nahi?"): data clean → EDA → A/B test result → recommendation, sab ek notebook + dashboard mein
- Proves: Python, statistics, experimentation, storytelling

**Bonus idea:** Indian data use karo (IPL, data.gov.in, Zomato / Swiggy public datasets). Sab "Titanic" banate hain, tumhara alag dikhega.

## 8. Tools ki list
| Area | Must-have (fresher) | Good-to-have (2+ yrs) |
|---|---|---|
| Spreadsheet | Excel (pivots, XLOOKUP, Power Query) | Google Sheets, VBA basics |
| Query | SQL (PostgreSQL / MySQL) | BigQuery, Snowflake |
| BI | Power BI ya Tableau (ek) | Dono, Looker |
| Programming | Python (pandas, matplotlib) | seaborn, plotly, R |
| Stats | Descriptive stats, basic hypothesis test | A/B testing, regression |
| Modelling | Star schema basics | dbt, semantic layer |
| Cloud | — | BigQuery / Snowflake basics |
| AI | ChatGPT / Copilot (verify karke) | Power BI / Excel Copilot |
| Sharing | GitHub, Tableau Public | Notion / Confluence docs |

## 9. Companies actually kya maangti hain
2,585 Data Analyst postings ka analysis (InterviewStack.io job board, May 2026, US 39% + India 10%):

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

India mein (AmbitionBox job listings, Dec 2026) Python aur SQL sabse upar, aur Excel / Advanced Excel abhi bhi bahut listings mein hai, khaaskar MIS aur Associate Analyst roles mein.

**Fresher ke liye matlab:** Excel + SQL strong, ek BI tool (Power BI), Python basics, aur 2–3 dashboards jo GitHub / Tableau Public pe dikhte hon. **Experienced ke liye:** stats + A/B testing, cloud warehouse, dbt / Looker, aur business ownership.

## 10. Interview preparation
**Round pattern (common):** online test (aptitude + SQL / Excel) → SQL live coding → case / guesstimate → project + dashboard walkthrough → HR.

**Concept questions (short answers yaad rakho):**
1. *WHERE vs HAVING?* WHERE group se pehle rows filter karta hai, HAVING group ke baad.
2. *INNER vs LEFT JOIN?* Inner sirf match wali rows, left mein left table ki saari rows (match na ho to NULL).
3. *RANK vs DENSE_RANK vs ROW_NUMBER?* Tie pe RANK gap chhodta hai, DENSE_RANK nahi, ROW_NUMBER har row ko alag number.
4. *Mean vs median kab?* Outliers ho (salary, order value) to median.
5. *Correlation vs causation?* Saath badhna ≠ ek doosre ki wajah. Ice cream aur AC sales dono garmi se badhti hain.
6. *p-value 0.03 ka matlab?* Agar sach mein farak nahi hota, to itna farak luck se 3% chance pe aata.
7. *Measure vs calculated column (Power BI)?* Measure filter ke hisaab se on-the-fly calculate, column har row pe store.
8. *Star schema kyun?* Fact beech mein, dims bahar: simple joins, fast aur sahi filtering.
9. *VLOOKUP vs XLOOKUP?* XLOOKUP left bhi dekh sakta hai, default exact match, missing ke liye apna message.
10. *Missing values kaise handle?* Kitne hain aur kyun, phir hatao / median se bharo / "unknown" flag. Har choice likho.
11. *Outlier mile to?* Pehle check karo galti hai ya asli; galti ho to theek karo, asli ho to alag analyse karo.
12. *Dashboard aur report mein farak?* Dashboard live monitoring, report ek specific sawaal ka jawab.

**SQL coding (expect 2–4):** top N per group, MoM growth, retention, duplicate rows dhoondo, second highest, running total.

**Case / guesstimate:**
- "Zomato ke orders pichhle hafte 15% gire. Kya check karoge?" → data sahi hai? kaunsa city / segment / platform? internal change (app update, price) ya external (festival, competitor)? funnel ka kaunsa step?
- "Ek naya feature launch hua, success kaise naapoge?" → goal metric, guardrail metric, A/B test, kitne din.
- "Bengaluru mein roz kitne pizza bikte hain?" → population → % jo pizza khaate → frequency. Logic matter karta hai, answer nahi.
- "Manager ko tumhara number galat lag raha hai." → source check, query share karo, filters / date range match karo.

**Resources:** DataLemur + StrataScratch (SQL), StatQuest (stats), apne projects ka 1-minute walkthrough practice.

## 11. Career preparation
**Resume (1 page):**
- Top: Skills line JD ke words mein (SQL, Excel, Power BI, DAX, Python, pandas, Tableau, Statistics).
- Projects > courses. Har bullet: *kya analyse kiya + tool + result*. Example: "Built a Power BI dashboard on 50K e-commerce orders; found 3 categories driving 60% of revenue and a 22% drop in repeat buyers after month 2."
- Certification sirf agar real ho (PL-300 / Google Data Analytics).

**Portfolio:**
- 3 projects GitHub pe (README + screenshots), dashboards Tableau Public pe ya Power BI ke screenshots + video walkthrough.
- Ek simple portfolio page / GitHub profile README: "Data Analyst: SQL · Power BI · Python".

**LinkedIn:**
- Headline: "Aspiring Data Analyst | SQL · Excel · Power BI · Python"
- Har project ka post: dashboard screenshot + 3 insights. Recruiters dashboards dekh ke message karte hain.

**Apply kaise:**
- Entry-level DA titles sirf 8% hain, isliye ye titles bhi search karo: *MIS Analyst, Associate Analyst, Junior Data Analyst, Business Analyst, Reporting Analyst, Data Analyst Intern, Operations Analyst*.
- Service + analytics companies (TCS, Accenture, Deloitte, EXL, Mu Sigma, Tiger Analytics, Fractal, NielsenIQ) freshers lete hain. Product companies (Swiggy, Flipkart, Meesho) mein internship ya 1–2 saal baad.
- Official career pages + LinkedIn Jobs (last 24h filter) + referrals. Har application pe resume ke skills JD se match karo.
- Daily: 5 targeted applications > 50 random.

## 12. One-page checklist
- [ ] Excel: XLOOKUP, SUMIFS, pivot tables, charts
- [ ] Power Query se multiple files ek table mein
- [ ] Stats: mean / median, distribution, p-value ka matlab
- [ ] 10 business KPIs bata sakte ho
- [ ] SQL: LeetCode SQL 50 done, window functions comfortable
- [ ] Cohort / retention query likh sakte ho
- [ ] Power BI ya Tableau: multi-page dashboard with DAX / calculated fields
- [ ] Star schema bana sakte ho
- [ ] Python: pandas EDA notebook
- [ ] Ek messy dataset clean karke cleaning log
- [ ] A/B test result padh sakte ho
- [ ] 3 portfolio projects with READMEs + dashboards online
- [ ] 100+ SQL problems, 12 concept answers ready
- [ ] Resume, GitHub, LinkedIn updated
- [ ] 5 targeted applications per day

Agla roadmap: Data Scientist. Follow karo [@confuse__coder.dev](https://www.instagram.com/confuse__coder.dev/).
