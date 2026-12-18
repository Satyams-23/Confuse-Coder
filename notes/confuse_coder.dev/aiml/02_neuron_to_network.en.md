# From a Neuron to a Neural Network
*@confuse__coder.dev · AI/ML EP 02 · Reel: The one question that held AI back for years*

A neuron is a weighted vote, gradient descent is walking down a hill, and XOR shows why we need layers.

---

## 1. Neuron = a weighted vote
```
score = input1 × weight1 + input2 × weight2 + ... + bias
decision = score > 0 ? 1 : 0
```
The reel's example: **should I bunk college or not?**

| Friends are going (+5) | Test today (−6) | Low attendance (−3) | Score | Decision |
|---|---|---|---|---|
| ✅ | ❌ | ❌ | 5 | Bunk |
| ✅ | ❌ | ✅ | 2 | Bunk |
| ✅ | ✅ | ❌ | −1 | Class |
| ❌ | ❌ | ❌ | 0 | Class (needs to be above zero) |

- **Weight:** how much an input matters, and in which direction
- **Bias:** the default lean when there is no input
- **Activation:** turning the score into a decision (here: above zero = 1)

---

## 2. Who sets the weights? Gradient descent
The machine does, with the loop from EP01: guess → error → adjust.
**Which way to adjust?** Imagine walking down a hill in the dark:
- **The hill** = the loss (error); the higher you are, the bigger the error
- **The slope** = the gradient, the slope under your feet
- **The step** = the learning rate; a big step and you slip, a small step and it takes forever

```python
w = w - learning_rate * gradient    # one small step against the slope
```

---

## 3. XOR: the question one neuron can't answer
**Should I go to the party?** Yes only if exactly one friend comes.

| Rahul | Priya | Party? |
|---|---|---|
| ❌ | ❌ | No |
| ❌ | ✅ | Yes |
| ✅ | ❌ | Yes |
| ✅ | ✅ | No (breakup) |

One neuron can only draw **one straight line**. Here the "yes" corners face each other, so no single line can separate them. Even after trying every set of weights, the best is **3/4**.

---

## 4. The fix: layers of neurons
```python
A     = neuron([rahul, priya], [1, 1], -0.5)   # did anyone come?  (OR)
B     = neuron([rahul, priya], [1, 1], -1.5)   # did both come?    (AND)
party = neuron([A, B],         [1, -1], -0.5)  # A yes, B no
```
Result: 4/4 ✅. The middle layer (the **hidden layer**) breaks the question into smaller questions. That's a **neural network**.

---

## 5. A little history
| Year | What happened |
|---|---|
| 1958 | Rosenblatt's Perceptron (one neuron). Newspapers: "it will walk, talk, write" |
| 1969 | Minsky & Papert's book *Perceptrons*: one layer can't do XOR. Funding dried up |
| 1986 | Backpropagation became popular: hidden-layer weights could be trained too |

---

## 6. The link to ChatGPT
- The same neuron (weighted sum + activation), just billions of them
- GPT-3 has **96 layers**
- Real networks use a smooth activation (sigmoid, ReLU) instead of a step, so gradient descent works

---

## 7. Words (glossary)
- **Neuron:** inputs × weights + bias → decision
- **Hidden layer:** the neurons between input and output
- **Linearly separable:** groups that one straight line can separate (XOR isn't)
- **Gradient descent:** small steps against the slope
- **Backpropagation:** the way to get the gradient for every hidden weight

---

## 8. Project
**[Party Brain](https://www.confuse-coder.site/projects/23_party_brain)**: write `neuron()` and `party_net()`. The tests tell you whether your network scores 4/4 on XOR.

## 9. Practice
1. Bunk neuron: friends aren't going, there's a test, attendance is low. Score? (answer: in the pinned comment)
2. "I'll go only if both come" (AND): is one neuron enough?
3. Three friends, "party only if exactly one comes". How many hidden neurons do you need?

**Next (EP03):** how does Instagram know what you like? → Embeddings.
