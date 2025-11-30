# 🚀 HOSTINGER DEPLOYMENT GUIDE

## Complete Step-by-Step Guide to Deploy Your Laswell Robotics Store on Hostinger

---

## ✅ **Prerequisites Check**

Before starting, ensure you have:

```
✅ Hostinger account (sign up at hostinger.com if needed)
✅ npm installed locally
✅ Git installed (optional but recommended)
✅ Your project ready (npm run build works)
✅ Firebase credentials configured
```

---

## 📋 **Step 1: Prepare Your App for Deployment**

### **1.1 Build Your Production Bundle**

```bash
# Navigate to your project directory
cd "c:\Users\ASUS\Desktop\Laswell Robotics\Shop.laswellrobotics"

# Install dependencies (if not already done)
npm install

# Build for production
npm.cmd run build
```

**Expected output:**
```
✓ 1407 modules transformed
✓ built in 3.56s
dist/
  ├── index.html (0.66 KB)
  ├── assets/
  │   ├── index-xxxxx.js (776.67 KB)
  │   └── index-xxxxx.css (23.69 KB)
```

### **1.2 Verify Build Success**

```bash
# Check if dist folder was created
dir dist

# Should show:
# Directory: C:\Users\ASUS\Desktop\Laswell Robotics\Shop.laswellrobotics\dist
# 
# Mode                 LastWriteTime         Length Name
# ----                 -------------         ------ ----
# -a----        11/17/2025  12:00 PM            664 index.html
# d----         11/17/2025  12:00 PM                assets
```

---

## 🌐 **Step 2: Set Up Hostinger**

### **2.1 Login to Hostinger**

1. Go to **https://www.hostinger.com**
2. Login with your email and password
3. Go to **My Websites** or **Hosting**

### **2.2 Choose Your Hosting Plan**

**Recommended for Your App:**
- **Premium Web Hosting** (Recommended)
  - $2.99/month - $9.99/month
  - 100 GB SSD
  - Unlimited bandwidth
  - Free SSL certificate
  - 24/7 support

Or:
- **Cloud Hosting** (If you expect high traffic)
  - More powerful
  - Better for scaling

### **2.3 Register a Domain** (Optional)

If you don't have a domain:
1. Add to cart: Your desired domain (.com, .store, etc.)
2. Hostinger offers domains for ~₹399/year ($5/year)
3. Complete checkout

---

## 🔧 **Step 3: Access Your Hosting Control Panel**

### **3.1 Go to Hosting Control Panel**

1. Login to Hostinger
2. Click on **Hosting** → Your domain
3. Click **Manage**
4. You'll see the **hPanel** dashboard

### **3.2 Locate File Manager**

1. In hPanel, click **File Manager**
2. Navigate to: **public_html** (this is your public folder)
3. This is where you'll upload your files

---

## 📤 **Step 4: Upload Your Files (3 Methods)**

### **Method 1: Direct File Upload (Easiest)**

#### **4.1.1 Prepare Your Files**

1. Open File Explorer
2. Navigate to: `c:\Users\ASUS\Desktop\Laswell Robotics\Shop.laswellrobotics\dist`
3. You should see:
   ```
   dist/
   ├── index.html
   └── assets/
       ├── index-xxxxx.js
       └── index-xxxxx.css
   ```

#### **4.1.2 Upload to Hostinger**

1. In Hostinger File Manager, **delete any existing files** in `public_html`
2. **Right-click** in the empty `public_html` folder
3. Click **Upload Files**
4. Select all files from your `dist` folder:
   - `index.html`
   - `assets` folder (entire folder)
5. Click **Open** or **Upload**
6. Wait for upload to complete ✅

---

### **Method 2: FTP Upload (For Large Files)**

#### **4.2.1 Get FTP Credentials**

1. In hPanel, go to **FTP Accounts**
2. You'll see FTP credentials:
   ```
   FTP Server: ftp.yourdomain.com
   Username: (shown in hPanel)
   Password: (generated or set by you)
   ```

#### **4.2.2 Download FTP Client**

1. Download **FileZilla** (free): https://filezilla-project.org/
2. Install it

#### **4.2.3 Connect via FTP**

1. Open FileZilla
2. Click **File** → **Site Manager**
3. Click **New Site**
4. Fill in:
   ```
   Protocol: FTP
   Host: ftp.yourdomain.com
   Logon Type: Normal
   User: (your FTP username)
   Password: (your FTP password)
   ```
5. Click **Connect**

#### **4.2.4 Upload Files**

1. **Left side** (your computer): Navigate to `dist` folder
2. **Right side** (server): Navigate to `public_html`
3. Drag and drop all files from `dist` to `public_html`
4. Wait for upload to complete ✅

---

### **Method 3: Git Deployment (Advanced)**

If you have Git and GitHub:

#### **4.3.1 Connect to GitHub**

1. In hPanel, go to **Git**
2. Click **Connect to GitHub**
3. Authorize Hostinger to access your GitHub
4. Select your repository
5. Choose branch: `main` or `master`

#### **4.3.2 Auto Deploy**

1. Click **Deploy**
2. Hostinger will automatically:
   - Clone your repository
   - Run `npm install`
   - Run `npm run build`
   - Deploy the `dist` folder

---

## ⚙️ **Step 5: Configure Environment Variables**

### **5.1 Create .env File on Server**

#### **Method A: Via File Manager**

1. In Hostinger File Manager, go to `public_html`
2. **Right-click** → **Create File**
3. Name it: `.env.production.local`
4. Paste your Firebase credentials:

```
VITE_FIREBASE_API_KEY=AIzaSyD...
VITE_FIREBASE_AUTH_DOMAIN=laswell-robotics-store1.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=laswell-robotics-store1
VITE_FIREBASE_DATABASE_URL=https://laswell-robotics-store1-default-rtdb.asia-southeast1.firebasedatabase.app
VITE_FIREBASE_STORAGE_BUCKET=laswell-robotics-store1.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=793751183838
VITE_FIREBASE_APP_ID=1:793751183838:web:889b386624b2eb67b5fd4f
VITE_FIREBASE_MEASUREMENT_ID=G-T219K7LQTT
```

5. Click **Save**

#### **Method B: Via FTP (FileZilla)**

1. Create `.env.production.local` on your computer
2. Add Firebase credentials
3. Drag it to `public_html` via FTP

### **5.2 Important: Build-Time Variables**

⚠️ **Note:** Vite variables must be prefixed with `VITE_` and are embedded at **build time**, not runtime.

Since you're uploading the `dist` folder (already built), the variables are already embedded.

**If you need to change variables after deployment:**
1. Update `.env.local` locally
2. Run `npm run build` again
3. Re-upload the `dist` folder

---

## 🔒 **Step 6: Configure HTTPS/SSL**

### **6.1 Enable Free SSL Certificate**

1. In hPanel, go to **SSL/TLS**
2. Click **Manage SSL Certificate**
3. You should see: **Free SSL Certificate** (Let's Encrypt)
4. If not enabled, click **Issue Certificate**
5. Wait 5-15 minutes for activation ✅

### **6.2 Force HTTPS**

1. Go to **File Manager** → `public_html`
2. Look for or create `.htaccess` file
3. Add this code:

```apache
# Force HTTPS
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# Single Page Application Routing
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

4. Save the file ✅

---

## 📍 **Step 7: Configure Routing for React SPA**

### **7.1 Create .htaccess (Single Page App Configuration)**

Your app is a **Single Page Application (SPA)**, so all routes should point to `index.html`.

#### **Create/Edit .htaccess**

1. In File Manager, go to `public_html`
2. Look for `.htaccess` (it might be hidden)
3. If it doesn't exist, create it:
   - Right-click → **Create File**
   - Name: `.htaccess`

4. Add this content:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  
  # If the request is not for a valid file or directory
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  
  # Route all requests to index.html
  RewriteRule ^ /index.html [QSA,L]
  
  # Force HTTPS
  RewriteCond %{HTTPS} off
  RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
</IfModule>
```

5. Click **Save** ✅

### **7.2 Verify Configuration**

The `.htaccess` file tells Apache to:
- Route all requests to `index.html`
- React Router handles the routing on the frontend
- Enables all your routes: `/products`, `/checkout`, `/profile`, etc.

---

## ✅ **Step 8: Verify Deployment**

### **8.1 Check Your Live Site**

1. Open your browser
2. Go to: `https://yourdomain.com` (replace with your domain)
3. You should see your Laswell Robotics Store! 🎉

### **8.2 Test All Features**

```
✓ Homepage loads
✓ Products page loads
✓ Search works
✓ Add to cart works
✓ Click login/signup
✓ Login page appears
✓ Sign up works
✓ Orders save
✓ Profile loads
✓ No console errors (F12)
```

### **8.3 Check Browser Console**

1. Press **F12** (Developer Tools)
2. Go to **Console** tab
3. Look for any errors
4. You might see CORS errors if not configured (fix below)

---

## 🔧 **Step 9: Fix Firebase Configuration Issues**

### **9.1 If You See CORS Errors**

**CORS errors** look like:
```
Access to XMLHttpRequest at 'https://laswell-robotics-store1.firebaseapp.com/...' 
from origin 'https://yourdomain.com' has been blocked by CORS policy
```

**Fix:**

1. Go to Firebase Console
2. Select your project: `laswell-robotics-store1`
3. Go to **Authentication** → **Settings**
4. Go to **Authorized Domains**
5. Add your domain:
   - `yourdomain.com`
   - `www.yourdomain.com`
   - `yoursubdomain.yourdomain.com`
6. Click **Save** ✅

### **9.2 Update Firebase Config (If Needed)**

If you changed domains, update `src/config/firebase.ts`:

```typescript
// src/config/firebase.ts
const firebaseConfig = {
  apiKey: process.env.VITE_FIREBASE_API_KEY || "AIzaSyD...",
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN || "laswell-robotics-store1.firebaseapp.com",
  projectId: process.env.VITE_FIREBASE_PROJECT_ID || "laswell-robotics-store1",
  databaseURL: process.env.VITE_FIREBASE_DATABASE_URL || "https://laswell-robotics-store1-default-rtdb.asia-southeast1.firebasedatabase.app",
  storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET || "laswell-robotics-store1.firebasestorage.app",
  messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "793751183838",
  appId: process.env.VITE_FIREBASE_APP_ID || "1:793751183838:web:889b386624b2eb67b5fd4f",
  measurementId: process.env.VITE_FIREBASE_MEASUREMENT_ID || "G-T219K7LQTT"
};
```

Then rebuild:
```bash
npm.cmd run build
# Re-upload dist folder
```

---

## 🔄 **Step 10: Set Up Continuous Deployment** (Optional)

### **10.1 Auto-Deploy on Git Push (If Using Git Method)**

If you used the Git deployment method in Step 4.3:

1. Every time you push to GitHub
2. Hostinger automatically builds and deploys
3. You don't need to upload files manually

#### **To Update:**
```bash
# Make changes
git add .
git commit -m "Update features"
git push origin main
# Hostinger auto-deploys!
```

### **10.2 Manual Deployment Workflow**

If uploading files manually:

1. Make code changes locally
2. Run `npm.cmd run build`
3. Upload new `dist` folder to Hostinger
4. Test on live site

---

## 📊 **Step 11: Monitor Your Site**

### **11.1 Check Hostinger Logs**

1. In hPanel, go to **Logs**
2. Check:
   - **Error logs** - for any server errors
   - **Access logs** - to see who's visiting
3. Look for 404 errors (shouldn't happen with `.htaccess`)

### **11.2 Monitor Firebase**

1. Go to Firebase Console
2. Check **Analytics** tab
3. See real-time users
4. Monitor **Realtime Database** usage
5. Check if orders are saving correctly

### **11.3 Check Performance**

1. Use Google PageSpeed Insights: https://pagespeed.web.dev/
2. Enter: `https://yourdomain.com`
3. Get performance score
4. Optimize if needed

---

## 🆘 **Troubleshooting**

### **Issue: Blank Page or 404 Errors**

**Solution:** Check `.htaccess` configuration
```bash
# Make sure .htaccess is in public_html
# Make sure it has the SPA routing rules
# Check File Manager - look for .htaccess file
```

### **Issue: Firebase Not Connecting**

**Solution:** Check browser console (F12)
```
1. Look for error messages
2. Check if domain is in Firebase Authorized Domains
3. Verify Firebase credentials are correct
4. Check network tab for failed requests
```

### **Issue: CSS/Images Not Loading**

**Solution:** Check file paths
```
1. All files must be in dist/ before uploading
2. assets/ folder must be uploaded with images
3. Check File Manager - should see:
   - index.html
   - assets/ (folder)
```

### **Issue: Slow Loading**

**Solution:** Optimize
```
1. Check bundle size: npm run build (should be ~200KB gzipped)
2. Enable Gzip compression in hPanel
3. Check Firebase rules performance
4. Consider upgrading hosting plan
```

### **Issue: "Connection Refused" on Firebase**

**Solution:** Database region
```
1. Verify database URL is correct
2. Should be: https://laswell-robotics-store1-default-rtdb.asia-southeast1.firebasedatabase.app
3. Check .env variables
4. Rebuild if changed
```

---

## 📈 **Step 12: Update Your Site**

### **Workflow for Updates**

1. **Make changes locally**
   ```bash
   # Edit your code
   # Test with: npm run dev
   ```

2. **Build for production**
   ```bash
   npm.cmd run build
   ```

3. **Upload to Hostinger**
   - Option A: File Manager (drag & drop)
   - Option B: FTP with FileZilla
   - Option C: Git push (if using Git deployment)

4. **Test live site**
   - Go to https://yourdomain.com
   - Verify changes work

### **For Major Updates**

1. Test all features locally
2. Run full build test
3. Upload entire dist/ folder
4. Clear browser cache (Ctrl+Shift+Delete)
5. Test again

---

## 🚀 **Step 13: Performance Optimization**

### **13.1 Enable Gzip Compression**

In hPanel:
1. Go to **Settings** → **Performance**
2. Enable **Gzip Compression**
3. Reduces file sizes by ~80%

### **13.2 Enable Caching**

In hPanel:
1. Go to **Settings** → **Caching**
2. Enable **Browser Caching** for static assets
3. Set cache duration: 30 days

### **13.3 CDN (Content Delivery Network)** - Optional

For global users:
1. In hPanel, go to **CDN**
2. Enable Hostinger CDN (usually free with plan)
3. Serves your site from locations worldwide

---

## 💰 **Cost Summary**

```
Hostinger Hosting:
━━━━━━━━━━━━━━━━━━━━━━━━━━
Premium Plan: ₹299-₹749/month (~$4-10/month)
✓ 100 GB SSD
✓ Unlimited bandwidth
✓ Free SSL
✓ Email accounts
✓ 24/7 support

Domain (Optional):
━━━━━━━━━━━━━━━━━━━━━━━━━━
.com domain: ₹399/year (~$5/year)
.in domain: ₹299/year (~$4/year)
.store domain: ₹599/year (~$8/year)

Total First Year: ~₹3,600-₹4,500 (~$45-60)
Then: ~₹2,400-₹3,000/year (~$30-40/year)
```

---

## ✅ **Final Checklist**

```
Pre-Deployment:
☐ npm install (install dependencies)
☐ npm run build (create dist folder)
☐ Verify dist/ folder created
☐ Test locally: npm run dev
☐ All features working locally

Hostinger Setup:
☐ Hostinger account created
☐ Hosting plan purchased
☐ Domain registered (optional)
☐ Access to File Manager or FTP

Upload & Configure:
☐ Upload dist/ folder to public_html
☐ Create/edit .htaccess for SPA routing
☐ Create .env.production.local (if using runtime vars)
☐ Enable SSL certificate
☐ Add domain to Firebase Authorized Domains

Testing:
☐ Site loads: https://yourdomain.com
☐ All pages accessible
☐ No console errors
☐ Sign up/login works
☐ Orders save to Firebase
☐ Profile page works
☐ No 404 errors on page refresh

Performance:
☐ Enable Gzip compression
☐ Enable browser caching
☐ Check PageSpeed score
☐ Monitor Firebase usage

Ongoing:
☐ Set up deployment workflow
☐ Monitor error logs
☐ Track user analytics
☐ Regular backups
```

---

## 🎉 **You're Ready to Launch!**

Your Laswell Robotics Store is now deployed on Hostinger and live! 🚀

**Your site is accessible at:** https://yourdomain.com

---

## 📞 **Support**

- **Hostinger Support:** In hPanel click **Help & Support** or email support
- **Firebase Issues:** https://firebase.google.com/support
- **React Routing:** https://reactrouter.com/docs

---

**Congratulations on your launch!** 🎊

Your e-commerce store is now live and ready to take orders from customers around the world!

**Next Steps:**
1. Share your domain with users
2. Set up email marketing
3. Track analytics
4. Gather user feedback
5. Iterate and improve

**Happy selling!** 🛍️
