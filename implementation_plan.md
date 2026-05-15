# Glow Fit 4.0 – Ultimate AI Fashion & Skincare Platform

A futuristic, AI-powered full-stack web application combining fashion, skincare, weather intelligence, 3D virtual try-on, voice interaction, and personalized recommendations into a single immersive experience.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React + Vite |
| Styling | Vanilla CSS (custom design system) |
| 3D Avatar | Three.js + React Three Fiber |
| Voice | Web Speech API (browser-native) |
| Weather | OpenWeatherMap API (free tier) |
| AI Chat | Gemini API (free) / rule-based fallback |
| Backend | Node.js + Express |
| Database | SQLite (via better-sqlite3) |
| Auth | JWT tokens |
| Image Upload | Multer + Canvas API for skin tone detection |

---

## Proposed Architecture

```
d:\Glow Fit\
├── client/           ← React + Vite frontend
│   ├── src/
│   │   ├── pages/    ← All major pages
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── store/    ← Zustand state management
│   │   └── styles/
│   └── public/
├── server/           ← Express backend
│   ├── routes/
│   ├── models/
│   ├── middleware/
│   └── db/
└── package.json
```

---

## Proposed Changes

### Frontend Pages

#### [NEW] Landing / Home Page
- Hero with floating 3D clothing items
- Animated tagline + CTA
- Feature highlights with micro-animations

#### [NEW] Auth Pages (Register / Login)
- Advanced registration: name, email, password, gender, skin tone, body type, height/weight, lifestyle
- Smooth slide-in animations

#### [NEW] Dashboard (Weather + Season Hub)
- Auto-detect weather via Geolocation + OpenWeatherMap API
- Season detection (based on date/hemisphere)
- Dynamic background themes (snow, leaves, sunlight)
- Outfit + skincare cards based on weather/season

#### [NEW] Occasion Mode Page
- Selector: Wedding / College / Party / Office
- Full UI color + animation change per occasion
- Outfit & skincare recommendations per mode

#### [NEW] Color Palette Matching Page
- Skin-tone based palette suggestions
- Visual palette cards with live preview
- Voice query: "Show warm tones"

#### [NEW] 3D Virtual Try-On Studio
- Three.js humanoid avatar
- Floating clothes orbit animation
- 360° rotation + zoom
- Height/weight sliders
- Image upload → avatar generation
- Voice commands: "Change to black shirt"

#### [NEW] AI Image Analysis Page
- Upload photo → Canvas API extracts dominant color (skin tone)
- Detect face shape / body type (rule-based heuristics)
- Output: fashion + skincare + palette recommendations

#### [NEW] AI Chatbot + Voice Assistant
- Floating chatbot widget
- Speech-to-text via Web Speech API
- Voice feedback (SpeechSynthesis API)
- Glowing mic animation
- Context-aware fashion/skincare responses

#### [NEW] History & Analytics Dashboard
- Saved outfits, skincare routines, selections
- Charts via Chart.js (most worn, trends)
- Personalized insights

#### [NEW] Favorites Section
- Animated heart button
- Grid of saved outfits / skincare / palettes

#### [NEW] Shareable 3D Designs
- Save avatar state
- Generate shareable link (stored in DB)

#### [NEW] Get In Touch Form
- Name, Email, Message
- Animated validation

---

### Backend (Express + SQLite)

#### [NEW] `/server/routes/auth.js`
- POST /register, POST /login, GET /profile

#### [NEW] `/server/routes/recommendations.js`
- GET /weather (proxy to OpenWeatherMap)
- POST /outfit (occasion + season → outfit list)
- POST /skincare (weather + skin tone → routine)

#### [NEW] `/server/routes/history.js`
- GET /history, POST /history, DELETE /history/:id

#### [NEW] `/server/routes/favorites.js`
- GET /favorites, POST /favorites, DELETE /favorites/:id

#### [NEW] `/server/routes/share.js`
- POST /share (generate token), GET /share/:token

#### [NEW] `/server/routes/upload.js`
- POST /upload (Multer + image analysis)

---

## Design System
- **Colors**: Black base (#0a0a0f), Neon Purple (#a855f7), Cyan (#06b6d4), Deep Blue (#1e1b4b)
- **Typography**: Inter + Orbitron (Google Fonts)
- **Effects**: Glassmorphism cards, neon glow borders, anti-gravity floating animations
- **Animations**: CSS keyframes for float, pulse, seasonal transitions

---

## Open Questions

> [!IMPORTANT]
> **Weather API Key**: The app needs an OpenWeatherMap API key for live weather. I'll use a free demo key or fallback to mock data if unavailable. Should I prompt the user to enter their own key in settings?

> [!NOTE]
> **AI Recommendations**: Full AI inference requires a backend ML model or API key (e.g., Gemini). I'll implement smart rule-based recommendations as the engine with optional Gemini API integration for the chatbot. This keeps the app fully functional without API keys.

> [!NOTE]
> **3D Avatar**: True photorealistic try-on requires complex ML (like ViT-VTON). I'll implement a high-quality Three.js humanoid avatar with dynamic clothing switching, which is visually impressive and fully interactive.

---

## Verification Plan

### Automated
- `npm run dev` in both `/client` and `/server`
- Browser subagent to verify all pages render correctly

### Manual
- Test auth flow (register → login → dashboard)
- Test weather detection (allow geolocation)
- Test voice commands in chatbot + search
- Test 3D avatar rotation + outfit switching
- Test image upload → analysis
- Test occasion mode UI switching
- Test favorites + history save/delete
