# ZeroBite Setup Guide

Complete step-by-step instructions to get ZeroBite running on your machine.

## ⚙️ Prerequisites

Before you start, make sure you have:

- **Node.js 16+** - Download from [nodejs.org](https://nodejs.org)
- **npm or yarn** - Comes with Node.js
- **Git** - Download from [git-scm.com](https://git-scm.com)
- **Expo CLI** - Install with `npm install -g expo-cli`
- **Git account** (optional, for pushing code)

Verify installations:
```bash
node --version    # Should be 16+
npm --version     # Should be 8+
git --version
expo --version
```

## 📦 Installation Steps

### 1. Clone the Repository

```bash
git clone <repository-url>
cd ZeroBite
```

### 2. Install Mobile App Dependencies

```bash
cd mobile
npm install
cd ..
```

This installs:
- React Native & Expo
- Navigation libraries
- Map & location services
- UI components
- AsyncStorage for local data

### 3. Install Admin Dashboard Dependencies

```bash
cd admin
npm install
cd ..
```

This installs:
- React
- Vite
- Tailwind CSS
- Recharts for analytics
- Lucide icons

### 4. Install Backend Dependencies

```bash
cd backend
npm install
cd ..
```

This installs:
- Convex (real-time database)
- TypeScript compiler

## 🔐 Environment Configuration

### Mobile App (.env.local)

Create `mobile/.env.local`:

```env
# Convex Backend URL
EXPO_PUBLIC_CONVEX_URL=https://your-convex-url.convex.cloud

# Google Maps API Key (for location features)
EXPO_PUBLIC_GOOGLE_MAPS_API_KEY=AIzaSyD...

# OpenAI API Key (for chatbot)
EXPO_PUBLIC_OPENAI_API_KEY=sk-...

# Dev/Prod environment
EXPO_PUBLIC_ENV=development
```

**Get API Keys:**

1. **Google Maps API Key**
   - Go to [Google Cloud Console](https://console.cloud.google.com)
   - Create a new project
   - Enable Maps SDK for Android/iOS
   - Create an API key
   - Add to your `.env.local`

2. **Convex URL**
   - Sign up at [convex.dev](https://convex.dev)
   - Create a project
   - Copy your deployment URL

3. **OpenAI API Key** (Optional)
   - Sign up at [openai.com](https://platform.openai.com)
   - Create an API key
   - Add to `.env.local`

### Admin Dashboard (.env.local)

Create `admin/.env.local`:

```env
VITE_CONVEX_URL=https://your-convex-url.convex.cloud
```

## 🚀 Running the Application

Open 3 terminals and run these commands:

### Terminal 1: Mobile App

```bash
cd mobile
npm start
```

Output:
```
› Metro Bundler ready.

To run your app, select a platform below:

  i - open iOS simulator
  a - open Android emulator
  w - open web
  r - reload the app
  m - toggle menu
```

Press `i` for iOS or `a` for Android.

### Terminal 2: Admin Dashboard

```bash
cd admin
npm run dev
```

Output:
```
  VITE v5.0.0  ready in 234 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

Open http://localhost:5173 in your browser.

### Terminal 3: Backend

```bash
cd backend
npm run dev
```

Follow Convex CLI prompts to authenticate.

## ✅ Testing the App

### Mobile App Flow

1. **Launch App** → Splash screen shows
2. **Login Screen** → Use any email/password (it's mocked)
   ```
   Email: test@example.com
   Password: password123
   ```
3. **Register** → Create a new account
4. **Input Data** → Enter:
   - Income: 2,000,000 IDR
   - Dependents: 2
   - Employment: Unemployed
5. **Eligibility** → See AI-generated result
6. **Home Screen** → View activities buttons
7. **Find Food** → Browse locations on map
8. **Food Detail** → See restaurant info
9. **Claim Food** → Generate QR code
10. **History** → Track claims
11. **Chat** → Ask AI questions

### Admin Dashboard Flow

1. **Open** → http://localhost:5173
2. **Dashboard** → View statistics
3. **Users** → Filter by status
4. **Foods** → Manage locations
5. **Analytics** → View charts

## 🔧 Troubleshooting

### Port Already in Use

```bash
# Kill process on port 5173 (admin)
lsof -i :5173
kill -9 <PID>

# Or use different port
PORT=3000 npm run dev
```

### Module Not Found Error

```bash
# Clear cache for mobile
cd mobile && npm install --legacy-peer-deps

# Clear cache for admin
cd admin && rm -rf node_modules && npm install
```

### Convex Connection Error

```bash
# Verify connection
cd backend
convex env list

# Authenticate again
convex auth
```

### Location Not Working

1. Simulator/Emulator needs location services enabled
2. Android: Settings → Apps → Permissions → Location
3. iOS: Settings → Privacy → Location Services

### QR Code Not Showing

- Ensure `react-native-qrcode-svg` is installed
- Clear Metro cache: stop and `npm start`

### Admin Dashboard Not Loading

```bash
# Clear Vite cache
cd admin
rm -rf dist node_modules/.vite
npm run dev
```

### Build Errors

```bash
# For TypeScript errors
npm run build

# For iOS simulator
npm install --legacy-peer-deps

# For Android emulator
cd android && ./gradlew clean
```

## 📱 Testing on Real Devices

### iOS

1. Install TestFlight (Apple's beta tester app)
2. Build with Expo:
   ```bash
   eas build --platform ios
   ```
3. Follow Expo CLI prompts

### Android

1. Build APK:
   ```bash
   eas build --platform android
   ```
2. Download and install on device

## 🧪 Mock Data Location

All mock data is in `/data`:
- `mock-database.json` - Users, claims, eligibility data
- `manado-locations.json` - Real restaurant & supermarket locations

Edit these files to test different scenarios!

## 🔄 Development Workflow

### Making Changes

1. **Mobile App Changes**
   ```bash
   cd mobile
   # Edit files
   # Metro auto-reloads
   ```

2. **Admin Changes**
   ```bash
   cd admin
   # Edit files
   # Vite auto-reloads
   ```

3. **Backend Changes**
   ```bash
   cd backend
   # Edit convex/
   # Convex auto-deploys
   ```

### Running Tests

```bash
# Mobile tests
cd mobile npm test

# Admin tests  
cd admin && npm test

# Backend tests
cd backend && npm test
```

## 🚢 Deployment

### Mobile to App Store / Google Play

```bash
# Build
eas build --platform ios
eas build --platform android

# Submit
eas submit --platform ios
eas submit --platform android
```

### Admin to Vercel

```bash
cd admin
npm run build
vercel deploy
```

### Backend (Convex)

```bash
cd backend
convex push production
```

## 📚 Learning Resources

- [React Native Docs](https://reactnative.dev)
- [Expo Docs](https://docs.expo.dev)
- [Convex Docs](https://docs.convex.dev)
- [React Navigation](https://reactnavigation.org)
- [Google Maps SDK](https://developers.google.com/maps)

## 🆘 Getting Help

1. **Check Logs**
   ```bash
   # Metro bundler logs
   # Vite logs
   # Convex logs
   ```

2. **Common Issues**
   - See Troubleshooting section above
   - Check GitHub Issues

3. **Report Bugs**
   - Create a GitHub issue with:
     - Error message
     - Steps to reproduce
     - Device/OS info

## ✨ Next Steps

Once everything is running:

1. **Explore Code** - Read through mobile/src for patterns
2. **Customize** - Change colors, fonts, texts
3. **Add Features** - Build new screens
4. **Connect Real Backend** - Replace Convex URL
5. **Go Live** - Deploy to app stores

---

**Happy coding! Zero Hunger, Every Bite Matters.** 🌱
