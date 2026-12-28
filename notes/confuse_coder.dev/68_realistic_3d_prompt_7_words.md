# Realistic 3D prompt: ye 7 words likho
*@confuse__coder.dev · DEV 68 · Reel: Make it realistic mat likho, ye 7 words likho*

---

## 1. Idea in one line
"Make it realistic" se AI ko pata nahi chalta ki badalna kya hai. In 7 words mein se har ek ek pakka kaam batata hai.

## 2. 7 words ka matlab

| Word | AI kya badalta hai | Reel mein kya dikha |
|---|---|---|
| Textures | Cheez ko uska rang aur pattern | Table lakdi ka lagne laga |
| Normal map | Bina shape badle gehrai | Deewar ki daraar gehri ho gayi |
| Roughness | Kya chamkega, kya nahi | Ketli chamki, lakdi nahi |
| Golden hour | Neeche se aati sunehri dhoop | Poora scene garam rang ka |
| Soft shadows | Naram kinare wali parchhai | Cheezein table par tiki lagti hain |
| Fog | Door ki cheez halki dhundhli | Hawa dikhne lagi |
| Bloom | Tez roshni ke paas chamak | Bulb ke aas-paas glow |

## 3. Poora prompt
Claude ya kisi bhi coding AI mein paste karo. Bas `MY SCENE` wali line badlo.

```prompt
Build one 3D scene in a single HTML file with three.js (load it from a CDN).
MY SCENE: a small roadside chai stall in the rain, with a wooden counter, a steel kettle, a tray of chai glasses, an old plastered wall, a tin roof and a wet road.
Vertical 9:16 view. Keep the camera and the objects exactly the same the whole time. First make it plain: flat colours, simple light. Then add 8 buttons, "0 plain" to "7 bloom". Each button keeps everything before it and adds ONLY its own change:
1. Textures: wood, plaster, metal and road get their own colour pattern. Draw them in code, no image files.
2. Normal map: make it from the same pattern, so cracks and wood grain look deep.
3. Roughness: steel is smooth and reflects, wood and plaster are dull, puddles are almost a mirror. Add an environment map so metal has something to reflect.
4. Golden hour light: a low, warm sun from behind one side, a soft cool sky, and a warm bulb inside the shop.
5. Soft shadows: from the sun and from the bulb, with soft edges.
6. Fog: thin, warm and thicker far away. Near objects stay clear.
7. Bloom: very light, only on the bulb, the sun and wet highlights.
Use ACES tone mapping. Nothing may float or cut through another object. Before you finish, go through all 8 buttons and fix anything too dark, too bright or stretched. Reply with only the complete HTML file.
```

Jo HTML file mile, use save karke browser mein kholo. Internet on rakhna, kyunki three.js online se load hota hai.

## 4. Pehla result theek na lage toh
Phir se "realistic banao" mat likho. Jo cheez galat hai, sirf uska word likho.

```prompt
Only change roughness: the kettle should reflect the room, the wood should stay dull. Keep everything else exactly the same.
```

```prompt
The picture is too bright after golden hour. Lower the exposure and the sun strength. Do not touch the textures or the camera.
```

## 5. Ye order kyun
- **Pehle cheezein:** textures, normal map, roughness. Ye batate hain ki cheez kis material ki hai.
- **Phir roshni:** golden hour, soft shadows.
- **Aakhir mein hawa aur camera:** fog, bloom.

Material galat ho toh achhi light bhi use plastic hi dikhati hai.

## 6. Common mistakes
- **Bloom zyada:** poori photo dhundhli ho jaati hai. Sirf bulb jaisi tez cheezon par rakho.
- **Fog zyada:** paas ki cheezein bhi gayab hone lagti hain.
- **Sab kuch ek saath badalna:** pata nahi chalta ki kis word ne kya kiya. Ek baar mein ek word.

## 7. Reel wala scene kaise bana
Reel ka scene Claude Opus 5.6 ke likhe code se Blender mein bana hai. Ek prompt mein nahi bana, kai round lage. Reel ki awaaz bhi AI hai.

Upar wala prompt browser ke liye hai. Humne use claude.ai mein ek baar test kiya: aathon buttons chale aur har word ka fark dikha. Par scene game jaisa simple tha, reel jaisa nahi.

## 8. Project
[7 Real Words](https://www.confuse-coder.site/projects/41_seven_real_words): chai tapri browser mein kholo, aur har button se ek word on karo.

## 9. Source
- [three.js: MeshStandardMaterial](https://threejs.org/docs/pages/MeshStandardMaterial.html) (map, normalMap, roughness)
- [Blender](https://www.blender.org) (free aur open source)
