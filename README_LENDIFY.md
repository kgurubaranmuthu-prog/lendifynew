# LendifyPortal - Community Rental Marketplace

A complete React web application for peer-to-peer rental within gated communities, built with TypeScript, React Router, Zustand for state management, and TailwindCSS.

## Features Implemented

### 1. Authentication & Onboarding
- Splash screen with Lendify branding
- 3-slide onboarding carousel
- Phone number login with country code selector
- OTP verification with resend functionality
- 3-step verification hub (Identity, Community, Profile)
- Aadhaar e-KYC verification flow
- Community verification with document upload
- Profile creation with avatar and bio

### 2. Item Discovery & Browsing
- Home screen with categories, trending items, and new listings
- Search functionality
- Browse/filter by category and price range
- Sort by relevance, price, or rating
- Item details page with image carousel
- Owner information with verification badges
- Location and availability display
- Reviews and ratings

### 3. Booking & Rental
- Booking request with date selection
- Price breakdown (rental fee, service fee, security deposit)
- Payment confirmation flow
- Booking success screen

### 4. Item Listing (Owner)
- Multi-step item posting wizard
  - Step 1: Details (photos, title, category, description)
  - Step 2: Pricing (daily rate, value, security deposit)
  - Step 3: Availability calendar
- My Listings management view

### 5. Profile & Settings
- User profile with avatar, badges, and ratings
- Tabbed interface for Listings, Rentals, and Reviews
- Settings page with various options
- Logout functionality

### 6. Messaging
- Inbox with conversation list
- Message preview and navigation

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **React Router DOM v6** - Routing
- **Zustand** - State management
- **TailwindCSS** - Styling
- **Lucide React** - Icons
- **React Hook Form + Yup** - Form validation (prepared)

## Design System

### Colors
- Primary: `#34A853` (Fresh Green)
- Secondary: `#FFC107` (Golden Yellow)
- Accent: `#4285F4` (Blue)
- Background: `#F5F5F5` (Light Grey)
- Error: `#D32F2F` (Red)

### Typography
- Font Family: System fonts (Roboto/San Francisco)
- Clean, modern sans-serif design
- Proper hierarchy with bold headings

## Mock Data

The application includes comprehensive dummy data:
- 5 gated communities
- 6 categories (Electronics, Home & Garden, Party Supplies, Travel Gear, Sports, Tools)
- 3 users with verification badges
- 6 rental items with images, pricing, and ratings
- Booking history
- Reviews and messages

## Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── Button.tsx
│   ├── Input.tsx
│   ├── ItemCard.tsx
│   └── Header.tsx
├── pages/           # Application pages
│   ├── Splash.tsx
│   ├── Onboarding.tsx
│   ├── Login.tsx
│   ├── OTPVerification.tsx
│   ├── VerificationHub.tsx
│   ├── Home.tsx
│   ├── Browse.tsx
│   ├── ItemDetails.tsx
│   ├── BookingRequest.tsx
│   ├── PostItem.tsx
│   ├── Profile.tsx
│   ├── Settings.tsx
│   └── Inbox.tsx
├── store/           # State management
│   └── useStore.ts
├── data/            # Mock data
│   └── mockData.ts
└── App.tsx          # Main app with routing
```

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Deployment to IIS

### Prerequisites
- Windows Server with IIS installed
- URL Rewrite Module 2.0 for IIS installed

### Steps

1. Build the application:
```bash
npm run build
```

2. The build output will be in the `dist` folder

3. Copy the contents of the `dist` folder to your IIS web directory (e.g., `C:\inetpub\wwwroot\lendify`)

4. The `web.config` file is already included in the build and will handle SPA routing

5. Create a new site in IIS Manager:
   - Right-click Sites → Add Website
   - Site name: Lendify
   - Physical path: Point to your deployment folder
   - Binding: Configure your hostname/port

6. Ensure the Application Pool is set to "No Managed Code"

7. Test the deployment by navigating to your configured URL

### web.config

The included `web.config` file handles:
- Client-side routing for React Router
- Proper MIME types for assets
- URL rewriting to support deep linking

## User Flows Implemented

### Flow 1: Onboarding & Trust Foundation
✓ Splash → Onboarding Carousel → Phone Login → OTP → Verification Hub → Identity/Community/Profile Verification

### Flow 2: Item Discovery (Renter)
✓ Home → Browse/Search → Item Details → Booking Request → Payment → Success

### Flow 3: Listing (Owner)
✓ Post Item (3 steps) → Publish → My Listings

### Flow 4: Profile & Settings
✓ Profile (Listings/Rentals/Reviews tabs) → Settings → Edit/Logout

### Flow 5: Messaging
✓ Inbox → Conversation List

## Demo Credentials

For testing, use any 10-digit phone number. The OTP verification accepts any 6-digit code.

Pre-loaded users in the system:
- Rajesh Kumar: +919876543210
- Priya Sharma: +919876543211
- Amit Patel: +919876543212

## Key Features

1. **Complete Authentication Flow** - Phone OTP, verification hub, profile setup
2. **Beautiful UI** - TailwindCSS with Lendify brand colors, responsive design
3. **Dummy Data** - Realistic mock data for demo purposes
4. **Navigation** - Bottom nav bar, protected routes, breadcrumbs
5. **Reusable Components** - Button, Input, ItemCard, Header components
6. **State Management** - Zustand store with users, items, bookings
7. **IIS Ready** - Includes web.config for Windows deployment

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements (Post-MVP)

- Chat functionality with real-time messaging
- Calendar integration for availability
- Payment gateway integration (Razorpay)
- Push notifications
- Image upload functionality
- Search with filters
- Map integration for location
- Reviews and ratings system
- Digital handshake with photo upload
- Dispute resolution

## License

Private - All rights reserved

## Contact

For questions or support, contact the development team.
