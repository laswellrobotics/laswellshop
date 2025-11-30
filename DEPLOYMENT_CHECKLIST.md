# 🚀 Deployment Checklist

Complete this checklist before deploying your Laswell Robotics Store to production.

## Pre-Deployment Setup

- [ ] Firebase project created and configured
  - [ ] Created Firebase project at https://console.firebase.google.com/
  - [ ] Got API keys and project credentials
  - [ ] Enabled Email/Password authentication
  - [ ] Added web app to Firebase project

- [ ] Environment variables set
  - [ ] Created `.env.local` with Firebase credentials
  - [ ] Verified all 6 Firebase config variables are filled
  - [ ] Tested credentials locally (npm run dev)
  - [ ] `.env.local` is in `.gitignore` (not committed)

- [ ] Code review completed
  - [ ] No console.log statements left in production code
  - [ ] No hardcoded credentials in source files
  - [ ] All TypeScript errors resolved
  - [ ] ESLint warnings reviewed

## Development Testing

- [ ] All features tested locally
  - [ ] Homepage loads correctly
  - [ ] Product browsing works
  - [ ] Search functionality works
  - [ ] Filters work (category, brand, price)
  - [ ] Product details display correctly
  - [ ] Add to cart works
  - [ ] Cart updates correctly

- [ ] Authentication flow tested
  - [ ] Sign up creates account with validation
  - [ ] Passwords must match on signup
  - [ ] Minimum 6 character password enforced
  - [ ] Login with valid credentials works
  - [ ] Login with invalid credentials shows error
  - [ ] Show/hide password toggle works
  - [ ] Email validation works

- [ ] Checkout flow tested
  - [ ] Can only checkout when logged in
  - [ ] Order form validation works
  - [ ] Orders are saved to localStorage
  - [ ] Order confirmation shows order ID
  - [ ] Redirect to profile after checkout

- [ ] Profile page tested
  - [ ] Profile page only accessible when logged in
  - [ ] User profile info displays correctly
  - [ ] Order history shows all orders
  - [ ] Order details can be viewed
  - [ ] Shipping address displays correctly
  - [ ] Logout button works
  - [ ] Logout confirmation appears

- [ ] Navbar tested
  - [ ] "Sign In" link shows when not logged in
  - [ ] Profile dropdown shows when logged in
  - [ ] Profile dropdown shows recent orders
  - [ ] Track order search works
  - [ ] Click order in dropdown goes to profile

- [ ] Mobile responsive tested
  - [ ] Tested on iPhone (375px)
  - [ ] Tested on tablet (768px)
  - [ ] Tested on desktop (1920px)
  - [ ] All buttons clickable on mobile
  - [ ] Text is readable on mobile

## Build & Performance

- [ ] Production build succeeds
  ```bash
  npm run build
  ```
  - [ ] No errors in build output
  - [ ] `dist/` folder created
  - [ ] All files are in `dist/`

- [ ] Bundle size acceptable
  - [ ] Check `npm run build` output
  - [ ] JS bundle should be < 500KB (gzipped < 150KB)
  - [ ] CSS bundle should be < 50KB (gzipped < 10KB)

- [ ] Performance metrics
  - [ ] Lighthouse score > 90
  - [ ] First Contentful Paint < 2s
  - [ ] Time to Interactive < 3s

## Deployment Platforms

### Option 1: Vercel (Recommended)

- [ ] Vercel account created
- [ ] GitHub repository connected to Vercel
- [ ] Environment variables added in Vercel dashboard
  ```
  VITE_FIREBASE_API_KEY
  VITE_FIREBASE_AUTH_DOMAIN
  VITE_FIREBASE_PROJECT_ID
  VITE_FIREBASE_STORAGE_BUCKET
  VITE_FIREBASE_MESSAGING_SENDER_ID
  VITE_FIREBASE_APP_ID
  ```
- [ ] Build command: `npm run build`
- [ ] Output directory: `dist`
- [ ] Deploy button clicked
- [ ] Production URL works: `https://your-site.vercel.app`

### Option 2: Netlify

- [ ] Netlify account created
- [ ] GitHub repository connected
- [ ] Build settings configured
  - [ ] Build command: `npm run build`
  - [ ] Publish directory: `dist`
- [ ] Environment variables added
  - [ ] All 6 Firebase variables configured
- [ ] Deploy from Git enabled
- [ ] Redirect rules set for SPA (if needed)

### Option 3: Firebase Hosting

- [ ] Firebase CLI installed: `npm i -g firebase-tools`
- [ ] Logged in: `firebase login`
- [ ] Project initialized: `firebase init`
- [ ] Configured for hosting (selected this Firebase project)
- [ ] Deploy: `firebase deploy`
- [ ] Site accessible at `https://your-project.web.app`

### Option 4: Custom Server (AWS, DigitalOcean, etc.)

- [ ] Server provisioned
- [ ] Node.js 18+ installed
- [ ] Built `dist/` folder copied to server
- [ ] Web server configured (Nginx/Apache)
- [ ] SSL certificate installed
- [ ] Domain pointing to server
- [ ] Health check: site loads over HTTPS

## Post-Deployment Verification

- [ ] Site loads on production domain
- [ ] HTTPS certificate is valid (green lock)
- [ ] All pages accessible
  - [ ] Homepage `/`
  - [ ] Products `/products`
  - [ ] Product detail `/products/:slug`
  - [ ] Search `/search`
  - [ ] Cart `/cart`
  - [ ] Checkout `/checkout`
  - [ ] Login `/login`
  - [ ] Profile `/profile`

- [ ] Firebase authentication works in production
  - [ ] Can create account
  - [ ] Can login
  - [ ] Can logout
  - [ ] Orders persist

- [ ] External links work
  - [ ] "Request Quote" form link opens
  - [ ] All internal links navigate correctly

- [ ] No console errors
  - [ ] Open DevTools console
  - [ ] No red error messages
  - [ ] No 404 for assets

- [ ] Performance acceptable
  - [ ] Page load time < 3s
  - [ ] Lighthouse score checked
  - [ ] No performance warnings

## Monitoring & Maintenance

- [ ] Error tracking setup (optional)
  - [ ] Sentry or similar configured
  - [ ] Error notifications enabled

- [ ] Analytics setup (optional)
  - [ ] Google Analytics added
  - [ ] Goal tracking configured

- [ ] Backup plan documented
  - [ ] How to rollback if issues
  - [ ] Staging environment for testing

- [ ] Support process documented
  - [ ] How to handle user reports
  - [ ] Contact information available

## Security Checklist

- [ ] No sensitive data in code
  - [ ] No API keys in source files
  - [ ] No passwords in commits
  - [ ] `.env.local` is in `.gitignore`

- [ ] Firebase security rules
  - [ ] Authentication properly enforced
  - [ ] Database rules restrict access
  - [ ] Storage rules configured

- [ ] HTTPS enabled
  - [ ] All traffic redirected to HTTPS
  - [ ] SSL certificate valid
  - [ ] Security headers configured

- [ ] User data protection
  - [ ] Privacy policy linked (if applicable)
  - [ ] GDPR/data protection compliant (if applicable)

## Final Sign-Off

- [ ] All checklist items completed
- [ ] Team approval obtained
- [ ] Go/No-Go decision made
- [ ] Deployment completed
- [ ] Team notified of live status
- [ ] Documentation updated

---

**Deployment Date**: _______________

**Deployed By**: _______________

**Production URL**: https://_______________

**Notes/Issues**:
```




```

---

**Rollback Plan**: If critical issues found, revert deployment and notify team immediately.
