# Corevia Travel Planner

**A travel plan shaped by your budget, time and interests.** The interface and the plans are in Turkish.

![Corevia Travel Planner](docs/screenshot.png)

## What it does

- Takes a destination, trip length, budget, travel style and interests
- Asks Google Gemini for a day-by-day plan with places, food, costs and transport
- Runs in the browser, with no backend

## Run it

```bash
git clone https://github.com/Berkedrms/corevia-travel-planner.git
cd corevia-travel-planner
npm install
npm run dev
```

You enter your own Gemini API key in the app. It goes from your browser to Google only and is not stored.

## Türkçe

Hedef, süre, bütçe ve ilgi alanlarına göre Gemini ile gezi planı hazırlayan web uygulaması.

---
Built by [Berke Durmuş](https://github.com/Berkedrms) · React, TypeScript, Vite, Tailwind CSS

Released under the [MIT License](LICENSE).
