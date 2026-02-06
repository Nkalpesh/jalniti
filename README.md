# JalNiti - Groundwater Solvency Platform

**Turn invisible groundwater into a visible wallet.**

JalNiti is a farmer-centric groundwater solvency and crop advisory platform that helps Indian farmers make informed decisions BEFORE sowing by making invisible groundwater visible and understandable.

## 🎯 Product Vision

Indian farmers extract groundwater blindly, knowing borewell depth but not aquifer recharge, storage, or sustainability. This leads to crop failure, borewell collapse, and debt.

JalNiti solves this by turning groundwater into a decision-ready "water budget" using:
- Land records (Bhulekh)
- Soil & aquifer data (Bhukosh / GSI)
- Groundwater trends (CGWB / GRACE)
- Terrain & slope (NASA DEM)
- Weather (IMD / OpenWeather)
- Crop water demand (FAO-56)

## 🎨 Design Philosophy

**"Guide, don't overwhelm."**

The frontend is NOT a dashboard—it's a **DECISION GUIDANCE SYSTEM**:
- Show answers, not raw data
- Every output must answer "What should I do?"
- Use color + icons before text
- Always explain WHY a decision is made
- Reduce cognitive load
- Mobile-first PWA

## 🚀 Tech Stack

- **Framework:** Next.js 14+ (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Architecture:** Component-based, PWA-ready

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📱 Features

### Single Guided Flow (Not Multiple Pages)

1. **Hero / Context Setting** - Explains what JalNiti does
2. **Farm Onboarding** - Village, pincode, land size input
3. **Verification Status** - Shows backend intelligence at work
4. **Water Findings** - What's under your land
5. **Water Wallet** - Core budget visualization
6. **Insolvency Explanation** - Why a crop may fail
7. **Smart-Swap** - Better crop options with profit-per-drop
8. **Sowing Advisory** - Best sowing dates based on weather
9. **Micro-Education** - How JalNiti works (collapsible)

## 🎨 Brand Colors

- **Primary Navy:** `#0F2A44` (authority, policy)
- **Agriculture Green:** `#8BCF9E` (farmer, crops)
- **Water Blue Accent:** `#2FA4FF` (active water)
- **Warning Red:** `#E5533D` (risk, insolvency)
- **Dark Background:** `#070B16` - `#0B1020`

## 👥 Target Users

1. **Primary:** Small & marginal farmers
   - Low digital literacy
   - Hindi-first
   - Mobile-only
   - Decision-oriented

2. **Secondary:** Educated users
   - Agriculture officers
   - Hackathon judges
   - NGO / policy stakeholders

## 🚫 What's NOT Included

- Login / Signup
- Chatbot
- Profiles
- Social features
- Complex graphs
- Multiple navigation pages

This is a **decision tool**, not a SaaS dashboard.

## 📂 Project Structure

```
jalniti/
├── app/
│   ├── globals.css          # Global styles & Tailwind config
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx             # Main flow orchestrator
├── components/
│   ├── ui/                  # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   └── StatusBadge.tsx
│   └── sections/            # Feature sections
│       ├── Hero.tsx
│       ├── FarmOnboarding.tsx
│       ├── VerificationStatus.tsx
│       ├── WaterFindings.tsx
│       ├── WaterWallet.tsx
│       ├── InsolvencyExplanation.tsx
│       ├── SmartSwap.tsx
│       ├── SowingAdvisory.tsx
│       └── MicroEducation.tsx
├── public/
│   └── manifest.json        # PWA manifest
└── package.json
```

## 🔧 Development

### Adding New Sections

1. Create component in `components/sections/`
2. Add step type to `FlowStep` in `app/page.tsx`
3. Add case in switch statement
4. Connect navigation buttons

### Styling Guidelines

- Use Tailwind utility classes
- Follow color system from `tailwind.config.ts`
- Use component classes from `globals.css`
- Ensure mobile-first responsive design
- Maintain high contrast for readability

## 📝 Notes

- All data is currently mocked for demonstration
- In production, replace mock data with API calls
- PWA icons need to be added to `/public/`
- Hindi translations can be added via i18n library

## 🎯 Success Criteria

Every screen must answer at least one of:
- How much water do I have?
- What crop should I plant?
- Why is this risky?
- What should I do instead?

## 📄 License

This project is built for public-sector agriculture and climate-tech use.

---

**Built with care for Indian farmers.** 🌾💧
