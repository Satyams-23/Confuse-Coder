# Claude Code tips from its creator
*@confuse__coder.dev · DEV 25 · Reel: Claude Code banane wale ki 28 min class → 5 prompts*

---

## 1. Idea in one line
Claude Code ke creator Boris Cherny ki 28 minute ki talk se 5 tips, copy karne layak prompts ke saath, aur kya ab badal gaya hai.

Video free hai, YouTube pe hai, kisi link ke peeche nahi:
[Mastering Claude Code in 30 minutes](https://www.youtube.com/watch?v=6eBSHbLKuN0) (Anthropic channel, 22 May 2025, 28:07).

## 2. Tip 1: code se pehle sawaal (4:19)
Naya project ho toh pehle Claude se **codebase ke baare mein poochho**, edit mat karwao. Isse prompt karna bhi aata hai, aur pata chalta hai Claude kya akele kar sakta hai.

Reel wala prompt:

```text
Explain how this codebase works. Also check the Git history
and explain why important functions were designed this way.
```

Aur bhi aise sawaal:

```text
Ye project kaise kaam karta hai? Main flow samjhao.
Ye class kahan aur kaise use hoti hai? Examples dikhao.
Git history dekh ke batao, is function mein itne arguments kyun hain?
Is hafte maine kya ship kiya? (git log se)
```

Talk ke hisaab se Anthropic mein technical onboarding **2-3 hafte se 2-3 din** pe aa gayi (5:00).

## 3. Tip 2: pehle plan, phir code (9:03)
Bada feature seedha doge toh kabhi kabhi Claude kuch aur hi bana deta hai. Pehle sochne bolo.

```text
Before writing any code, understand the requirements,
create a step-by-step plan and ask for my approval.
```

Boris: iske liye Plan Mode zaroori nahi, bas bol do. (Plan Mode bhi hai: Shift+Tab se mode badalte hain.)

## 4. Tip 3: CLAUDE.md file (12:38)
Project root mein `CLAUDE.md` rakho. Claude har session ki shuruaat mein ise khud padhta hai.

```markdown
# CLAUDE.md
## Commands
- npm run dev / npm test
## Style
- TypeScript strict, no default exports
## Important files
- src/server/routes.ts: saare API routes
```

- **Chhoti rakho.** Lambi file context kha jaati hai aur kaam ki nahi rehti.
- Git mein commit karo, taaki team share kare. Sirf tumhari personal cheezein `~/.claude/CLAUDE.md` mein (har project pe lagti hai).
- Sub-folders mein bhi `CLAUDE.md` rakh sakte ho, Claude us folder mein kaam karte waqt padhega.
- `/memory` se dekho kaunsi memory files load ho rahi hain.

## 5. Tip 4: shortcuts (19:03)
| Key | Kya karta hai |
|---|---|
| `Esc` | Claude ko kabhi bhi roko, session kharab nahi hota |
| `Esc Esc` | History mein peeche jao |
| `Shift+Tab` | Mode badlo (edits auto-accept, plan mode) |
| `!` | Seedha terminal command, output Claude bhi dekhta hai |
| `claude --continue` | Pichhla session wapas kholo |

## 6. Tip 5: parallel sessions (22:39)
Power users ek repo ke kai copies ya **git worktrees** bana ke kai Claude ek saath chalate hain, har ek apne kaam pe.

```bash
git worktree add ../myapp-login feature/login
cd ../myapp-login && claude
```

Boris ne talk mein khud kaha ki woh zyadatar ek hi Claude chalate hain. Shuru mein ek kaafi hai.

## 7. Sabse important: Claude ko apna kaam check karne do (11:09)
Claude ke paas apna result dekhne ka tareeka ho (tests, browser screenshot, simulator), toh woh **khud 2-3 baar sudhaar ke** result "almost perfect" kar deta hai.

```text
Ye UI bana do. Phir screenshot lo, mock se compare karo,
aur jab tak match na ho, khud theek karte raho.
```

```text
Run the tests. Check the output. Find any issues.
Fix them. And repeat until everything passes.
```

## 8. May 2025 se kya badla
Talk 22 May 2025 ki hai. 24 Nov 2026 tak ye cheezein badal chuki hain:
- **`#` memory shortcut hata diya gaya** (Dec 2025 ke aas paas). Ab Claude se seedha bolo: "Update my CLAUDE.md with this information."
- **Install:** talk mein `npm install` hai (Node chahiye). Ab docs native installer recommend karte hain. Windows PowerShell:

```powershell
irm https://claude.ai/install.ps1 | iex
```

- **Claude Code SDK** ka naam ab **Claude Agent SDK** hai.

Latest details: [Claude Code docs](https://code.claude.com/docs/en/setup).
