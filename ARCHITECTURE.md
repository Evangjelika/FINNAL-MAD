# ZeroBite Architecture Documentation

## 🏗️ System Overview

ZeroBite is a three-tier social impact application designed with separation of concerns and modularity in mind.

```
┌─────────────────────────────────────────────┐
│          PRESENTATION LAYER                 │
│  Mobile App (React Native + Expo) & Web UI  │
│  - User Interface                           │
│  - User Interactions                        │
│  - Local State Management                   │
└────────────────────┬──────────────────────┘
                     │ REST/GraphQL API
                     │
┌────────────────────▼──────────────────────┐
│      APPLICATION/BUSINESS LOGIC LAYER     │
│  Convex Backend                            │
│  - Authentication                          │
│  - Eligibility Calculation                 │
│  - Claim Processing                        │
│  - Location Queries                        │
│  - Authorization                           │
└────────────────────┬──────────────────────┘
                     │
┌────────────────────▼──────────────────────┐
│        DATA PERSISTENCE LAYER              │
│  Convex Database (MongoDB-compatible)      │
│  - Users Collection                        │
│  - Foods Collection                        │
│  - Claims Collection                       │
│  - Eligibility Logs Collection             │
└────────────────────────────────────────────┘
```

## 📱 Mobile App Architecture

### Folder Structure

```
mobile/src/
├── screens/               # Screen components
│   ├── AuthStack         # Authentication screens
│   ├── OnboardingStack   # Initial data entry
│   └── AppStack          # Main app screens
├── components/           # Reusable UI components
│   ├── Button.tsx
│   ├── FoodCard.tsx
│   ├── StatusBadge.tsx
│   └── InputField.tsx
├── services/            # Business logic & API
│   ├── locationService.ts
│   ├── eligibilityService.ts
│   └── apiService.ts
├── utils/               # Helper functions
│   ├── theme.ts        # Design tokens
│   └── eligibilitySystem.ts
├── context/             # Global state
│   └── AuthContext.tsx
├── navigation/          # Navigation setup
│   └── RootNavigator.tsx
└── assets/              # Images & fonts
```

### Component Hierarchy

```
RootNavigator
├── AuthStack
│   ├── LoginScreen
│   └── RegisterScreen
├── OnboardingStack
│   ├── InputDataScreen
│   └── EligibilityResultScreen
└── AppTabs
    ├── HomeStack
    │   ├── HomeScreen
    │   ├── NearbyMapScreen
    │   ├── FoodDetailScreen
    │   ├── QRCodeScreen
    │   └── ...
    ├── HistoryStack
    │   └── HistoryScreen
    ├── ChatStack
    │   └── ChatScreen
    └── ProfileStack (expandable)
```

### State Management

```typescript
// Global state (AuthContext)
- user: User | null
- isSignedIn: boolean
- isLoading: boolean

// Local state (useState)
- eligibility: EligibilityResult
- foods: Food[]
- location: Location
- messages: Message[]
```

### Data Flow

```
User Action
    ↓
Event Handler
    ↓
State Update (useState/useContext)
    ↓
Component Re-render
    ↓
API Call (if needed)
    ↓
Update Convex Database
    ↓
Listen to Updates (real-time subscription)
    ↓
Update Local State
```

## 🖥️ Admin Dashboard Architecture

### Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite 5
- **Styling**: Tailwind CSS
- **State**: React hooks (useState)
- **Data Viz**: Recharts
- **Icons**: Lucide React

### Page Structure

```
App.tsx (Main Router)
├── Sidebar (Navigation)
└── Pages
    ├── Dashboard
    │   └── StatCards + Charts
    ├── UserManagement
    │   └── User Table + Filters
    ├── FoodManagement
    │   └── Food Table + Add Modal
    └── Analytics
        └── Charts + Metrics
```

### Data Flow

```
Page Component
    ↓
Fetch Data (useEffect)
    ↓
Process Data (calculations)
    ↓
Render UI (JSX/Charts)
    ↓
User Interaction
    ↓
Mutation to Backend
    ↓
Refresh Data
```

## 🧠 Backend Architecture (Convex)

### Database Schema

```
┌─────────────────┐
│     Users       │
├─────────────────┤
│ id (PK)         │
│ email (unique)  │
│ name            │
│ income          │
│ dependents      │
│ location        │
│ eligibilityStats│
│ claimCount      │
│ timestamps      │
└─────────────────┘

┌─────────────────┐
│     Foods       │
├─────────────────┤
│ id (PK)         │
│ name            │
│ category        │
│ latitude        │
│ longitude       │
│ discount        │
│ freeFood        │
│ address         │
│ phone           │
└─────────────────┘

┌─────────────────┐
│     Claims      │
├─────────────────┤
│ id (PK)         │
│ userId (FK)     │
│ foodId (FK)     │
│ qrCode (unique) │
│ status          │
│ discount        │
│ timestamps      │
└─────────────────┘

┌─────────────────┐
│ Eligibility Logs│
├─────────────────┤
│ id (PK)         │
│ userId (FK)     │
│ status          │
│ score           │
│ factors         │
│ timestamp       │
└─────────────────┘
```

### API Layer (Queries & Mutations)

**Pattern used: Functional approach**

```typescript
// Query Pattern
export const getResource = query({
  args: { id: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  }
});

// Mutation Pattern
export const updateResource = mutation({
  args: { id: v.string(), data: v.any() },
  handler: async (ctx, args) => {
    return await ctx.db.patch(args.id, args.data);
  }
});
```

### Key Queries

```
Location-based:
- getNearbyFoods(lat, lng, distance)
- searchFoodsByCategory(category)
- getFreeFoods()

User-based:
- getUserByEmail(email)
- getUserEligibilityHistory(userId)
- getUsersByLocation(location)

Claim-based:
- getUserClaims(userId)
- getClaimsByStatus(status)
- getClaimByQRCode(qrCode)
```

### Key Mutations

```
Users:
- createUser(userData)
- updateUserEligibility(userId, status, score)
- updateUserLocation(userId, lat, lng)

Claims:
- claimFood(userId, foodId, ...)
- verifyClaim(qrCode)
- cancelClaim(claimId)
```

## 🧠 Eligibility System Architecture

### Hybrid Approach

```
INPUT (User Data)
    │
    ├─→ Rule-Based System (70% weight)
    │   ├─ Income Threshold Check
    │   ├─ Employment Status Scoring
    │   ├─ Dependents Count
    │   └─ Claim History Anti-Abuse
    │
    ├─→ AI Scoring System (30% weight)
    │   ├─ Income-to-Dependent Ratio
    │   ├─ Location Cost of Living
    │   ├─ Employment Stability
    │   └─ Seasonal Adjustments
    │
    ↓
SCORE CALCULATION
    (RuleScore × 0.7) + (AIScore × 0.3)
    │
    ↓
STATUS DETERMINATION
    ├─ ≥70: Eligible
    ├─ 40-69: Limited Access
    └─ <40: Not Eligible
    │
    ↓
EXPLANATION GENERATION
    "You're Eligible because..."
```

### Rule-Based Scoring Breakdown

| Factor | Max Points | Condition |
|--------|-----------|-----------|
| Income | 40 | Below IDR 3M │
| Employment | 30 | Unemployed/Part-time │
| Dependents | 30 | 2+ dependents │
| History | 5 | No abuse pattern │
| **Total** | **100** | |

### Example Flow

```
User John (Income: 1.5M, Dependents: 2, Unemployed)
    │
    ├─ Rule-Based:
    │  ├─ Income 1.5M < 3M: +40
    │  ├─ Unemployed: +30
    │  ├─ 2 dependents: +20
    │  └─ Score: 90
    │
    ├─ AI Scoring:
    │  ├─ Income/dependent ratio: +10
    │  └─ Score: 100 (capped)
    │
    ├─ Final Score: (90 × 0.7) + (100 × 0.3) = 93
    │
    └─ Result: ELIGIBLE ✅
```

## 🔐 Security Architecture

### Authentication Flow

```
Mobile App
    │
    ├─ Signup
    │  ├─ Validate input
    │  ├─ Hash password
    │  ├─ Store in DB
    │  └─ Return user token
    │
    ├─ Login
    │  ├─ Verify credentials
    │  ├─ Create session
    │  ├─ Store token locally (AsyncStorage)
    │  └─ Return authenticated user
    │
    └─ Session Management
       ├─ Check token on app start
       ├─ Refresh token if expired
       └─ Clear token on logout
```

### QR Code Security

```
Generation:
User Claims Food
    ↓
Generate unique QR: ZEROBITE_CLAIM_{foodId}_{timestamp}
    ↓
Store in database with status: 'pending'
    ↓
Set expiration: 24 hours from now

Verification:
Staff scans QR
    ↓
Extract claim ID
    ↓
Query Convex database
    ↓
Check: Not expired? Not already used?
    ↓
Mark as 'completed'
    ↓
Update user claim count
```

## 🔄 Data Synchronization

### Real-time Updates

```
Client Change
    ↓
Optimistic Update (UI)
    ↓
Send Mutation to Convex
    ↓
Convex validates & processes
    ↓
Database persisted
    ↓
Real-time subscription fires
    ↓
Client receives update
    ↓
Confirm or rollback
```

### Offline Support

```
Mobile App (Offline-first)
    │
    ├─ Local AsyncStorage
    │  └─ Persist user data
    │
    ├─ Network State Listener
    │  └─ Detect online/offline
    │
    ├─ Queue System
    │  └─ Queue mutations while offline
    │
    └─ Sync on reconnect
       └─ Send queued mutations
```

## 🎨 Design System

### Spacing System (8pt baseline)

```
xs: 4px
sm: 8px
md: 12px
lg: 16px
xl: 24px
xxl: 32px
```

### Typography Hierarchy

```
h1: 32px, 700, Poppins
h2: 28px, 600, Poppins
h3: 24px, 600, Poppins
body: 16px, 400, Inter
subtitle: 14px, 500, Inter
caption: 12px, 400, Inter
```

### Color Palette

```
Primary: #22C55E (Emerald)
Secondary: #15803D (Dark Emerald)
Accent: #FACC15 (Amber)
Danger: #EF4444 (Red)
Success: #22C55E
Warning: #F97316
```

## 📊 Performance Optimization

### Mobile App

```
Image Optimization
├─ Lazy load images
├─ Use optimized formats
└─ Cache with FastImage

Code Splitting
├─ Split by route
├─ Lazy load screens
└─ Tree-shake unused code

State Management
├─ useCallback memoization
├─ useMemo for expensive calcs
└─ Context instead of Redux
```

### Admin Dashboard

```
Code Splitting
├─ Route-based chunking
├─ Dynamic imports
└─ Lazy component loading

Rendering
├─ Virtual lists for tables
├─ Memoized components
└─ Conditional rendering

Data Fetching
├─ Service worker caching
├─ Request deduplication
└─ Pagination for large datasets
```

## 🚀 Deployment Architecture

### Mobile App Deployment

```
GitHub Push
    ↓
Expo CI/CD Pipeline
    ↓
Build APK/IPA
├─ Android: Generates .apk/.aab
└─ iOS: Generates .ipa
    ↓
Sign with certificates
    ↓
Upload to Play Store/App Store
    ↓
Review & Publish
```

### Admin Dashboard Deployment

```
GitHub Push
    ↓
Vercel/Netlify CI/CD
    ↓
npm run build
    ↓
Generate dist/
    ↓
Deploy to CDN
    ↓
Cache invalidation
```

### Backend Deployment

```
Code changes to convex/
    ↓
Push to Convex
    ↓
Type generation (_generated/)
    ↓
Deploy schema changes
    ↓
Migrate data (if needed)
    ↓
Update API endpoints
```

## 🧪 Testing Strategy

### Unit Tests

```
eligibilitySystem.ts
├─ calculateRuleBasedScore()
├─ calculateAIScore()
└─ determineEligibilityStatus()

locationService.ts
├─ calculateDistance()
├─ findNearbyPlaces()
└─ formatDistance()
```

### Integration Tests

```
Mobile:
├─ Login flow
├─ Eligibility flow
├─ Claim flow
└─ Map interaction

Admin:
├─ User filtering
├─ Food CRUD
└─ Analytics rendering
```

### E2E Tests

```
Full user journeys:
├─ Register → Input Data → Claim Food → QR
├─ Admin: View Users → Filter → Review
└─ Map: Find Food → View Details → Claim
```

---

**This architecture ensures scalability, maintainability, and performance.**
