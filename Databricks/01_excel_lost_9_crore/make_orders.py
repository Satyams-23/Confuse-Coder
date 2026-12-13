"""Make orders_2026.csv for video 01: 15,00,000 ThaliRocket orders, every one a Rs 200 thali.

Same seed = same file every time, so it never needs to go into git.
Rows are in date order, so Excel (which stops at row 1,048,576) drops the LAST
4,51,425 orders: roughly October to December.

Run:  python make_orders.py          (writes orders_2026.csv next to this file)
      python make_orders.py --check  (also prints the totals)
"""
import csv
import datetime as dt
import random
import sys
from collections import Counter
from pathlib import Path

TOTAL = 1_500_000
PRICE = 200
EXCEL_ROWS = 1_048_576 - 1          # one sheet row goes to the header
SEED = 2026
OUT = Path(__file__).with_name("orders_2026.csv")

START = dt.date(2026, 1, 1)
DAYS = 365

# share of orders per city in January and in December (the move speeds up late in the year)
CITY_JAN = {"Bengaluru": 26, "Delhi": 18, "Mumbai": 17, "Hyderabad": 14,
            "Gurugram": 10, "Jaipur": 7, "Lucknow": 5, "Pune": 3}
CITY_DEC = {"Bengaluru": 14, "Delhi": 7, "Mumbai": 7, "Hyderabad": 5,
            "Gurugram": 3, "Jaipur": 2, "Lucknow": 2, "Pune": 60}
CITIES = list(CITY_JAN)


def orders_per_day():
    """Business grows through the year; counts add up to exactly TOTAL."""
    raw = [1 + 1.4 * d / (DAYS - 1) for d in range(DAYS)]
    scale = TOTAL / sum(raw)
    counts = [int(r * scale) for r in raw]
    for d in range(TOTAL - sum(counts)):           # hand out the rounding leftovers
        counts[-1 - d % DAYS] += 1
    return counts


def main():
    rng = random.Random(SEED)
    counts = orders_per_day()
    full, excel = Counter(), Counter()
    n = 0
    with OUT.open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["order_id", "order_date", "city", "amount"])
        for d, k in enumerate(counts):
            t = (d / (DAYS - 1)) ** 2
            weights = [CITY_JAN[c] * (1 - t) + CITY_DEC[c] * t for c in CITIES]
            day = (START + dt.timedelta(days=d)).isoformat()
            for city in rng.choices(CITIES, weights, k=k):
                n += 1
                w.writerow([f"TR{n:07d}", day, city, PRICE])
                full[city] += 1
                if n <= EXCEL_ROWS:
                    excel[city] += 1
                    if n == EXCEL_ROWS:
                        last_excel_day = day

    assert n == TOTAL
    print(f"wrote {OUT.name}: {n:,} orders, {OUT.stat().st_size / 1e6:.1f} MB")
    if "--check" in sys.argv:
        print(f"Excel keeps {EXCEL_ROWS:,} rows, up to {last_excel_day}; drops {TOTAL - EXCEL_ROWS:,}")
        print(f"revenue: real {TOTAL * PRICE:,}  Excel {EXCEL_ROWS * PRICE:,}  missing {(TOTAL - EXCEL_ROWS) * PRICE:,}")
        print(f"{'city':<10}{'full file':>11}{'Excel sees':>12}{'dropped':>10}")
        for c, v in full.most_common():
            print(f"{c:<10}{v:>11,}{excel[c]:>12,}{v - excel[c]:>10,}")


if __name__ == "__main__":
    main()
