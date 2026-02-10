# Crash Betting Landing Page (Professional Redesign)

I have successfully redesigned the landing page to feature a premium, high-trust betting aesthetic and fixed legacy code issues.

## Features Implemented

### Professional Visuals:
- **Glassmorphism**: Panels have a semi-transparent, blur effect for a modern look.
- **Typography**: Switched to Inter font for clean, legible text.
- **Color Palette**: Dark Navy (#0B0E14) background with Neon Green (#22c55e) accents.

### Realistic Crash Game Simulation:
- **Graph Animation**: A smooth Bezier curve draws as the round progresses.
- **Rocket Animation**: A rocket icon accelerates upwards along the curve.
- **Game Loop**: Simulates exponential growth, crashing at random intervals, and restarting.

### Social Proof:
- **Live Bets Ticker**: A scrolling marquee showing "Recent Winners" with simulated names and amounts to create FOMO.

### Optimized CTA:
- **Button**: Large, glowing "TAP TO CLAIM 50KSH" button.
- **Link**: Redirects to https://boompesa.com.

### Compliance:
- Fixed Next.js Link legacy behavior for better performance and valid HTML.

## How to Run

Open a terminal in the project directory:
```bash
cd c:/Users/user/OneDrive/Desktop/vetting
```

Start the development server:
```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Code Highlights

- `src/app/page.tsx`: Contains the advanced game simulation logic and new layout.
- `src/app/globals.css`: Custom animations (rocket-fly, animate-dash) and glassmorphism utilities.

---

# Mobile Gambling Pre-lander

I have built the high-performance, single-file pre-lander at `public/prelander.html`.

## Features

### Mobile-First Design:
- Dark theme (#111827) with large, thumb-friendly buttons.
- Optimized for low-end devices (no external libraries, inline CSS/JS).

### Conversion Flow (Sheng + English):
1. **Step 1**: "Usipitwe na Bonus! Je, uko 18+?" (18+ Check).
2. **Step 2**: "Tunacheki location yako... Uko Kenya?" (Geo Check).
3. **Step 3 (CTA)**: "CONGRATULATIONS! UMEQUALIFY!" with a customized Countdown Timer (5:00).

### Social Proof:
- "12,403 Wakenya online saa hii" badge.
- Trust signals: "Malipo chapchap (M-Pesa)", "Hakuna deposit first".

### Redirect:
- Clicking "CLAIM BONUS YAKO HAPA" redirects to https://boompesa.com.

## How to View
Ensure the dev server is running (`npm run dev`).
Open: http://localhost:3000/prelander.html

## Deployment
This is a standalone HTML file. You can deploy it by:
- Using the existing Next.js deployment (it's in `public/`).
- Or simply uploading `public/prelander.html` to any static hosting service (S3, Netlify, etc.).

---

# Simple High-Converting Landing Page

I have also built the simple, single-CTA landing page at `public/simple_lander.html`.

## Features

### Clean & Professional:
- Dark gradient background for a modern, trustworthy feel.
- Centered content focus with no distractions.

### Conversion Elements:
- **Headline**: "Get Your Free 50 Ksh".
- **CTA**: "Claim Bonus Now" (High contrast Green with pulse animation).
- **Trust**: "18+ Only" and "Instant withdrawal via M-PESA".

## How to View
Ensure the dev server is running (`npm run dev`).
Open: http://localhost:3000/simple_lander.html

## Deployment
This is also a standalone HTML file. Deploy by uploading `public/simple_lander.html` to any host.

---

# Sporty Green Betting Lander

I have added the "Betika-inspired" sporty landing page at `public/sporty_lander.html`.

## Features

### Sporty Aesthetics:
- **Colors**: Deep Forest Green (#022c22) to Neon Lime gradients.
- **Typography**: Roboto Condensed for that bold, athletic look.
- **Visuals**: Rising graph lines and floating particles to suggest winning and action.

### Content:
- **Headline**: "GET YOUR FREE 50 KSH" (Uppercase, Italic).
- **Subheadline**: "Up to 5 Million Ksh to be won".
- **CTA**: "CLAIM BONUS NOW" with a shiny sheen animation.

## How to View
Ensure the dev server is running (`npm run dev`).
Open: http://localhost:3000/sporty_lander.html

## Deployment
Deploy by uploading `public/sporty_lander.html` to any host.
