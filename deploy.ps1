# Laswell Robotics Store - Deployment Script
# Usage: .\deploy.ps1 [base-path]
# Example: .\deploy.ps1 /store

param(
    [string]$BasePath = "/"
)

Write-Host "🚀 Building Laswell Robotics Store..." -ForegroundColor Cyan
Write-Host "Base Path: $BasePath" -ForegroundColor Yellow

# Set environment variable
$env:BASE_PATH = $BasePath

# Install dependencies if needed
if (-not (Test-Path "node_modules")) {
    Write-Host "📦 Installing dependencies..." -ForegroundColor Cyan
    npm install
}

# Build the project
Write-Host "🔨 Building project..." -ForegroundColor Cyan
npm run build

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Build completed successfully!" -ForegroundColor Green
    Write-Host "📁 Output directory: dist/" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Next steps:" -ForegroundColor Cyan
    Write-Host "  1. Test locally: npm run preview" -ForegroundColor White
    Write-Host "  2. Deploy the 'dist/' folder to your server" -ForegroundColor White
    Write-Host "  3. Configure your web server (see README.md)" -ForegroundColor White
} else {
    Write-Host "❌ Build failed!" -ForegroundColor Red
    exit 1
}
