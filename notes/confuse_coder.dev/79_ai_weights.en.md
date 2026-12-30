# What are AI weights?
*@confuse__coder.dev · DEV 79 · Reel: Google's AI code leaked, but what matters most in an AI?*

---

## 1. Idea in one line
Code says how the work is done. Weights are the numbers an AI learned in training, and they decide what answer comes out.

## 2. The biryani example
| Biryani | AI model |
|---|---|
| Recipe: onions first, then spices | Code: the method |
| How much salt, how much chilli | Weights: how much importance each thing gets |
| Cooking it again and again until it tastes right | Training |

This is only an example. In a real model one number is not one spice, a huge set of numbers works together.

## 3. Train one weight yourself
The rule is: sugar = 2 x cups. The program does not know it. It guesses, looks at the error, and moves the number a little.

```python
# The AI has to learn one rule: sugar = 2 x cups
data = [(1, 2), (2, 4), (3, 6)]   # (cups, right sugar)
weight = 0.1                      # a wrong number to start

for step in range(1, 31):
    for cups, right in data:
        guess = weight * cups             # prediction
        error = guess - right             # how wrong
        weight -= 0.05 * error * cups     # adjust the number
    if step in (1, 5, 30):
        print(step, round(weight, 3))

print("for 4 cups:", round(weight * 4, 2))
```

```text
1 1.206
5 1.976
30 2.0
for 4 cups: 8.0
```

We never wrote 2 as the answer. The number came out of training. **That is a weight.** Large AI models have a very large number of them.

## 4. Run a small AI on your laptop
Some companies give out their model's weights themselves. These are called open-weight models. A tool called **Ollama** runs them on your laptop.

1. Install it from [Ollama's official page](https://ollama.com/download). You need Windows 10 (22H2) or newer and at least 4 GB of space.
2. Open PowerShell or Terminal.
3. Run Google's small open model. The first run downloads 806 MB.

```powershell
ollama run gemma3:1b
```

4. Type a question. To leave, type `/bye`.

Most of that 806 MB is weights. On an older laptop try `gemma3:270m`, which is 292 MB.

These steps and sizes come from Ollama's own pages (30 December 2026). We did not install and test them for this note.

## 5. If someone gets the weights
**What they can do:**
- Run their own copy of the model, without the company's safety controls.
- Train it further and change it.

**What does not happen:**
- They do not get the company's other products, such as Gmail or Search.
- A large model does not run on a normal laptop, it needs powerful hardware.

## 6. What is confirmed in the Google news
- On 24 and 25 December 2026, **copies of code** from Gemini 4 Hydrogen and Gemini 4 Carbon were taken. Google said this itself.
- Google says there is no sign of access to customer, user or training data.
- As of 30 December, Google has not said whether the weights were taken.

Do not download any file called "leaked Gemini weights". Such files can carry malware.

## 7. Sources
- [Google's statement, 29 December 2026](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/)
- [Al Jazeera: experts on weights](https://www.aljazeera.com/economy/2026/12/30/google-says-hackers-stole-code-from-gemini-ai-models)
- [Ollama Windows guide](https://docs.ollama.com/windows) and [gemma3 sizes](https://ollama.com/library/gemma3)
