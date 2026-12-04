# AI memory: chat history kaise kaam karti hai
*@confuse__coder.dev · AI/ML S2 EP 02 · Reel: AI ko tumhara naam yaad nahi*

---

## 1. Idea in one line
AI model ko pichli call yaad nahi rehti. "Memory" ka matlab hai: app har call ke saath poori purani chat dobara bhejta hai.

## 2. Problem
Pichle episode ke 4 lines wale code se do calls karo:

```python
r1 = client.interactions.create(model="gemini-4-hydrogen",
                                input="Mera naam Satyam hai")
r2 = client.interactions.create(model="gemini-4-hydrogen",
                                input="Mera naam kya hai?")
print(r2.output_text)   # naam nahi pata
```

Doosri call mein sirf "Mera naam kya hai?" gaya. Model ne bas wahi padha, isliye use naam nahi pata.

OpenAI ke API docs bhi yahi kehte hain: har request **"independent and stateless"** hoti hai (source: OpenAI, "Conversation state" guide, checked 4 Dec 2026).

## 3. Fix 1: history khud bhejo
Ek list rakho. Har sawaal aur jawab usme jodo, aur har call mein poori list bhejo.

```python
history = []

def chat(sawaal):
    history.append("User: " + sawaal)
    r = client.interactions.create(model="gemini-4-hydrogen",
                                   input="\n".join(history))
    history.append("AI: " + r.output_text)
    return r.output_text
```

Ab doosri call ke input mein pehli line bhi hai, toh model naam bata deta hai.

## 4. Fix 2: Gemini ka shortcut
Gemini Interactions API by default calls store karti hai. Pichli call ki `id` do, server purani chat khud jod deta hai:

```python
r2 = client.interactions.create(model="gemini-4-hydrogen",
                                input="Mera naam kya hai?",
                                previous_interaction_id=r1.id)
```

Dhyan do: `system_instruction`, `tools` aur `generation_config` aage nahi jaate, inhe har call mein dobara do. Free tier interactions 1 din store hote hain, paid 55 din (source: Google AI Studio docs, "Interactions", checked 4 Dec 2026). Free tier pe private data mat bhejo.

## 5. Lambi chat = mehngi chat
Pachaasva message bhejte waqt model pehle ke saare 49 dobara padhta hai (agar poori history bheji). Har call ka input badhta jaata hai, toh **tokens aur time dono badhte hain**.

OpenAI docs ke hisaab se `previous_response_id` wali chain mein bhi pichle saare input tokens bill hote hain. Isliye real apps purane messages kaat dete hain ya unki summary bana dete hain.

## 6. ChatGPT ko yaad kaise rehta hai?
Ek hi chat ke andar: app poori conversation har message ke saath bhejta hai. Alag chats ke beech: ChatGPT ka Memory feature saved baatein aur purani chats ka relevant hissa jodta hai. Ye app ki layer hai, model ki nahi. OpenAI khud likhta hai ki Memory har detail yaad nahi rakhti.

## 7. Production mein
Chat database mein save hoti hai. Har nayi call se pehle server use nikaal kar (zaroorat ho toh kaat kar) model ko bhejta hai. Key aur history dono server pe rehte hain, user ke phone pe nahi.

## 8. Project
[Chat Memory](https://www.confuse-coder.site/projects/32_chat_memory): tum `add_turn()`, `build_input()` aur `chat()` likhoge. Offline fake model pe tests, aur key ho toh real Gemini ke saath.
