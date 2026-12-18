# TCS iON NQT December 2026: pattern, topics, samples and what comes after
*@confuse__coder.dev · DEV 27 · Reel: "1 test = 4000+ companies"*

---

## 1. In one line
TCS iON NQT is one test whose score stays **valid for 2 years** and is used by **4000+ companies** (TCS included). The December test is on **25 December 2026**; the last date to apply is **14 December 2026**.

**Official page:** [tcsion.com/hub/national-qualifier-test](https://www.tcsion.com/hub/national-qualifier-test/)
Register only on this official page. Don't pay any agent.

## 2. Important facts (from the official page, checked 26 Nov 2026)

| Item | Detail |
|---|---|
| Test date | 25 Dec 2026 (hall ticket by email 2 days before) |
| Last date | 14 Dec 2026 |
| Mode | In-centre only, at TCS iON Authorised Exam Centres (not from home) |
| Language | English only |
| Negative marking | No |
| Pass / fail | No cut-off. You just get a score |
| Score validity | 2 years from the day the result comes out |
| Retake | As many times as you like. Only the best score counts |

## 3. Who can take it
- UG, PG or Diploma students in their **pre-final or final year**.
- Passouts from **2022 to 2028**, any degree and specialisation.
- Freshers with **less than 2 years** of experience.
- Age: **17 to 30 years**.

## 4. Which test to choose (fee)

| Variant | What it checks | Fee |
|---|---|---|
| Cognitive | Verbal, Reasoning, Numerical | ₹599 |
| IT | Cognitive + advanced aptitude + coding | ₹999 |
| BFSI | Basic aptitude + banking/finance knowledge | ₹999 |
| Non-Tech | Quantitative, verbal, general mental ability | ₹599 |

**Want a software / IT job? Take the IT variant.** The official page says the IT variant is a "single comprehensive test" for jobs at top companies, TCS included. The Prep Pack bundles cost more, and practice tests and the course can also be bought separately.

## 5. Test pattern (IT variant)
TCS hasn't published the exact question count per section on the official page. The pattern below comes from recent candidates and prep guides, and can change a little every cycle.

| Part | Section | Questions | Time |
|---|---|---|---|
| Foundation | Numerical Ability | ~20 | ~25 min |
| Foundation | Verbal Ability | ~25 | ~25 min |
| Foundation | Reasoning Ability | ~20 | ~25 min |
| Advanced | Advanced Quant + Reasoning | ~15 | ~25 min |
| Advanced | Advanced Coding | 2 (some guides say 3) | ~90 min |

- About **190 minutes** in total, ~83 questions.
- Each section has its own timer. Once a section ends you can't go back to it. So don't get stuck on any one question.
- Coding offers C, C++, Java, Python (the list varies by cycle).
- There's a psychometric assessment too. It has no right/wrong answers; just answer honestly.

## 6. Which topics the questions come from

**Numerical Ability** (official: number system, arithmetic, elementary statistics, data interpretation)
- Percentages, profit and loss, simple/compound interest
- Ratio, averages, mixtures
- Time and work, pipes and cisterns, speed-time-distance
- HCF/LCM, number series
- Probability, permutation and combination
- Data interpretation: table, bar, pie

**Verbal Ability** (official: grammar, usage, reading comprehension)
- Reading comprehension
- Sentence completion, fill in the blank
- Error spotting, sentence improvement
- Para jumbles (putting sentences in the right order)

**Reasoning Ability** (official: word and number patterns, problem-solving, figural and factual analysis, decision-making, propositional reasoning, visual-spatial reasoning)
- Number and letter series, coding-decoding
- Seating arrangement, blood relations, directions
- Syllogism, statement and conclusion
- Data sufficiency
- Visual reasoning: figure series, cubes, paper folding

**Advanced Quant + Reasoning**
- The same topics at a harder level: geometry, algebra, P&C, probability, complex seating arrangement.

**Advanced Coding**
- Arrays, strings, hashing, sorting, math (primes, GCD, digits)
- Sometimes greedy or simple DP
- The question is written as a long story. First write down the input, output and constraints separately.
- You read input from **stdin** and print output in the **exact format**. Even one extra space or extra line can fail a test case.
- There are hidden test cases. Always think about edge cases: n = 1, all elements the same, negative numbers, very large numbers.

## 7. Sample questions (for practice, not from the real paper)

**Numerical**
1. An item is marked 25% above cost, then given a 10% discount. What is the profit %?
   **Answer: 12.5%** (1.25 × 0.9 = 1.125)
2. Pipe A fills a tank in 12 hours, pipe B in 15 hours, and a leak empties it in 20 hours. With all three open, how long does it take to fill the tank?
   **Answer: 10 hours** (1/12 + 1/15 − 1/20 = 1/10)

**Reasoning**
1. What comes next: 2, 6, 12, 20, 30, ?
   **Answer: 42** (differences 4, 6, 8, 10, 12)
2. A is B's sister. C is B's father. How is A related to C?
   **Answer: daughter**

**Verbal**
1. Fill in the blank: "The mentor's explanation was so ____ that even the most sceptical student took notes."
   (a) vague (b) lucid (c) brief (d) loud
   **Answer: (b) lucid**

**Coding**
The first line has `n` and `k`; the second line has `n` integers. Print how many pairs (i < j) sum to `k`.

```
Input:
5 6
1 5 7 -1 5
Output:
3
```

```python
import sys

def count_pairs(nums, k):
    seen = {}
    pairs = 0
    for x in nums:
        pairs += seen.get(k - x, 0)   # pair with every earlier match
        seen[x] = seen.get(x, 0) + 1
    return pairs

def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    nums = list(map(int, data[2:2 + n]))
    print(count_pairs(nums, k))

if __name__ == "__main__":
    main()
```
The two-loop brute force is O(n²). With a HashMap this is O(n), which matters for large n.

## 8. Where to practise for free
- **Official sample test:** the NQT page has a "Take a Sample Test" option (you log in with a TCS iON account). See the real test's interface beforehand.
- **Free psychometric test and career readiness course:** come free with the NQT variant (official page).
- **Coding:** easy-medium array, string and hashing questions on LeetCode / HackerRank. Be sure to practise reading input from stdin.
- **Aptitude:** practise topic by topic from an aptitude book or a free YouTube playlist, then take one timed mock every day.

## 9. What happens after the score
**The most important point: TCS iON doesn't get you interviews by itself.** According to the official FAQ:
1. The score comes by email, and the scorecard can be downloaded from "View Past Results".
2. **You apply to companies yourself** and enter your NQT registration number and score in their form.
3. The list of companies that accept the NQT score is on the official page. You can also apply on the TCS iON Job Listing Portal (only for NQT takers; your profile must be 100% complete).
4. A score doesn't guarantee a job. The company makes the final selection.

**Applying to TCS:** register and apply at [nextstep.tcs.com](https://nextstep.tcs.com). TCS has three categories based on the NQT score (cut-offs aren't made public):

| Category | CTC (reported, UG) | For whom |
|---|---|---|
| Ninja | ~₹3.36 LPA | Good in the Foundation section |
| Digital | ~₹7 LPA | Good in the Advanced section too |
| Prime | ~₹9 LPA (PG ~₹11.5 LPA) | Best in advanced coding |

These CTCs are as reported by candidates and placement guides. They can change every year.

## 10. TCS interview process
If you're shortlisted after the score, there's an interview. For Ninja, Technical + HR often happen in one round. For Digital / Prime, all three rounds are separate.

| Round | What they ask |
|---|---|
| Technical | Your project (in detail), OOP (class, inheritance, polymorphism), DBMS + SQL queries, one basic coding question, your chosen language |
| Managerial | Situation questions ("what will you do if a deadline is slipping"), teamwork, whether you're ready for relocation and shifts |
| HR | Introduction, "why TCS", strengths/weaknesses, the bond/service agreement, documents |

**Interview prep:**
- Be able to explain every line of your resume, especially the project: what you built, which tech you used, and what your own part was.
- The 4 pillars of OOP with examples, SQL JOIN / GROUP BY / second-highest salary, and DBMS normalization.
- Keep documents ready: marksheets, degree / provisional certificate, ID proof. Reported eligibility: 60% aggregate, no pending backlogs, an education gap of no more than 2 years.

## 11. An 18-day plan (26 Nov to the 14 Dec registration deadline, then the 25 Dec test)
1. **Today:** register for the IT variant on the official page. Don't wait for the last date.
2. **Week 1:** Numerical + Reasoning, one topic a day, and 20 questions with a timer.
3. **Week 2:** Verbal (2 RC passages a day) + coding (arrays, strings, hashing, stdin input).
4. **Week 3:** Advanced quant, one or two DP/greedy questions, and one full timed mock every day.
5. **After the test:** revise your resume + project explanation + OOP/SQL, because the interview may come soon.
