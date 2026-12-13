# 01 · Excel Lost ₹9 Crore of Orders

Video 1 of **Break the Pipeline: Databricks Data Engineering in Hinglish**.

ThaliRocket (a made-up food delivery company) has 15,00,000 orders of ₹200 each, so the real total is ₹30 crore. Excel opens the file, shows one warning and loads only 10,48,575 rows. We load the same file in Databricks and get every order back.

![Playlist map, video 1](map.png)

## What you need

- A free **Databricks Free Edition** account (sign up on databricks.com, no card needed)
- Python 3 to make the data file

## Files

| File | What it is |
|---|---|
| `make_orders.py` | Makes `orders_2026.csv`: 15,00,000 rows, about 50 MB. Same file every time (fixed seed) |
| `notebook.sql` | The Databricks notebook from the video. Import it and run it top to bottom |
| `map.png` | The one-page playlist map, with video 1's parts lit up |

## Steps

1. **Make the data**

   ```
   python make_orders.py
   ```

2. **Excel test (optional).** Double-click `orders_2026.csv`. Excel warns that the file did not load completely. Press `Ctrl + ↓`: the last row is 1,048,576. Close **without saving**.
3. **Import the notebook.** In Databricks: Workspace → your folder → ⋮ → **Import** → `notebook.sql`. Pick **Serverless** compute at the top right.
4. Run cell 1. It creates the schema `workspace.thalirocket` and the volume `raw`.
5. **Upload the CSV:** Catalog → workspace → thalirocket → Volumes → raw → **Upload to this volume**.
6. Run the rest, one cell at a time.

## Expected output

| | Orders | Revenue |
|---|---|---|
| Real file | 15,00,000 | ₹30,00,00,000 |
| What Excel loads | 10,48,575 | ₹20,97,15,000 |
| **Missing** | **4,51,425** | **₹9,02,85,000** |

Excel's last loaded day is **2026-10-09**, so it never sees October to December.

If your catalog is not called `workspace`, change the name in every cell.

## Assignment

Which city has the most orders? How many of its orders would Excel have dropped?

Hint: `GROUP BY city`, and the order number is inside `order_id`. There's a surprise. The answer comes in video 2.

(`python make_orders.py --check` prints the answer too, so try the query first.)

---

ThaliRocket is a made-up company. Unofficial, not affiliated with Databricks.
