# How does a machine learn?
*@confuse__coder.dev · AI/ML EP 01*

---

## 1. Normal code vs Machine Learning
```
Normal code:       RULE + DATA     →  ANSWER      (you write the rule)
Machine Learning:  DATA + ANSWERS  →  RULE        (the computer finds the rule)
```
In the reel: we gave the bills of 6 auto rides (km → fare), but no rate card. The computer worked it out by itself: **₹15/km + ₹25 base**.

---

## 2. What is a model?
A model = a function with some **numbers (knobs)** inside that can change.
```
fare = rate × km + base          ← model
         ↑            ↑
       knob 1       knob 2       ← "weights" / "parameters"
```
This is called **linear regression** (fitting a straight line). It's the very first ML model.

---

## 3. The training loop (all of ML runs on this)
| Step | What happens | In the reel |
|---|---|---|
| 1. Guess | random/zero values for the knobs | rate 0, base 0 |
| 2. Measure the error (loss) | guess vs real for each example | ₹134 off on average |
| 3. Adjust | nudge the knobs a little in the direction that reduces the error | the line moved up |
| 4. Repeat | 1-3 again and again | 863 times |

```python
for step in range(1000):
    err  = [w*k + b - f for k, f in zip(km, fare)]   # error
    dw   = 2 * sum(e*k for e, k in zip(err, km)) / n  # which way to nudge (EP02)
    db   = 2 * sum(err) / n
    w   -= lr * dw                                    # nudge a little
    b   -= lr * db
```

---

## 4. The reel's real numbers (checked with code)
| Try | Rate | Base | Average error |
|---|---|---|---|
| 1 | 0 | 0 | ₹134 |
| 2 | 19.8 | 2.45 | ₹19 |
| 10 | 17.6 | 3.0 | ₹10.6 |
| 500 | 15.27 | 22.7 | ₹1.1 |
| ~863 | 15.05 | 24.6 | ₹0.2 |

Data: 2, 3, 5, 7, 10, 12 km → ₹55, 70, 100, 130, 175, 205. Learning rate = 0.01.
**Prediction:** 15 km (not in the data) → ₹250 ✅. This is called **generalisation**.

---

## 5. Words (glossary)
- **Model:** the learned rule / function
- **Weights / parameters:** the knobs inside the model (2 here)
- **Loss:** one number for the error (here, the average squared error)
- **Training:** guess → loss → adjust → repeat
- **Learning rate:** how far to nudge each time. Too high → the model wanders off; too low → very slow
- **Prediction:** the model's answer for a new input

---

## 6. The link to ChatGPT
The same loop! Just:
- 2 knobs → **billions** of knobs
- auto fare → "what is the next word"
- a line → a neural network with many layers (EP03-04)

---

## 7. Project
**[Auto Fare Learner](https://www.confuse-coder.site/projects/05_auto_fare_learner)**: write `train_step()` (~6 lines). Your model will find ₹15/km + ₹25 by itself, and another city's rule too.

## 8. Practice
1. What fare does this model give for 20 km? (answer: in the pinned comment)
2. Set the learning rate to 0.1. What happens? (the error explodes)
3. On one ride the driver overcharged (8 km = ₹160). How does that affect the line?

**Next (EP02):** how did it know "which way" to nudge? → Gradient descent, walking down a hill in the dark.
