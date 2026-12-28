# 7 Real Words (Three.js realism)
*@confuse__coder.dev · DEV 68 (realistic 3D prompt) ka project*

Baarish mein ek chai tapri, browser mein. Har button ek word jodta hai, aur plastic jaisa scene dheere dheere asli lagne lagta hai.

**Tum sirf ek line badloge:** `MY SCENE` wali line, `PROMPT.txt` mein.

## Problem
"Make it realistic" likhne se AI ko pata nahi chalta ki badalna kya hai. Yahan dekho ki kaunsa word kya karta hai.

## Reel se connection
Words wahi 7 hain jo reel mein hain. Reel ka scene Blender mein bana hai, ye browser wala simple version hai.

## Files
- `web/tapri.js`: poora scene aur 7 steps
- `web/index.html`: page aur buttons
- `PROMPT.txt`: copy-paste prompt, apne scene ke liye

## Run
Python 3 aur internet chahiye (three.js online se load hota hai).

```bash
python -m http.server 5341 --directory web
```

Phir browser mein `http://localhost:5341` kholo.

## Expected output
Chai tapri dikhegi aur neeche 8 buttons: 0 se 7. Har button pichhle sab rakhta hai aur sirf apna change jodta hai.

## Hint
Button 2 aur 3 ke beech ketli ko dekho. Fark sirf roughness ka hai.

## Level up
1. `PROMPT.txt` mein apna scene likho, jaise "a small kirana shop at night".
2. `web/tapri.js` mein `UnrealBloomPass` dhundo, aur `0.34` ko `1.2` karo. Dekho zyada bloom kya karta hai.
3. `FogExp2` dhundo, aur `0.03` ko `0.12` karo.
