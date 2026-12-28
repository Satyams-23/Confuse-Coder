# Realistic 3D prompt: write these 7 words
*@confuse__coder.dev · DEV 68 · Reel: Don't write make it realistic, write these 7 words*

---

## 1. Idea in one line
"Make it realistic" does not tell the AI what to change. Each of these 7 words asks for one clear change.

## 2. What the 7 words mean

| Word | What the AI changes | What you saw in the reel |
|---|---|---|
| Textures | Gives a thing its colour and pattern | The table started to look like wood |
| Normal map | Adds depth without changing the shape | The crack in the wall got deeper |
| Roughness | What shines and what does not | The kettle shone, the wood did not |
| Golden hour | Low, golden sunlight | The whole scene turned warm |
| Soft shadows | Shadows with soft edges | Things sit on the table properly |
| Fog | Far things get slightly hazy | You can see the air |
| Bloom | A glow near bright light | The bulbs glow |

## 3. The full prompt
Paste it into Claude or any coding AI. Change only the `MY SCENE` line.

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

Save the HTML file you get and open it in a browser. Stay online, because three.js loads from the internet.

## 4. If the first result looks wrong
Don't write "make it realistic" again. Name only the word that is wrong.

```prompt
Only change roughness: the kettle should reflect the room, the wood should stay dull. Keep everything else exactly the same.
```

```prompt
The picture is too bright after golden hour. Lower the exposure and the sun strength. Do not touch the textures or the camera.
```

## 5. Why this order
- **Things first:** textures, normal map, roughness. They say what each thing is made of.
- **Then light:** golden hour, soft shadows.
- **Air and camera last:** fog, bloom.

If the material is wrong, even good light makes it look like plastic.

## 6. Common mistakes
- **Too much bloom:** the whole picture turns blurry. Keep it only on bright things like the bulb.
- **Too much fog:** even near things start to disappear.
- **Changing everything together:** you can't tell which word did what. Change one word at a time.

## 7. How the reel scene was made
The scene in the reel was made in Blender, with code written by Claude Opus 5.6. It took several rounds, not one prompt. The voice in the reel is AI too.

The prompt above is for the browser. We tested it once in claude.ai: all 8 buttons worked and every word made a visible change. But the scene looked simple, like a game, not like the reel.

## 8. Project
[7 Real Words](https://www.confuse-coder.site/projects/41_seven_real_words): open the chai stall in your browser and turn on one word with each button.

## 9. Source
- [three.js: MeshStandardMaterial](https://threejs.org/docs/pages/MeshStandardMaterial.html) (map, normalMap, roughness)
- [Blender](https://www.blender.org) (free and open source)
