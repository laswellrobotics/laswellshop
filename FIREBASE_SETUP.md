# Firebase Setup & Deployment Guide

## 🔐 Firebase Authentication Setup

Your Laswell Robotics Store now includes full Firebase authentication. Follow these steps to activate it:

### Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create Project"
3. Name it: `laswell-robotics-store` (or your preferred name)
4. Enable Google Analytics (optional)
5. Click "Create Project"

### Step 2: Get Your Firebase Credentials

1. In Firebase Console, click on **Project Settings** (gear icon)
2. Go to the **General** tab
3. Scroll down to "Your apps" section
4. Click "Add app" → Select "Web" (</> icon)
5. Name it: `Laswell Store`
6. Copy the Firebase configuration object

### Step 3: Update Firebase Config

Replace the credentials in `src/config/firebase.ts`:

```typescript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY_HERE",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "your-sender-id",
  appId: "your-app-id",
};
```

### Step 4: Enable Email/Password Authentication

1. In Firebase Console, go to **Authentication**
2. Click on **Sign-in method** tab
3. Click **Email/Password**
4. Toggle ON and save

### Step 5: (Optional) Enable Firestore for Order History

If you want to persist orders in Firestore instead of localStorage:

1. In Firebase Console, go to **Firestore Database**
2. Click **Create Database**
3. Start in production mode (or test mode for development)
4. Update `src/context/AuthContext.tsx` to save orders to Firestore

---

## 🚀 Features Implemented

### Authentication System
✅ **Firebase Email/Password Authentication**
- Sign up with email and password
- Login with existing account
- Password strength validation (min 6 characters)
- Password confirmation on signup
- Show/hide password toggle

✅ **Profile Page** (Protected Route)
- Only accessible when logged in
- User profile card with:
  - Avatar placeholder
  - Display name and email
  - Account creation date
  - Total orders count
  - Total amount spent
- **Logout button** with confirmation
- **Order history list** - all user orders
- **Order details panel** - click to view full order information
- **Shipping address display** - see where order will be delivered

✅ **Order Management**
- Place orders while logged in
- Orders saved to localStorage (tied to user session)
- Full order tracking with:
  - Order ID and status
  - Date and time placed
  - Item list with images and prices
  - Shipping breakdown (subtotal, shipping, tax, total)
  - Delivery address

✅ **Navbar Updates**
- Shows **Sign In** button when logged out
- Shows **Profile dropdown** with user icon when logged in
- Profile dropdown includes:
  - Recent orders (last 3)
  - Track order search box
  - Quick order viewing
  - Logout button
  - View all orders link

---

## 📦 Project Structure

```
src/
├── config/
│   └── firebase.ts                 # Firebase configuration
├── context/
│   ├── AuthContext.tsx             # Authentication state management
│   └── CartContext.tsx             # Shopping cart management
├── pages/
│   ├── Login.tsx                   # Login/Signup page (combined)
│   ├── Profile.tsx                 # User profile & order history
│   └── ... (other pages)
├── components/
│   ├── Navbar.tsx                  # Updated with auth UI
│   ├── ProfileDropdown.tsx         # Profile menu dropdown
│   └── ... (other components)
└── App.tsx                         # Updated with AuthProvider
```

---

## 🔧 How to Use

### For Users

1. **Sign Up:**
   - Go to `/login`
   - Click "Sign Up" toggle
   - Enter full name, email, password
   - Click "Create Account"

2. **Login:**
   - Go to `/login`
   - Enter email and password
   - Click "Sign In"

3. **Shop & Checkout:**
   - Browse products
   - Add to cart
   - Proceed to checkout
   - Orders tied to your account

4. **View Orders:**
   - Click profile icon in navbar
   - See recent orders in dropdown
   - Or go to `/profile` to see full history
   - Click any order to view details

5. **Logout:**
   - Click profile icon
   - Click "Logout"
   - Will be redirected to login page

### For Developers

**Install dependencies:**
```bash
npm install
```

**Update Firebase config:**
- Edit `src/config/firebase.ts` with your credentials

**Run development server:**
```bash
npm run dev
```

**Build for production:**
```bash
npm run build
```

**Deploy:**
```bash
# Upload dist/ folder to:
# - Vercel (recommended)
# - Netlify
# - AWS S3 + CloudFront
# - Firebase Hosting
# - Any static hosting service
```

---

## 🔒 Security Notes

⚠️ **Important:**
- Never commit `src/config/firebase.ts` with real credentials to GitHub
- Use environment variables for production:

Create `.env.local`:
```
VITE_FIREBASE_API_KEY=your_key
VITE_FIREBASE_AUTH_DOMAIN=your_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

Then update `src/config/firebase.ts`:
```typescript
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};
```

---

## 🐛 Troubleshooting

**Error: "auth is not initialized"**
- Check Firebase config in `src/config/firebase.ts`
- Verify all credentials are correct

**Login not working**
- Ensure Email/Password is enabled in Firebase Console
- Check browser console for error messages

**Orders not saving**
- Currently using localStorage (per browser)
- To persist across devices, implement Firestore integration

**"Cannot authenticate with production rules"**
- Switch Firestore to test mode temporarily
- Update security rules for production

---

## 📋 Completed Features Checklist

- [x] Firebase integration
- [x] Email/Password authentication
- [x] Sign up flow with validation
- [x] Login flow
- [x] Profile page with user info
- [x] Order history display
- [x] Order details view
- [x] Logout functionality
- [x] Protected routes (Profile)
- [x] Navbar conditional UI
- [x] Profile dropdown menu
- [x] Order tracking
- [x] Responsive design
- [x] Production build

---

## 🚀 Ready for Deployment

Your app is **production-ready**! Follow these final steps:

1. **Setup Firebase credentials** (see Step 1-3 above)
2. **Test locally:**
   ```bash
   npm run dev
   ```
3. **Build production bundle:**
   ```bash
   npm run build
   ```
4. **Deploy `dist/` folder** to your hosting:
   - [Vercel](https://vercel.com) - Recommended, 1-click deploy
   - [Netlify](https://netlify.com)
   - [Firebase Hosting](https://firebase.google.com/docs/hosting)
   - [AWS Amplify](https://aws.amazon.com/amplify/)

---

**Need help?** Check the Firebase docs: https://firebase.google.com/docs/auth
