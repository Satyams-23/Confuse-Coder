# Claude Desktop's hidden check: look at your own laptop
*@confuse__coder.dev · DEV 78 · Reel: Was Claude spying on your laptop?*

---

## 1. Idea in one line
Claude Desktop ran a hidden device check from 15 to 27 December. Paste one line to see if it left a sign on your laptop.

## 2. What happened
- Anthropic says the test reached fewer than 10% of Free, Pro, Max and Ultra accounts.
- It took details like machine ID, serial number, antivirus and VPN. The company says it did not read chats.
- The stated reason was catching fake accounts. Users were not told beforehand.
- The test is off now, and the code is gone from the new version.

## 3. Windows: the one-line check
Open **PowerShell** from Start, paste this line, press Enter. It only reads files. It changes nothing and sends nothing.

```powershell
$b=@("$env:APPDATA","$env:LOCALAPPDATA")+@(Get-ChildItem "$env:LOCALAPPDATA\Packages\*Claude*_*\LocalCache" -Directory -ea 0|%{"$($_.FullName)\Roaming";"$($_.FullName)\Local"}); $d=@($b|%{"$_\Claude";"$_\Claude-Data";"$_\Claude-Data\*claude*_*";"$_\Claude-Data\*claude*_*\from-old-data-folder"}); $f=@($d|%{Get-ChildItem "$_\umber-finch*" -File -ea 0}); $g=@($d|%{Get-ChildItem "$_\logs\*.log" -File -ea 0}|sort FullName -Unique); $l=@($g|Select-String "[umber-finch]" -SimpleMatch -ea 0); $o=$g|?{$_.Name -like "main*"}|%{Get-Content $_.FullName -TotalCount 1 -ea 0}|%{if($_ -match '^20\d\d-\d\d-\d\d'){$matches[0]}}|sort|select -First 1; "Claude version: $((Get-AppxPackage *Claude*).Version)"; "Files: $($f.Count) | Logs read: $($g.Count) (oldest $o) | Lines: $($l.Count)"; if(($l.Line -match 'worker forked') -or ($f.Name -match 'finch-[23]')){"RESULT: signs that the check was activated"}elseif($f.Count -or $l.Count){"RESULT: it only started, not proof that it ran"}elseif(!$g.Count){"RESULT: no logs found, could not check"}elseif(!$o -or $o -gt '2026-12-15'){"RESULT: no sign, but your logs do not go back to 15 Dec, so not sure"}else{"RESULT: no sign found"}
```

## 4. What the answer means
| Answer | Meaning |
|---|---|
| no sign found | Nothing in the logs you still have, it probably did not run |
| it only started | The app asked for permission, not proof that it ran |
| signs that the check was activated | It was switched on, this cannot tell if a report was sent |
| no logs found / not sure | Cannot say anything |

This is not 100% proof, because old logs get deleted. If you only use Claude in a browser or on a phone, this command is not for you.

## 5. Mac
Run this in Terminal. If nothing prints, no sign was found. We have not tested the Mac command ourselves.

```bash
ls ~/Library/Application\ Support/Claude | grep umber-finch
grep -rl "umber-finch" ~/Library/Logs/Claude
```

## 6. Update Claude Desktop
On the default (stable) channel you want version **20.3155.2** or later. Help > About Claude shows your version.

## 7. Keep your chats out of training
- **ChatGPT:** Settings > Data controls > turn off "Improve the model for everyone". [OpenAI's page](https://help.openai.com/en/articles/7730893-data-controls-faq)
- **Gemini:** gemini.google.com > Settings > Gemini History > Turn off. Google still keeps chats for around two months. [Google's page](https://support.google.com/gemini/answer/13278892)
- **Claude:** your name > Settings > Privacy > turn off "Help improve our AI models". [Claude's page](https://privacy.claude.com/en/articles/12109829-how-do-i-change-my-model-improvement-privacy-settings)

This affects future chats. Chats already used for training do not come back.

## 8. Sources
- [Anthropic's statement](https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude)
- [The Verge, 29 December 2026](https://www.theverge.com/ai-artificial-intelligence/1063167/anthropic-claude-umber-finch-module-device-scanner)
- [Objective-See's Mac analysis](https://objective-see.org/blog/blog_0x8B.html)
- File and log names come from this open source checker: [Umber-Finch-check](https://github.com/LayoutXML/Umber-Finch-check)
