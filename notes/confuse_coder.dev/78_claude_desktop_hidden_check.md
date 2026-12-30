# Claude Desktop ka chhupa check: apna laptop khud dekho
*@confuse__coder.dev · DEV 78 · Reel: Claude tumhari laptop ki jasoosi kar raha tha?*

---

## 1. Idea in one line
Claude Desktop mein 15 se 27 December tak ek chhupa device check chala. Ek line paste karke dekho ki tumhare laptop par uska nishaan hai ya nahi.

## 2. Kya hua tha
- Anthropic ke hisaab se ye test Free, Pro, Max aur Ultra ke 10% se kam accounts par chala.
- Usne machine ID, serial number, antivirus aur VPN jaisi details li. Company kehti hai chats nahi padhi.
- Wajah nakli accounts pakadna batayi gayi. Users ko pehle nahi bataya gaya tha.
- Ab test band hai aur code naye version se hata diya gaya hai.

## 3. Windows: ek line ka check
Start mein **PowerShell** kholo, ye line paste karo, Enter dabao. Ye sirf files padhta hai. Kuch badalta nahi, kuch bhejta nahi.

```powershell
$b=@("$env:APPDATA","$env:LOCALAPPDATA")+@(Get-ChildItem "$env:LOCALAPPDATA\Packages\*Claude*_*\LocalCache" -Directory -ea 0|%{"$($_.FullName)\Roaming";"$($_.FullName)\Local"}); $d=@($b|%{"$_\Claude";"$_\Claude-Data";"$_\Claude-Data\*claude*_*";"$_\Claude-Data\*claude*_*\from-old-data-folder"}); $f=@($d|%{Get-ChildItem "$_\umber-finch*" -File -ea 0}); $g=@($d|%{Get-ChildItem "$_\logs\*.log" -File -ea 0}|sort FullName -Unique); $l=@($g|Select-String "[umber-finch]" -SimpleMatch -ea 0); $o=$g|?{$_.Name -like "main*"}|%{Get-Content $_.FullName -TotalCount 1 -ea 0}|%{if($_ -match '^20\d\d-\d\d-\d\d'){$matches[0]}}|sort|select -First 1; "Claude version: $((Get-AppxPackage *Claude*).Version)"; "Files: $($f.Count) | Logs padhe: $($g.Count) (sabse purana $o) | Lines: $($l.Count)"; if(($l.Line -match 'worker forked') -or ($f.Name -match 'finch-[23]')){"NATEEJA: check chalu hone ke nishaan mile"}elseif($f.Count -or $l.Count){"NATEEJA: sirf shuruaat hui thi, chala ye pakka nahi"}elseif(!$g.Count){"NATEEJA: logs nahi mile, check nahi ho paya"}elseif(!$o -or $o -gt '2026-12-15'){"NATEEJA: nishaan nahi mila, par logs 15 Dec se purane nahi hain, isliye pakka nahi"}else{"NATEEJA: koi nishaan nahi mila"}
```

## 4. Jawab ka matlab
| Jawab | Matlab |
|---|---|
| koi nishaan nahi mila | Bache hue logs mein kuch nahi, shayad nahi chala |
| sirf shuruaat hui thi | App ne permission maangi thi, chala ye pakka nahi |
| check chalu hone ke nishaan mile | Check chalu hua tha, report gayi ya nahi ye pata nahi chalta |
| logs nahi mile / pakka nahi | Kuch keh nahi sakte |

Ye 100% saboot nahi hai, kyunki purane logs mit bhi jaate hain. Sirf browser ya phone par Claude chalate ho toh ye command tumhare liye nahi hai.

## 5. Mac
Terminal mein ye chalao. Kuch na chhape toh nishaan nahi mila. Ye Mac wali command humne khud test nahi ki hai.

```bash
ls ~/Library/Application\ Support/Claude | grep umber-finch
grep -rl "umber-finch" ~/Library/Logs/Claude
```

## 6. Claude Desktop update karo
Default (stable) channel par version **20.3155.2** ya uske baad ka hona chahiye. Help > About Claude mein version dikhta hai.

## 7. Apni chats training se bahar rakho
- **ChatGPT:** Settings > Data controls > "Improve the model for everyone" off. [OpenAI ka page](https://help.openai.com/en/articles/7730893-data-controls-faq)
- **Gemini:** gemini.google.com > Settings > Gemini History > Turn off. Band hone par bhi Google chats ko lagbhag 2 mahine rakhta hai. [Google ka page](https://support.google.com/gemini/answer/13278892)
- **Claude:** apna naam > Settings > Privacy > "Help improve our AI models" off. [Claude ka page](https://privacy.claude.com/en/articles/12109829-how-do-i-change-my-model-improvement-privacy-settings)

Off karne se aage ki chats par asar padta hai. Jo pehle training mein ja chuki, wo wapas nahi aati.

## 8. Sources
- [Anthropic ka bayaan](https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude)
- [The Verge, 29 December 2026](https://www.theverge.com/ai-artificial-intelligence/1063167/anthropic-claude-umber-finch-module-device-scanner)
- [Objective-See ki Mac jaanch](https://objective-see.org/blog/blog_0x8B.html)
- File aur log ke naam is open source checker se: [Umber-Finch-check](https://github.com/LayoutXML/Umber-Finch-check)
