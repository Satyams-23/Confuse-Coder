# Instagram profile se bahar nikalne wala AI video
*@confuse__coder.dev · DEV 75 · Reel: Main apni hi Instagram profile se bahar aa gaya*

---

## 1. Idea ek line mein
Tum apni profile photo ke chhed se utarte ho, rassi se Message button kheenchte ho, aur 2027 nikalta hai. 4 photo Gemini mein, 2 video Google Flow mein.

## 2. Pehle ye rakho
- Apni profile ka saaf screenshot, jisme Message button dikhe
- Ek full body photo, sar se pair tak, achhi light mein
- Ek saamne se close face photo

Ladki ho to har prompt mein "man" ki jagah "woman", "he" ki jagah "she", "his" ki jagah "her" likho.

## 3. Chaar photo (Gemini, Create image)
Ek photo sahi bane, tabhi agli banao. Har photo ko download karke agle step mein daalo.

**Photo 1: chhed mein baithe.** Pehle screenshot daalo, phir full body photo.

```prompt
Image 1 is my Instagram profile. Image 2 is me. Create one realistic vertical 9:16 photo of a life-size studio wall printed with this profile.
Keep every word, number, button and picture unchanged. Leave empty wall on the right side and a concrete floor at the bottom.
Turn the round profile picture into a real round opening cut into the wall, with depth inside. Seat me on the lower edge of that opening, legs outside, both hands holding the rim.
Keep my exact face, hair and clothes from image 2. Soft warm studio light, real shadows.
```

**Photo 2: rassi jodo.** Photo 1 daalo.

```prompt
Add one thing to this photo: a small metal ring fixed on the right end of the grey Message button, with a thick beige jute rope tied to it. The rope hangs straight down along the empty wall, ending a little above the floor. Realistic rope texture and a soft shadow on the wall.
Keep everything else exactly the same: the man, his pose, face and clothes, the wall, all text, both buttons, all pictures, camera and light.
```

**Photo 3: Message ke paas khade.** Pehle Photo 2, phir close face photo daalo.

```prompt
Edit image 1. Move the man out of the round opening: he now stands on the floor at the right side of the Message button, just behind the hanging rope, side view, facing left, looking at the button, arms relaxed. He is not touching the rope. The round opening is empty.
Same clothes and shoes, realistic human height, full body visible. His face is exactly the man in image 2.
Do not change anything else: same camera, same wall, same rope, same text, all pictures, same light.
```

**Photo 4: daraaz khula, 2027 bahar.** Pehle Photo 3, phir close face photo daalo.

```prompt
Edit image 1 to show the moment after the pull. Image 2 is only for my face. Vertical 9:16, same framing as image 1.
The grey Message button itself is now a drawer: its grey front with the word Message has slid straight out of the wall towards the camera, with short wooden sides behind it and a dark rectangular hole in the wall exactly where the button was. The rope is still tied to the ring on the drawer front and hangs loose.
Four shiny gold foil balloons, 2 0 2 7, float side by side above the drawer in the empty area of the wall, on thin strings coming out of the drawer, not covering the name, the numbers or the round hole.
The man stands on the same spot, holding the loose rope end in one hand, body turned to the camera, looking at the camera with a happy smile. His face is exactly the man in image 2. Same clothes and shoes, same size.
Do not add any other rope or drawer. Everything else stays exactly the same.
```

## 4. Do video (Google Flow)
Settings: `Video` > `Frames` > `9:16` > `Omni 1.2 Flash` > `720p` > `8 sec` > `x1`

**Video 1: bahar niklo.** Start = Photo 2, End = Photo 3

```prompt
Realistic live-action video, one continuous 8-second shot. The camera is locked on a tripod: no zoom, no pan, no shake, no cuts.
The man sits on the lower edge of a real round hole in a wall printed with a giant Instagram profile. A rope hangs still from a ring on the Message button.
0-1 s: he looks down and grips the edge of the hole with both hands.
1-2.5 s: he turns towards the wall and lowers himself, legs first, until he hangs with straight arms, his back to the camera.
2.5-3.5 s: he lets go, lands on both feet, his knees bend, then he stands up.
3.5-6 s: he walks calmly to the right, in front of the rope, until he is just to the right of the Message button.
6-8 s: he stops, turns left and looks at the button, arms relaxed.
His face, hair, clothes and body size stay the same. Real human weight and shadows. The wall never changes: the hole, the rope, all text, both buttons and all pictures stay fixed, sharp and complete.
Only footsteps and one landing thud, no music, no speech.
```

**Video 2: rassi kheencho.** Start = Photo 3, End = Photo 4

```prompt
Realistic live-action video, one continuous 8-second shot. The camera is locked on a tripod: no zoom, no pan, no shake, no cuts.
There is only one rope, tied to the metal ring on the grey Message button, and only one drawer: the Message button itself.
0-1 s: the man grabs the hanging rope with both hands, one above the other.
1-3 s: he leans back and pulls hard; the rope goes tight, the Message button only shakes, it is stuck, his feet slide a little.
3-4 s: one last strong pull; the Message button slides straight out of the wall towards the camera as a drawer, the rope goes loose and he stumbles one step back.
4-6.5 s: four gold foil balloons, 2 0 2 7, rise out of this drawer and float above it.
6.5-8 s: he looks up at the balloons, then turns to the camera and smiles, one hand still holding the rope.
Nothing comes out of the round hole. The pictures, all text and the Follow button never move or change. His face, hair, clothes and size stay the same. Real human weight and shadows.
Sound: rope creaking, wooden drawer, balloon rustle. No music, no speech.
```

Dono clips ko CapCut ya kisi bhi editor mein ek ke baad ek laga do.

## 5. Kharcha
28 December 2026 ko maine Flow mein dekha: free account ko roz 50 credits milte hain, aur upar wali settings ka ek video 24 ka hai. Yaani ek din mein dono video ek-ek baar. Free video par watermark aata hai.

## 6. Common mistakes
- **Sirf Start photo dena:** mere pehle try mein daraaz galat jagah se nikla. Start aur End dono do.
- **Ingredients mode:** usme camera hil gaya aur posts gayab ho gayin. `Frames` hi chuno.
- **Kharab photo se video banana:** credits video khaata hai, isliye pehle photo sahi karo.

AI har baar thoda alag banata hai, ek-do try lag sakte hain. Sirf apni photo daalo. Reel mein awaaz, captions aur jalti hui lights maine edit mein jodi hain.
