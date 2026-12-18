# Claude Code tips from its creator
*@confuse__coder.dev · DEV 25 · Reel: The Claude Code creator's 28-min class → 5 prompts*

---

## 1. Idea in one line
5 tips from a 28-minute talk by Boris Cherny, the creator of Claude Code, with prompts worth copying, and what has changed since.

The video is free on YouTube, not behind any link:
[Mastering Claude Code in 30 minutes](https://www.youtube.com/watch?v=6eBSHbLKuN0) (Anthropic channel, 22 May 2025, 28:07).

## 2. Tip 1: questions before code (4:19)
On a new project, first **ask Claude about the codebase**; don't have it edit anything. You learn how to prompt it, and you see what Claude can do on its own.

The prompt from the reel:

```text
Explain how this codebase works. Also check the Git history
and explain why important functions were designed this way.
```

More questions like it:

```text
How does this project work? Explain the main flow.
Where and how is this class used? Show examples.
Look at the Git history: why does this function have so many arguments?
What did I ship this week? (from git log)
```

According to the talk, technical onboarding at Anthropic went from **2-3 weeks to 2-3 days** (5:00).

## 3. Tip 2: plan first, then code (9:03)
If you hand over a big feature directly, Claude sometimes builds something else entirely. Ask it to think first.

```text
Before writing any code, understand the requirements,
create a step-by-step plan and ask for my approval.
```

Boris: you don't need Plan Mode for this; just say it. (Plan Mode exists too: Shift+Tab switches modes.)

## 4. Tip 3: the CLAUDE.md file (12:38)
Keep a `CLAUDE.md` in the project root. Claude reads it by itself at the start of every session.

```markdown
# CLAUDE.md
## Commands
- npm run dev / npm test
## Style
- TypeScript strict, no default exports
## Important files
- src/server/routes.ts: all API routes
```

- **Keep it short.** A long file eats context and stops being useful.
- Commit it to git so the team shares it. Only your personal things go in `~/.claude/CLAUDE.md` (it applies to every project).
- You can put a `CLAUDE.md` in sub-folders too; Claude reads it when working in that folder.
- Use `/memory` to see which memory files are loaded.

## 5. Tip 4: shortcuts (19:03)
| Key | What it does |
|---|---|
| `Esc` | Stop Claude any time; the session isn't ruined |
| `Esc Esc` | Go back in history |
| `Shift+Tab` | Switch modes (auto-accept edits, plan mode) |
| `!` | Run a terminal command directly; Claude sees the output too |
| `claude --continue` | Reopen the last session |

## 6. Tip 5: parallel sessions (22:39)
Power users make several copies of a repo or **git worktrees** and run several Claudes at once, each on its own task.

```bash
git worktree add ../myapp-login feature/login
cd ../myapp-login && claude
```

Boris himself said in the talk that he mostly runs just one Claude. One is enough to start.

## 7. The most important: let Claude check its own work (11:09)
If Claude has a way to see its result (tests, a browser screenshot, a simulator), it **improves it 2-3 times by itself** and gets the result "almost perfect".

```text
Build this UI. Then take a screenshot, compare it with the mock,
and keep fixing it yourself until it matches.
```

```text
Run the tests. Check the output. Find any issues.
Fix them. And repeat until everything passes.
```

## 8. What has changed since May 2025
The talk is from 22 May 2025. By 24 Nov 2026 these things had changed:
- **The `#` memory shortcut was removed** (around Dec 2025). Now just tell Claude: "Update my CLAUDE.md with this information."
- **Install:** the talk uses `npm install` (needs Node). The docs now recommend the native installer. Windows PowerShell:

```powershell
irm https://claude.ai/install.ps1 | iex
```

- The **Claude Code SDK** is now called the **Claude Agent SDK**.

Latest details: [Claude Code docs](https://code.claude.com/docs/en/setup).
