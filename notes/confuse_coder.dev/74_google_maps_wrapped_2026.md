# Google Maps Wrapped 2026: poora prompt
*@confuse__coder.dev · DEV 74 · Reel: Google Maps Wrapped 2026*

---

## 1. Idea ek line mein
Google Maps ki Timeline file Claude ko do, ye prompt paste karo, aur apne 2026 ke safar ka map video banwao.

## 2. Timeline file kaise nikaalein

**Android**
1. Phone ki `Settings` kholo.
2. `Location` > `Location services` > `Timeline`.
3. `Export Timeline data` dabao, `Continue`, phir file save karo.

**iPhone**
1. `Google Maps` app kholo.
2. Profile photo > `Settings` > `Location & Privacy`.
3. `Export Timeline data`, phir `Save to Files`.

Phone ke hisaab se menu ke naam thode alag ho sakte hain. Timeline pehle se on honi chahiye, tabhi purane trips milenge.

## 3. Prompt
Claude mein file attach karo, neeche ka poora prompt paste karo aur bhejo.

```prompt
Make my "2026 on the map" video from the attached Google Maps Timeline file. Build it frame by frame with code, not with an AI video generator. Make every choice yourself, and don't stop to ask me questions. Give me one finished MP4.

READ THE FILE
- It can be large, so read it with a script. Don't print it in the chat.
- Android files have "semanticSegments" with points like "18.52°, 73.85°". iPhone files are a plain list with points like "geo:18.52,73.85". Handle both.
- If the file has no "semanticSegments" and only "rawSignals", it holds just the last few weeks, not the year. Tell me that in one line and make the video from my trips list at the end instead.
- Use only 1 January to 31 December 2026, in my local time.
- Distance = the distances of the "activity" entries. If an entry has none, measure it from its points. Never count the same trip twice.
- Drop GPS mistakes: any jump faster than 1,000 km/h, or a point that leaves and comes back within a minute.
- A trip = any time I went more than 30 km from home and came back.

KEEP ME SAFE (do this every time, even if I forget to ask)
- Home is the place marked Home, or where I spent most nights. Work is the place marked Work, or where I spent most weekday afternoons.
- Never show, name or mark home or work. Draw only my trips, never my daily travel around home. Start and end every trip line at the centre of my city, not at my home, by leaving out every point within 10 km of home. Never zoom in closer than 60 km across. Nobody should be able to guess where I live. Don't write any address, and don't tell me their location in the chat. Don't put any note about hiding them in the video.
- Use only city or area names. The file has coordinates, not names, so work the names out from the coordinates. If you are not sure of a name, use the nearest big city.

THE VIDEO: 1080x1920, 30 fps, about 21 seconds, H.264 MP4, no sound
1. 0-3 s: my whole country on the map, red pins dropping on every place I went, total km counting up fast. Title: "MY 2026 ON THE MAP".
2. 3-14 s: my trips in date order, the 5 longest if I have more. For each one the camera flies there, the place name types itself into a search bar at the top with the month on the right, footprints walk along the road from my city to the place, and a red pin drops when they arrive. If I flew, a small plane draws a dashed line for that part. A card at the bottom keeps counting my km.
3. 14-17 s: zoom in on my farthest place with one big pin and "km from home".
4. 17-21 s: pull back to the whole country, seen flat from above, with all my routes, pins and place names, number of trips and total km. Hold it still for 2 seconds so I can screenshot it.

THE MAP (it must look like a real maps app, not lines on an empty background)
- Use real map data: coastline, rivers, lakes, city areas, roads and city names. If I attached a map file, use that. If not, get the free Natural Earth 1:10m data, directly or from a pip or npm package. If you can't get any, tell me instead of drawing a fake map.
- Soft dark mode: slate blue land, darker blue sea, grey highways, thin blue rivers, small light grey city names. Not black. Routes and km in bright sky blue, pins in red.
- Tilt the map a little, like navigation view, so far things look smaller.
- Routes follow the roads. My GPS points decide the route; for typed trips, find the shortest way along the roads in the map data.
- Footprints: bare feet with toes, left and right in turn, on both sides of the road, pointing the way I walked, big enough to read as feet on a phone. The newest ones are brightest. They stay fixed to the ground when the camera moves.
- Don't draw country or state borders.
- The search bar and km card are dark rounded cards. Keep all text between 250 px from the top and 350 px from the bottom, and never let a card hide a route or pin.
- Smooth camera: slow start, slow stop, no jumps.

BEFORE YOU GIVE IT TO ME
- Save one frame from each part and each trip and look at them. Fix any text that is cut, overlapping or too small, and any line that shows my home or work.
- Then tell me in 5 short lines: total km, trips, farthest place, most visited place (not home or work), longest day. If some months are missing in the file, say which ones. Never guess a number.

MY TRIPS (OPTIONAL: leave this empty if the file has the full year)
- If the file covers 2026, ignore this part and never ask me for trips.
- If there is no file, or it holds only a few weeks, use the trips below in place of the file: road distance both ways, straight-line distance for flights, and skip most visited place and longest day.
- If there is no year data and no trip below, don't make up trips. Tell me in one line to write them here.
My trips, one per line (from city, to city, month, road or flight):
```

## 4. File nahi hai ya data kam hai?
File mein poora 2026 hai to trips likhne ki zaroorat nahi, last line khaali chhod do. File nahi hai, ya usme sirf kuch hafte hain, to prompt ki aakhri line ke neeche apni trips likho (sirf shehar ka naam, ghar ka pata nahi):

```text
Pune to Goa, August, road
Pune to Delhi, October, flight
```

## 5. Dhyan rakho
- **File private hai:** isme tumhare ghar aur roz ke raaste hote hain. Ise kisi ko mat bhejna aur public jagah upload mat karna.
- **Post karne se pehle:** video poora dekho ki usme ghar ya office to nahi dikh raha.
- **Reel wala 3D map:** wo maine alag se banaya hai. Prompt se banne wala video thoda alag dikhega.
