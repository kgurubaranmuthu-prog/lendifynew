# LendifyPortal - Quick Start Guide

## 🚀 Get Started in 3 Minutes

### Prerequisites
- Node.js 18+ installed
- A modern web browser

### Step 1: Install Dependencies (1 minute)
```bash
npm install
```

### Step 2: Run Development Server (30 seconds)
```bash
npm run dev
```

The app will open at http://localhost:5173

### Step 3: Explore the Demo (1 minute)

1. **See the splash screen** - Lendify logo with gradient background
2. **View onboarding** - Swipe through 3 slides (or click Skip)
3. **Login** - Enter any 10-digit number (e.g., 9876543210)
4. **Verify OTP** - Enter any 6-digit code (e.g., 123456)
5. **Complete verification**:
   - Click "Verify Identity" (Aadhaar) → Auto-completes
   - Click "Manage Document" (Community) → Select community + upload
   - Click "Create Profile" → Add name and bio
6. **Explore the app**:
   - Browse items on Home screen
   - Click an item to see details
   - Try booking an item
   - Post a new item
   - Check your profile
   - View inbox

## 🎯 Key Demo Features

### Test Users Already Loaded
- Rajesh Kumar (+919876543210)
- Priya Sharma (+919876543211)
- Amit Patel (+919876543212)

### Sample Items Available
- Canon DSLR Camera (₹1,200/day)
- Camping Tent (₹500/day)
- DJ Controller (₹2,500/day)
- DJI Drone (₹1,500/day)
- Ladder (₹300/day)
- Projector (₹800/day)

### Communities Pre-loaded
- Prestige Lakeside Habitat
- Sobha City
- Brigade Meadows
- Purva Venezia
- Mantri Espana

## 📱 Navigation

**Bottom Tab Bar:**
- 🏠 Home - Browse items and categories
- 🔍 Browse - Search and filter items
- ➕ Post Item - List your own items
- 💬 Inbox - View conversations
- 👤 Profile - Your listings and rentals

## 🎨 Design Colors

The app uses the official Lendify color scheme:
- **Green** (#34A853) - Primary actions, verified badges
- **Amber** (#FFC107) - Highlights, ratings
- **Blue** (#4285F4) - Links, secondary actions
- **Grey** (#F5F5F5) - Backgrounds

## 🔧 Available Commands

```bash
# Development server
npm run dev

# Production build
npm run build

# Preview production build
npm run preview

# Type checking
npm run typecheck

# Linting
npm run lint
```

## 📂 Project Structure Quick Reference

```
src/
├── components/       # Reusable UI (Button, Input, ItemCard, Header)
├── pages/           # 19 pages (Splash, Login, Home, etc.)
├── store/           # Zustand state management
├── data/            # Mock data (users, items, bookings)
└── App.tsx          # Main app with routes
```

## 🌐 Production Deployment

### Build for Production
```bash
npm run build
```

Output will be in `dist/` folder with:
- index.html
- web.config (for IIS)
- assets/ (optimized JS and CSS)

### Deploy to IIS
1. Copy `dist/` contents to IIS folder
2. Ensure URL Rewrite Module is installed
3. Configure in IIS Manager
4. Done!

See **DEPLOYMENT.md** for detailed steps.

## 🐛 Troubleshooting

### Build Errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Port Already in Use
```bash
# Vite will automatically try next available port
# Or specify a port:
npm run dev -- --port 3000
```

### Styles Not Loading
```bash
# Rebuild CSS
npm run build
```

## 📚 Documentation Files

- **README_LENDIFY.md** - Full documentation
- **DEPLOYMENT.md** - IIS deployment guide
- **FEATURES.md** - Complete feature list
- **PROJECT_SUMMARY.md** - High-level overview
- **QUICKSTART.md** - This file

## 💡 Tips

1. **Any phone number works** - The OTP is mocked
2. **Any OTP code works** - Enter any 6 digits
3. **Images are from Pexels** - Stock photos, royalty-free
4. **Data persists in memory** - Refresh page to reset
5. **All routes work** - Try direct URLs like `/home` or `/browse`

## 🎭 Demo Script

**Perfect 2-minute demo:**

1. Start at splash screen
2. Skip onboarding → login with 9876543210
3. Enter OTP 123456
4. Complete all 3 verifications quickly
5. Explore home → click DSLR camera
6. Show item details → request booking
7. Select dates → confirm booking
8. Show success screen
9. Navigate to profile → show My Rentals tab
10. Click Post Item → show multi-step wizard

**This shows all major features!**

## 🎯 What to Highlight

- **Trust & Verification** - 3-step process with badges
- **Beautiful UI** - Professional design, real images
- **Complete Flows** - From login to booking to listing
- **Demo Ready** - All dummy data, no backend needed
- **Production Ready** - Optimized build, IIS compatible

## ✅ Success Checklist

- [ ] npm install completed
- [ ] npm run dev works
- [ ] App opens in browser
- [ ] Can login with test number
- [ ] Can complete verification
- [ ] Home screen loads items
- [ ] Can view item details
- [ ] Can create booking
- [ ] Can post new item
- [ ] Can view profile
- [ ] npm run build succeeds
- [ ] dist/ folder created

## 🆘 Need Help?

1. Check **README_LENDIFY.md** for detailed docs
2. Check **DEPLOYMENT.md** for IIS setup
3. Check **FEATURES.md** for what's implemented
4. Check browser console for errors (F12)

## 🎉 You're Ready!

The LendifyPortal is a complete, demo-ready application with all MVP features. Explore, demo, and deploy with confidence!

**Start developing:**
```bash
npm run dev
```

**Build for production:**
```bash
npm run build
```

Happy demoing! 🚀
