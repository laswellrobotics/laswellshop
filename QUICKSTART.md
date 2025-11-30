# Quick Start Guide

Get your Laswell Robotics Store up and running in 3 steps!

## Step 1: Install Dependencies

```powershell
npm install
```

This will install all required packages (React, Vite, Tailwind, etc.)

## Step 2: Start Development Server

```powershell
npm run dev
```

Open your browser to `http://localhost:5173` - you should see the store!

## Step 3: Build for Production

### For root domain or subdomain:
```powershell
npm run build
```

### For subpath deployment (e.g., /store):
```powershell
$env:BASE_PATH="/store"; npm run build
```

Or use the helper script:
```powershell
.\deploy.ps1 /store
```

## Preview Production Build

```powershell
npm run preview
```

## Common Issues

### Port already in use
If port 5173 is taken, Vite will automatically use the next available port.

### Module not found errors
Run `npm install` again to ensure all dependencies are installed.

### Logo not showing
Place your `logo.png` in the `public/` directory.

## Next Steps

- **Customize products**: Edit `src/data/products.json`
- **Change colors**: Modify CSS variables in `src/index.css`
- **Add backend**: See README.md "Backend Integration" section
- **Deploy**: See README.md "Deployment Options" section

## Need Help?

Check the full [README.md](./README.md) for detailed documentation.

Contact: laswellrobotics@gmail.com
