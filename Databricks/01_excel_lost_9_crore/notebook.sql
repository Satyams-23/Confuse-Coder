-- Databricks notebook source
-- MAGIC %md
-- MAGIC # 01 · Excel lost ₹9 crore of orders
-- MAGIC ThaliRocket · 15,00,000 orders · every order is one ₹200 thali.
-- MAGIC
-- MAGIC Import: Workspace → your folder → ⋮ → **Import** → this file. Compute: **Serverless** (top right).
-- MAGIC
-- MAGIC `workspace` is the usual Free Edition catalog. If yours has another name, change it in every cell.

-- COMMAND ----------

-- MAGIC %md
-- MAGIC ## 1. A place for ThaliRocket's data
-- MAGIC Catalog → schema → table. A **volume** stores raw files (CSV, JSON) inside a schema.

-- COMMAND ----------

CREATE SCHEMA IF NOT EXISTS workspace.thalirocket;
CREATE VOLUME IF NOT EXISTS workspace.thalirocket.raw;

-- COMMAND ----------

-- MAGIC %md
-- MAGIC ## 2. Upload the file
-- MAGIC Catalog (left sidebar) → workspace → thalirocket → Volumes → **raw** → **Upload to this volume** → `orders_2026.csv`.
-- MAGIC
-- MAGIC Then check that it's there:

-- COMMAND ----------

LIST '/Volumes/workspace/thalirocket/raw/';

-- COMMAND ----------

-- MAGIC %md
-- MAGIC ## 3. Look at a few rows

-- COMMAND ----------

SELECT *
FROM read_files('/Volumes/workspace/thalirocket/raw/orders_2026.csv',
                format => 'csv', header => true)
LIMIT 5;

-- COMMAND ----------

-- MAGIC %md
-- MAGIC ## 4. The moment: every order, the real total
-- MAGIC Expected: **1,500,000** orders · **₹300,000,000** (₹30 crore).

-- COMMAND ----------

SELECT count(*)                    AS orders,
       sum(CAST(amount AS BIGINT)) AS revenue
FROM read_files('/Volumes/workspace/thalirocket/raw/orders_2026.csv',
                format => 'csv', header => true);

-- COMMAND ----------

-- MAGIC %md
-- MAGIC ## 5. What Excel saw vs. the real file
-- MAGIC Excel keeps the first 1,048,575 orders (row 1 is the header). Expected: **451,425** missing orders = **₹90,285,000**.

-- COMMAND ----------

WITH o AS (
  SELECT *, CAST(substr(order_id, 3) AS INT) AS n
  FROM read_files('/Volumes/workspace/thalirocket/raw/orders_2026.csv',
                  format => 'csv', header => true)
)
SELECT count(*)                                     AS real_orders,
       count_if(n <= 1048575)                       AS excel_orders,
       count_if(n >  1048575)                       AS missing_orders,
       sum(CAST(amount AS BIGINT)) FILTER (WHERE n > 1048575) AS missing_revenue,
       max(order_date) FILTER (WHERE n <= 1048575)  AS excel_last_day
FROM o;

-- COMMAND ----------

-- MAGIC %md
-- MAGIC ## 6. Save it as a table, so the team can use one trusted copy
-- MAGIC Full name = `catalog.schema.table`.

-- COMMAND ----------

CREATE OR REPLACE TABLE workspace.thalirocket.orders_2026 AS
SELECT order_id,
       CAST(order_date AS DATE)  AS order_date,
       city,
       CAST(amount AS BIGINT)    AS amount
FROM read_files('/Volumes/workspace/thalirocket/raw/orders_2026.csv',
                format => 'csv', header => true);

SELECT count(*) AS orders, sum(amount) AS revenue
FROM workspace.thalirocket.orders_2026;

-- COMMAND ----------

-- MAGIC %md
-- MAGIC ## Assignment (don't show the answer in the video)
-- MAGIC Which city has the most orders? How many of its orders would Excel have dropped?
-- MAGIC Hint: `GROUP BY city`, and the order number is in `order_id`.

-- COMMAND ----------

-- MAGIC %md
-- MAGIC ## Reset before a re-take
-- MAGIC This deletes the schema, the volume, the uploaded CSV and the table. It's text here on purpose, so **Run all** can never run it.
-- MAGIC To reset: copy the line below into a new cell, run it, delete that cell, then upload the CSV again.
-- MAGIC
-- MAGIC ```sql
-- MAGIC DROP SCHEMA IF EXISTS workspace.thalirocket CASCADE;
-- MAGIC ```
