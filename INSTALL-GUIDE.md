# 🏏 Cricket VR – Install Guide (Hinglish)

## 1. GitHub Pages pe daalo (sirf ek baar)
1. github.com → **New repository** → naam `cricket-vr-game` → **Public**.
2. **Add file → Upload files** → is folder ki SAARI files drag karo → **Commit**.
3. **Settings → Pages → Branch: main / (root) → Save**.
4. 1-2 min baad link: `https://AAPKANAAM.github.io/cricket-vr-game/`

## 2. TV pe
- Android TV / Google TV ke Chrome (ya Puffin) me `.../tv-display-pwa.html` kholo.
- Menu → **Install app** (ya page ka "⬇️ Install App" button).
- Smart TV browser PWA install na kare to bas link kholke Fullscreen dabao, ya laptop + HDMI.

## 3. Phone pe (bat)
- **Android (Chrome):** `.../phone-controller-pwa.html` kholo → "⬇️ Install App".
- **iPhone (Safari):** link kholo → Share → **Add to Home Screen**.
- "▶ Connect & Start" dabao → motion permission **Allow**.

## 4. Khelna
1. TV pe QR dikhega → phone se scan karo (ya installed app me room code likho).
2. Phone ko batting position me pakdo → **Calibrate Bat**.
3. Ball aaye → phone ko tez swing karo. Power > 80% = SIX!
4. 10 wicket pe game over → phone pe "Phir se khelo".

## Zaroori baatein
- Pairing (QR/connect) ke waqt **internet chahiye** (PeerJS server). Uske baad data seedha phone → TV jata hai.
- Game files pehli baar load hone ke baad offline cache me rehti hain.
- Dono device same WiFi pe hone chahiye aisa zaroori nahi, par same WiFi pe latency kam hoti hai.
- Test: TV pe **Space** = swing, **B** = fake connect (bina phone ke).
- Code update karo to `sw-*.js` me `CACHE` ka version badlo (v1 → v2).
- Hit na karna = OUT (aapke spec ke hisaab se). Easy banana ho to `updateBall()` me wicket line badlo.
