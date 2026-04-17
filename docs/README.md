# 🌱 ZeroBite - Zero Hunger, Every Bite Matters

**A production-ready social impact application** dedicated to reducing food waste and distributing food fairly using AI, real location data, and smart systems.

---

## 🎯 Vision

ZeroBite connects communities to reduce food hunger waste by providing:
- **Fair eligibility assessment** using AI and rule-based systems
- **Real-time location-based food finder** with maps and navigation
- **Smart QR code system** for fraud prevention
- **Admin dashboard** for monitoring and managing operations

---

## 📋 Table of Contents

- [Architecture Overview](#architecture-overview)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Mobile App](#mobile-app)
- [Admin Dashboard](#admin-dashboard)
- [Backend API](#backend-api)
- [Database Schema](#database-schema)
- [Eligibility System](#eligibility-system)
- [Deployment](#deployment)
- [Contributing](#contributing)

---

## 🏗️ Architecture Overview

ZeroBite follows a **three-tier architecture**:

```
┌─────────────────────────────────────────────────────┐
│     Mobile App (React Native Expo)                  │
│     - User Authentication                           │
│     - Location-based Finder                         │
│     - Eligibility System                            │
│     - QR Code Generation/Scanning                   │
│     - AI Chatbot                                    │
└──────────────────┬──────────────────────────────────┘
                   │  HTTP/HTTPS
                   │
┌──────────────────▼──────────────────────────────────┐
│     Backend (Convex)                                │
│     - Queries (Location, Food, User)                │
│     - Mutations (Claims, Eligibility Updates)       │
│     - Authentication                                │
│     - Real-time Subscriptions                       │
└──────────────────┬──────────────────────────────────┘
                   │
         ┌─────────┴──────────┐
         │                    │
┌────────▼──────────┐  ┌──────▼─────────┐
│  Database        │  │  Admin Dashboard│
│  - Users         │  │  (React Web)    │
│  - Foods         │  │  - User Mgmt    │
│  - Claims        │  │  - Food Mgmt    │
│  - Eligibility   │  │  - Analytics    │
└──────────────────┘  └─────────────────┘
```

---

## 📁 Project Structure

```
ZeroBite/
├── mobile/                          # React Native Expo App
│   ├── src/
│   │   ├── screens/                # Screen components
│   │   │   ├── LoginScreen.tsx
│   │   │   ├── RegisterScreen.tsx
│   │   │   ├── InputDataScreen.tsx
│   │   │   ├── EligibilityResultScreen.tsx
│   │   │   ├── HomeScreen.tsx
│   │   │   ├── NearbyMapScreen.tsx
│   │   │   ├── FoodDetailScreen.tsx
│   │   │   ├── QRCodeScreen.tsx
│   │   │   ├── HistoryScreen.tsx
│   │   │   └── ChatScreen.tsx
│   │   ├── components/              # Reusable components
│   │   │   ├── Button.tsx
│   │   │   ├── FoodCard.tsx
│   │   │   ├── StatusBadge.tsx
│   │   │   └── InputField.tsx
│   │   ├── services/                # Business logic
│   │   │   └── locationService.ts
│   │   ├── utils/                   # Utilities
│   │   │   ├── theme.ts
│   │   │   └── eligibilitySystem.ts
│   │   ├── context/                 # Context providers
│   │   │   └── AuthContext.tsx
│   │   └── navigation/              # Navigation setup
│   │       └── RootNavigator.tsx
│   ├── app.json                     # Expo config
│   ├── package.json
│   └── App.tsx
│
├── admin/                           # React Admin Dashboard
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Dashboard.tsx
│   │   │   ├── UserManagement.tsx
│   │   │   ├── FoodManagement.tsx
│   │   │   └── Analytics.tsx
│   │   ├── components/
│   │   │   ├── Sidebar.tsx
│   │   │   └── StatusBadge.tsx
│   │   └── App.tsx
│   ├── vite.config.ts
│   └── package.json
│
├── backend/                         # Convex Backend
│   ├── convex/
│   │   ├── schema.ts               # Database schema
│   │   ├── users.ts                # User queries/mutations
│   │   ├── location.ts             # Location queries
│   │   └── claims.ts               # Claims queries/mutations
│   └── package.json
│
├── data/                           # Mock database & Manado locations
│   ├── mock-database.json
│   └── manado-locations.json
│
└── docs/                           # Documentation
    └── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 16+ and **npm** / **yarn**
- **Expo CLI**: `npm install -g expo-cli`
- **Git**
- **Convex account** (for backend)
- **Google Maps API key** (for location features)

### Installation

#### 1. Clone & Setup

```bash
# Clone the repository
git clone <repo-url>
cd ZeroBite

# Install dependencies for mobile app
cd mobile
npm install

# Install dependencies for admin dashboard
cd ../admin
npm install

# Install dependencies for backend
cd ../backend
npm install
cd ..
```

#### 2. Environment Setup

Create `.env.local` files:

**Mobile (`mobile/.env.local`)**:
```
EXPO_PUBLIC_CONVEX_URL=<your-convex-url>
EXPO_PUBLIC_GOOGLE_MAPS_API_KEY=<your-google-maps-key>
EXPO_PUBLIC_OPENAI_API_KEY=<your-openai-key>
```

**Admin (`admin/.env.local`)**:
```
VITE_CONVEX_URL=<your-convex-url>
```

#### 3. Run Locally

**Mobile App**:
```bash
cd mobile
npm start
# Press 'a' for Android or 'i' for iOS
```

**Admin Dashboard**:
```bash
cd admin
npm run dev
# Opens on http://localhost:3000
```

**Backend** (Convex):
```bash
cd backend
npm run dev
# Follow Convex CLI prompts
```

---

## ✨ Features

### 📱 Mobile App Features

#### 1. **Smart Eligibility System**
- **Hybrid approach**: Rule-based (primary) + AI scoring (support)
- **Inputs**: Income, dependents, employment status, location, claim history
- **Outputs**: Eligible | Limited Access | Not Eligible
- **Human-friendly explanations** for each result

#### 2. **Location-Based Finder**
- Real-time GPS location tracking
- Interactive map with restaurant/supermarket markers
- List view with distance calculations
- Filter by discount percentage (25%, 50%, 75%)
- Free food indicators

#### 3. **Food Claim System**
- View food details (location, phone, address)
- Generate unique QR codes for claims
- 24-hour expiration for anti-abuse
- Real-time status tracking

#### 4. **Authentication**
- User registration & login
- Profile management
- Session persistence

#### 5. **History & Analytics**
- Track claimed food
- View discount usage
- Statistics dashboard

#### 6. **AI Chatbot**
- Answer food assistance questions
- Recommend nearby locations
- Provide usage guidance
- Suggest cheap food options

### 🖥️ Admin Dashboard Features

1. **User Management**
   - View all users
   - Filter by eligibility status
   - Review user details
   - Override eligibility decisions

2. **Food Management**
   - Add/edit/delete food locations
   - Set discount percentages
   - Mark free food availability
   - Update location information

3. **Claim Monitoring**
   - Track all claims in real-time
   - Monitor claim status (pending/completed/expired)
   - Detect abuse patterns
   - Generate reports

4. **Analytics Dashboard**
   - Total users & active users
   - Food distribution statistics
   - Claim trends over time
   - Eligibility distribution charts
   - High-need areas identification

---

## 🛠️ Technology Stack

### Frontend
- **React Native 0.73** - Native mobile development
- **Expo 50** - Managed React Native platform
- **React Navigation 6** - Navigation & routing
- **TypeScript** - Type safety

### Maps & Location
- **react-native-maps** - MapView component
- **react-native-geolocation-service** - GPS location
- **Google Maps Places API** - Location search

### UI & Styling
- **expo-linear-gradient** - Gradient backgrounds
- **Flexbox** - Responsive layouts
- **Custom theme system** - Consistent branding

### Backend
- **Convex** - Backend platform
- **TypeScript** - Type-safe backend

### Admin Dashboard
- **React 18** - Admin UI
- **Vite** - Build tool
- **Recharts** - Data visualization
- **Tailwind CSS** - Styling
- **Lucide Icons** - Icon library

### Database
- **JSON** (mock) - Development data
- **Convex Database** - Production data

### AI & Integrations
- **OpenAI API** - Chatbot (optional)

---

## 📱 Mobile App

### Screens & User Flow

```
Onboarding
    ↓
Login → Register
    ↓
Input Data (Income, Dependents, Employment)
    ↓
Eligibility Result (with AI scoring explanation)
    ↓
Home Dashboard
    ├── Find Food → NearbyMap
    │   ├── Map View
    │   └── List View
    │       ↓
    │       Food Detail
    │       ↓
    │       Claim Food → QR Code
    ├── AI Chat
    ├── History
    │   └── Track claims & usage
    └── Profile & Settings
```

### Key Components

**Button.tsx** - Primary/Secondary buttons
```tsx
<Button 
  title="Claim Food"
  onPress={handleClaim}
  variant="primary"
  size="medium"
/>
```

**FoodCard.tsx** - Food listing card
```tsx
<FoodCard
  id="rest_001"
  name="Restaurant Name"
  discount={50}
  freeFood={true}
  distance="2.5km away"
  onPress={handlePress}
/>
```

**StatusBadge.tsx** - Eligibility status
```tsx
<StatusBadge status="Eligible" size="medium" />
```

---

## 🖥️ Admin Dashboard

### Pages

1. **Dashboard** - Overview & quick statistics
2. **User Management** - Filter & review users
3. **Food Management** - CRUD operations for locations
4. **Analytics** - Charts, trends, and reports

### Accessing Admin

```
Admin URL: http://localhost:3000
```

### Sample Admin Credentials
```
Email: admin@zerobite.com
Password: admin123
```

---

## 🧠 Eligibility System

### Rule-Based Scoring (70% weight)

| Rule | Points | Condition |
|------|--------|-----------|
| Income | 40 | Below threshold |
| Employment | 30 | Unemployed/Part-time |
| Dependents | 30 | 3+ dependents |
| Claim History | 5 | No abuse detected |
| **Total** | **100** | |

### AI Scoring (30% weight)

- Income-to-dependent ratio adjustment
- Location-based cost of living factor
- Employment stability scoring
- Seasonal adjustments

### Eligibility Thresholds

- **Eligible**: Score ≥ 70
- **Limited Access**: Score 40-69
- **Not Eligible**: Score < 40

### Example Calculation

```
User: John, Income 1.5M IDR, 2 dependents, unemployed

Rule-Based:
- Income < 3M: +40
- Unemployed: +30
- 2 dependents: +20
- No abuse: +5
= 95 points

AI Scoring:
- Low income per dependent: +10
= 105 points (capped at 100)

Final Score:
(95 × 0.7) + (100 × 0.3) = 66.5 + 30 = 96.5 → 97

Result: ELIGIBLE
```

---

## 📍 Manado Location Data

### Real Restaurants (6)
1. **Dabu Dabu Lemong** - Traditional North Sulawesi cuisine
2. **Raja Oci Restaurant** - Seafood specialties
3. **City Extra Seafood** - Premium dining
4. **Raja Sate BBQ & Asian** - Grilled meats
5. **Wisata Bahari Restaurant** - Beachfront dining
6. **Wahaha Seafood & Chinese** - Chinese seafood

### Real Supermarkets (5)
1. **Jumbo Pasar Swalayan** - Traditional supermarket
2. **Golden Supermarket** - Quality groceries
3. **Gelael Signature** - Premium chain
4. **FreshMart Bahu Mall** - Organic produce
5. **True Farm Manado** - Local farm products

---

## 💾 Database Schema

### Users Collection
```typescript
interface User {
  id: string;
  email: string;
  name: string;
  phone: string;
  income: number;
  dependents: number;
  employmentStatus: 'employed' | 'unemployed' | 'part-time' | 'self-employed';
  location: string;
  latitude: number;
  longitude: number;
  eligibilityStatus: 'Eligible' | 'Limited Access' | 'Not Eligible';
  eligibilityScore: number;
  claimCount: number;
  totalFoodClaimed: number;
  createdAt: string;
  lastUpdated: string;
}
```

### Foods Collection
```typescript
interface Food {
  id: string;
  name: string;
  category: 'Restaurant' | 'Supermarket';
  latitude: number;
  longitude: number;
  address: string;
  phone: string;
  discount: 25 | 50 | 75;
  freeFood: boolean;
  description: string;
  imageUrl: string;
  createdAt: string;
  updatedAt: string;
}
```

### Claims Collection
```typescript
interface Claim {
  id: string;
  userId: string;
  foodId: string;
  foodName: string;
  discount: number;
  isFreeFood: boolean;
  qrCode: string;
  status: 'pending' | 'completed' | 'expired' | 'cancelled';
  claimDate: string;
  completedDate?: string;
  expiresAt: string;
}
```

---

## 🔌 Backend API (Convex)

### Queries

**Location Queries**
```typescript
getNearbyFoods(latitude, longitude, maxDistance) → Food[]
getDiscountFoods(minDiscount) → Food[]
getFreeFoods() → Food[]
getFoodById(foodId) → Food
```

**User Queries**
```typescript
getUserByEmail(email) → User
getUserById(userId) → User
getUsersByLocation(location) → User[]
getUserEligibilityHistory(userId) → EligibilityLog[]
```

**Claim Queries**
```typescript
getUserClaims(userId) → Claim[]
getClaimsByStatus(status) → Claim[]
getClaimByQRCode(qrCode) → Claim
getClaimStatistics() → Statistics
```

### Mutations

**User Mutations**
```typescript
createUser(userData) → userId
updateUserEligibility(userId, status, score) → boolean
updateUserLocation(userId, latitude, longitude) → boolean
```

**Claim Mutations**
```typescript
claimFood(userId, foodId, foodName, discount) → { claimId, qrCode }
verifyClaim(qrCode) → { success, foodName, discount }
cancelClaim(claimId) → boolean
```

---

## 🚀 Deployment

### Mobile App Deployment

**iOS (App Store)**:
```bash
cd mobile
eas build --platform ios
eas submit --platform ios
```

**Android (Google Play)**:
```bash
cd mobile
eas build --platform android
eas submit --platform android
```

### Admin Dashboard Deployment

**Vercel** (Recommended):
```bash
cd admin
npm run build
vercel deploy
```

### Backend Deployment

**Convex**:
```bash
cd backend
convex push production
```

---

## 🔐 Security Features

1. **Authentication**: User session management via AsyncStorage
2. **QR Codes**: Unique, time-limited (24hrs) codes prevent fraud
3. **Eligibility Verification**: AI + rule-based dual system
4. **Claim Tracking**: Complete audit trail for all claims
5. **Role-Based Access**: Admin dashboard with auth
6. **Location Privacy**: GPS data not stored permanently

---

## 📊 Performance Targets

- **Mobile App**: <3 second startup
- **Map Rendering**: <500ms with 20+ markers
- **API Response**: <200ms for location queries
- **QR Generation**: Instant
- **Eligibility Calculation**: <100ms

---

## 🤝 Contributing

We welcome contributions! Please:

1. Fork the repository
2. Create a feature branch
3. Follow TypeScript best practices
4. Test your changes
5. Submit a pull request

---

## 📄 License

MIT License - See LICENSE file for details

---

## 🙏 Acknowledgments

- Inspired by food security initiatives globally
- Built with Convex, React Native, and Expo
- Manado community for location data

---

## 📞 Support

For issues, questions, or suggestions:
- **Email**: support@zerobite.com
- **GitHub Issues**: Create an issue
- **Discord**: [Join our community]

---

**Made with ❤️ to reduce hunger and food waste.**

**Zero Hunger, Every Bite Matters.** 🌱
