# LendifyPortal - User Journey Map

## Visual Flow Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                     LENDIFY USER JOURNEY                        │
└─────────────────────────────────────────────────────────────────┘

┌─────────────┐
│   SPLASH    │  Lendify logo + tagline (2 seconds)
└──────┬──────┘
       │
       v
┌─────────────┐
│ ONBOARDING  │  3 slides: Welcome → Security → Earning
│  CAROUSEL   │  [Skip] or [Continue] buttons
└──────┬──────┘
       │
       v
┌─────────────┐
│    LOGIN    │  Enter 10-digit phone number
│  (PHONE)    │  Country code: +91 (India)
└──────┬──────┘
       │
       v
┌─────────────┐
│     OTP     │  Enter 6-digit code
│ VERIFICATION│  30-second resend timer
└──────┬──────┘
       │
       v
┌─────────────────────────────────────────────────────────────┐
│              3-STEP VERIFICATION HUB                        │
│                                                             │
│  ┌──────────────────┐  ┌──────────────────┐  ┌─────────┐  │
│  │  1. IDENTITY     │  │  2. COMMUNITY    │  │ 3. PRO- │  │
│  │  (Aadhaar KYC)   │  │  (Residence)     │  │  FILE   │  │
│  │  ✓ Completed     │  │  [Verify]        │  │ [Create]│  │
│  └──────────────────┘  └──────────────────┘  └─────────┘  │
└─────────────────────────────────────────────────────────────┘
       │
       │ (All steps completed)
       │
       v
┌─────────────────────────────────────────────────────────────┐
│                      HOME SCREEN                            │
│                                                             │
│  Welcome back, [User Name]!                                 │
│  📍 [Community Name]                                        │
│                                                             │
│  🔍 [Search Bar]                                            │
│                                                             │
│  📦 CATEGORIES                                              │
│  [Electronics] [Home] [Party] [Travel] [Sports] [Tools]    │
│                                                             │
│  🔥 TRENDING NEAR YOU                                       │
│  [Item 1] [Item 2] [Item 3] →→→                           │
│                                                             │
│  ✨ NEW LISTINGS                                            │
│  [Item A] [Item B]                                          │
│  [Item C] [Item D]                                          │
│                                                             │
│  [🏠 Home] [🔍 Browse] [➕ Post] [💬 Inbox] [👤 Profile]  │
└─────────────────────────────────────────────────────────────┘

       ┌────────────┬───────────────┬──────────────┬─────────────┐
       │            │               │              │             │
       v            v               v              v             v
  ┌────────┐  ┌────────┐     ┌──────────┐   ┌────────┐   ┌─────────┐
  │ BROWSE │  │ SEARCH │     │ POST     │   │ INBOX  │   │ PROFILE │
  │ ITEMS  │  │ FILTER │     │ ITEM     │   │ CHAT   │   │ VIEW    │
  └───┬────┘  └───┬────┘     └────┬─────┘   └────────┘   └────┬────┘
      │           │               │                            │
      v           v               │                            v
  ┌────────────────┐              │                       ┌──────────┐
  │  ITEM DETAILS  │              │                       │ SETTINGS │
  │                │              │                       └──────────┘
  │  Images        │              │
  │  Description   │              │
  │  Owner Info    │              │
  │  Reviews       │              │
  │  [Request Book]│              │
  └───────┬────────┘              │
          │                       │
          v                       v
  ┌──────────────┐        ┌──────────────────┐
  │   BOOKING    │        │  ITEM WIZARD     │
  │   REQUEST    │        │                  │
  │              │        │  Step 1: Details │
  │  Select Dates│        │  Step 2: Pricing │
  │  See Pricing │        │  Step 3: Avail.  │
  │  [Confirm]   │        │  [Publish]       │
  └──────┬───────┘        └──────────────────┘
         │
         v
  ┌──────────────┐
  │   PAYMENT    │
  │   SUCCESS    │
  │              │
  │  ✅ Booked   │
  │  [View Msgs] │
  └──────────────┘
```

## Detailed Flow Breakdowns

### 🔐 Authentication Flow (First Time User)
```
Start → Splash (2s) → Onboarding (3 slides) → Phone Login → OTP
→ Verification Hub → Complete 3 Steps → Home
```

### 🔐 Authentication Flow (Returning User)
```
Start → Splash (2s) → Onboarding → Phone Login → OTP → Home
```

### 🛒 Renter Flow (Booking an Item)
```
Home → Browse/Search → Item Details → Request to Book
→ Select Dates → Confirm Payment → Success
```

### 📝 Owner Flow (Listing an Item)
```
Home → Post Item → Step 1: Details (photos, title, category, desc)
→ Step 2: Pricing (daily rate, value, deposit)
→ Step 3: Availability (calendar)
→ Publish → My Listings
```

### 👤 Profile Management Flow
```
Profile Tab → View Listings/Rentals/Reviews
→ Settings → Edit Profile / Payment / Notifications / Logout
```

## Screen-by-Screen Journey

### 1️⃣ SPLASH SCREEN
**Duration**: 2 seconds
**Elements**:
- Lendify logo (centered)
- Tagline: "Share More, Own Less"
- Gradient background (green to blue)

**Next**: Auto-navigates to Onboarding

---

### 2️⃣ ONBOARDING (3 Slides)
**Slide 1**: Welcome to Lendify!
- Image: Neighbors sharing items
- Text: Rent from trusted neighbors

**Slide 2**: A Secure Way to Share
- Image: Shield with community
- Text: 3-step verification process

**Slide 3**: Earn from Your Assets
- Image: Items with price tags
- Text: Turn idle belongings into income

**Actions**: Continue or Skip

---

### 3️⃣ PHONE LOGIN
**Input**: 10-digit mobile number
**Country**: +91 (India)
**Validation**: Must be 10 digits
**Terms**: Links to T&C and Privacy Policy

---

### 4️⃣ OTP VERIFICATION
**Input**: 6 boxes for OTP
**Timer**: 30-second countdown
**Features**:
- Auto-advance between boxes
- Resend OTP after countdown
- Verify & Proceed button

---

### 5️⃣ VERIFICATION HUB
**Step 1**: Identity Verification (Aadhaar)
- Status: Pending → Completed
- Action: Verify Identity button

**Step 2**: Community Verification
- Status: Pending → In Review → Completed
- Action: Manage Document button

**Step 3**: Profile Creation
- Status: Pending → Completed
- Action: Create Profile button

**Complete**: All 3 steps → Get Started button appears

---

### 6️⃣ HOME SCREEN
**Header**:
- Welcome message
- Community location
- Search bar
- Notifications icon

**Content**:
- Categories (6 icons)
- Trending Near You (horizontal scroll)
- New Listings (grid layout)

**Bottom Nav**: Home | Browse | Post | Inbox | Profile

---

### 7️⃣ ITEM DETAILS
**Content**:
- Image carousel with dots
- Item title and daily price
- Owner card with badges
- Description (expandable)
- Location (community)
- Reviews and ratings

**Action**: Request to Book (sticky bottom button)

---

### 8️⃣ BOOKING REQUEST
**Inputs**:
- Start date picker
- End date picker
- Optional message

**Display**:
- Item summary
- Price breakdown
  - Rental fee (days × price)
  - Service fee (10%)
  - Security deposit
  - Total payable

**Action**: Confirm & Send Request

---

### 9️⃣ POST ITEM WIZARD

**Step 1: Details**
- Upload photos (up to 5)
- Item title
- Category dropdown
- Description textarea

**Step 2: Pricing**
- Daily rental price
- Item's approximate value
- Security deposit

**Step 3: Availability**
- Calendar view
- Block unavailable dates

**Publish**: Creates listing

---

### 🔟 PROFILE SCREEN
**Header**:
- Avatar, name, community
- Verification badges
- Rating and reviews
- Settings icon

**Tabs**:
1. My Listings (items you're renting out)
2. My Rentals (items you've rented)
3. Reviews (received from others)

---

## Navigation Patterns

### Bottom Tab Bar (Always Visible)
```
┌──────┬────────┬────────┬────────┬─────────┐
│ 🏠   │   🔍   │   ➕   │   💬   │   👤    │
│ Home │ Browse │  Post  │  Inbox │ Profile │
└──────┴────────┴────────┴────────┴─────────┘
```

### Back Navigation
- All detail pages have ← Back button
- Settings and sub-pages have ← Back
- Maintains navigation stack

### Protected Routes
- All main app routes require authentication
- Unauthenticated users → Login page
- Session persists until logout

## User Interactions

### Primary Actions (Green Buttons)
- Continue (onboarding)
- Verify & Proceed (OTP)
- Complete Profile
- Request to Book
- Confirm & Send Request
- Publish Listing

### Secondary Actions (Outline/Text)
- Skip (onboarding)
- Resend OTP
- View Profile
- Back buttons
- Tab switching

### Navigation Actions (Bottom Bar)
- Switch between main sections
- Active tab highlighted in green

## State Transitions

### User Verification States
```
New User → Phone Verified → Identity Pending → Community Pending
→ Profile Pending → Fully Verified
```

### Item States
```
Draft → Active → Rented Out → Returned → Available
```

### Booking States
```
Pending → Confirmed → Pickup → Rented → Return → Completed
```

## Key Touchpoints

1. **First Impression**: Splash + Onboarding (30 seconds)
2. **Trust Building**: 3-Step Verification (2-5 minutes)
3. **Discovery**: Browse and Search (ongoing)
4. **Transaction**: Booking Flow (2 minutes)
5. **Engagement**: Listings and Profile (ongoing)

## Success Metrics

- ✅ User completes onboarding
- ✅ User completes all 3 verifications
- ✅ User views at least 3 items
- ✅ User completes a booking
- ✅ Owner lists an item
- ✅ User returns to app (session maintained)

This journey map covers all implemented flows in the LendifyPortal MVP!
