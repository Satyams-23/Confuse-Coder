# AI ke weights kya hote hain
*@confuse__coder.dev · DEV 79 · Reel: Google ka AI code leak, par sabse important cheez kya hai?*

---

## 1. Idea in one line
Code batata hai kaam kaise karna hai. Weights wo number hain jo AI ne training mein seekhe, aur wahi decide karte hain ki jawab kya aayega.

## 2. Biryani wala example
| Biryani | AI model |
|---|---|
| Recipe: pehle pyaaz, phir masala | Code: kaam ka tareeka |
| Kitna namak, kitni mirch | Weights: kis cheez ko kitni importance |
| Baar-baar bana kar swaad sahi karna | Training |

Ye sirf samajhne ka example hai. Asli model mein ek number ek masala nahi hota, bahut saare number milkar kaam karte hain.

## 3. Ek weight khud train karo
Rule hai: cheeni = 2 x cup. Program ko ye nahi pata. Wo andaza lagata hai, galti dekhta hai, aur number thoda badalta hai.

```python
# AI ko ek rule seekhna hai: cheeni = 2 x cup
data = [(1, 2), (2, 4), (3, 6)]   # (cup, sahi cheeni)
weight = 0.1                      # shuru mein galat number

for step in range(1, 31):
    for cup, sahi in data:
        andaza = weight * cup             # prediction
        galti = andaza - sahi             # kitna galat
        weight -= 0.05 * galti * cup      # number adjust
    if step in (1, 5, 30):
        print(step, round(weight, 3))

print("4 cup ke liye:", round(weight * 4, 2))
```

```text
1 1.206
5 1.976
30 2.0
4 cup ke liye: 8.0
```

Humne kahin 2 nahi likha. Wo number training se nikla. **Wahi weight hai.** Bade AI models mein aise bahut zyada number hote hain.

## 4. Apne laptop par chhota AI chalao
Kuch companies apne model ke weights khud sabko deti hain. Inhe open-weight models kehte hain. **Ollama** naam ka tool unhe tumhare laptop par chalata hai.

1. [Ollama ke official page](https://ollama.com/download) se install karo. Windows 10 (22H2) ya naya chahiye, aur kam se kam 4 GB jagah.
2. PowerShell ya Terminal kholo.
3. Google ka chhota open model chalao. Pehli baar 806 MB download hoga.

```powershell
ollama run gemma3:1b
```

4. Ab sawaal type karo. Bahar aane ke liye `/bye` likho.

Jo 806 MB download hua, usme zyadatar weights hi hain. Laptop purana hai toh `gemma3:270m` lo, wo 292 MB ka hai.

Ye steps aur size Ollama ke apne pages se hain (30 December 2026). Humne is note ke liye install karke test nahi kiya.

## 5. Kisi ke paas weights aa jaayein toh
**Kya kar sakta hai:**
- Model ki apni copy chala sakta hai, company ke safety controls ke bina.
- Us par aur training karke use badal sakta hai.

**Kya nahi hota:**
- Company ke baaki products uske nahi ho jaate, jaise Gmail ya Search.
- Bada model aam laptop par nahi chalta, powerful hardware chahiye.

## 6. Google wali khabar mein kya pakka hai
- 24 aur 25 December 2026 ko Gemini 4 Hydrogen aur Gemini 4 Carbon ke **code ki copies** chori hui. Ye Google ne khud bataya.
- Google kehta hai customer, user ya training data tak pahunchne ka koi nishaan nahi.
- Weights gaye ya nahi, ye Google ne 30 December tak nahi bataya.

"Leaked Gemini weights" naam ki koi file download mat karo. Aisi files mein virus ho sakta hai.

## 7. Sources
- [Google ka bayaan, 29 December 2026](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/)
- [Al Jazeera: weights par experts](https://www.aljazeera.com/economy/2026/12/30/google-says-hackers-stole-code-from-gemini-ai-models)
- [Ollama Windows guide](https://docs.ollama.com/windows) aur [gemma3 ke size](https://ollama.com/library/gemma3)
