# Code Made Video (Remotion + Three.js)
*@confuse__coder.dev · DEV 57 (3D video from code) ka project*

Reel wala chai ka glass, poore code ke saath. Ek line badlo, aur 8 second ki 3D video badal jaati hai.

**Tum sirf ek line badloge:** chai ka colour, `src/world.ts` mein.

## Problem
3D video ke liye camera ya editing app chahiye? Nahi. Yahan har frame code se banta hai.

## Reel se connection
Reel mein `#D9772B` ko `#8FB84E` kiya, aur chai pista ho gayi. Ab tum apna colour daalo.

## Files
- `src/world.ts`: 3D duniya, character aur har movement
- `src/Lab.tsx`: captions aur video ka frame
- `src/index.tsx`: video ka size aur length

## Run
Node.js 18 ya usse naya chahiye.

```bash
npm install
npm start
```

Browser mein preview khulega. MP4 banane ke liye:

```bash
npm run render
```

## Expected output
`out/video.mp4`: 1080x1920, 7.8 second, bina awaaz ke. Normal laptop pe render mein kuch minute lagte hain.

## Hint
`world.ts` mein `const chai` dhundo. Uske andar `#D9772B` hai.

## Level up
1. Captions ke words badlo (`Lab.tsx` ke upar wali list).
2. Aakhri jump ooncha karo: `world.ts` mein `y += 0.95` dhundo, `0.95` ko `1.6` karo.
3. Apna character banao: glass hatao, apni cheez lagao.
