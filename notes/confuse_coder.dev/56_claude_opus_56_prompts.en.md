# Claude Opus 5.6 prompts: 3 short lines
*@confuse__coder.dev · DEV 56 · Reel: Two websites, only 4 words apart*

---

## 1. Idea in one line
Keep your old prompts. Add one line only where Claude goes wrong.

This comes from Anthropic's official Opus 5.6 prompt guide (read on 23 December 2026). The lines below are lightly adapted for chat.

## 2. Claude starts before telling you the plan
Use this for longer work, such as a poster, slides or a report. You can fix a wrong plan before the work is done.

```prompt
Before you start, tell me in a sentence or two what you plan to do.
```

## 3. It reads too much for a small question
Use this with big PDFs, files or web research.

```prompt
Keep each tool output small. Use narrow search terms.
Read only the section you need. Look wider only if you don't find it.
Tell me anything important you found, even if it didn't fit the answer.
```

- In Anthropic's testing, the guide's full prompt cut cost by 10-33% on research and document tasks.
- Web research scores also dropped slightly, so check the answer.
- **Don't use this line for coding.** The guide itself advises against it.

## 4. Your website or design looks too simple
```prompt
Make visuals look better.
```

The guide says this improved most visuals. It also used 15-40% more output tokens and took considerably longer.

## 5. Test it yourself
Open two new chats. Send this in the first. In the second, send the same prompt with "Make visuals look better." at the end. Then compare.

```prompt
Build a one-page website for my chai shop, Sharma Chai Point. Phone size first.
```

Both websites in the reel are demos that show the idea. Your result may differ.

## 6. Two more useful lines
When a number comes out wrong:

```prompt
Work the calculation out step by step before you give me the number.
```

When a report leaves out details:

```prompt
Keep each point tight, but don't leave any point out to make it shorter.
```

## 7. Do you use Claude Code?
Then you don't need these lines. The guide is written for apps that call the Claude API. Claude Code builds its own prompts.

## 8. Source
- [Prompting Claude Opus 5.6 (Anthropic)](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6)
