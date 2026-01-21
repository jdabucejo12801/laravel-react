# Start Laravel and Vite Development Servers
# This script starts both servers in separate windows

Write-Host "🚀 Starting Development Servers..." -ForegroundColor Green
Write-Host ""

# Get the current directory
$rootDir = Get-Location

# Start Laravel Backend Server
Write-Host "📦 Starting Laravel Backend Server (Port 8000)..." -ForegroundColor Cyan
$backendPath = Join-Path $rootDir "backend"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$backendPath'; Write-Host '🔧 Laravel Backend Server' -ForegroundColor Green; php artisan serve"

# Wait a moment for backend to start
Start-Sleep -Seconds 2

# Start Vite Frontend Server
Write-Host "⚡ Starting Vite Frontend Server (Port 5173)..." -ForegroundColor Cyan
$frontendPath = Join-Path $rootDir "frontend"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$frontendPath'; Write-Host '⚡ Vite Frontend Server' -ForegroundColor Green; npm run dev"

Write-Host ""
Write-Host "✅ Both servers are starting in separate windows!" -ForegroundColor Green
Write-Host ""
Write-Host "📝 Next Steps:" -ForegroundColor Yellow
Write-Host "  1. Wait for both servers to fully start"
Write-Host "  2. Open browser: http://localhost:5173"
Write-Host "  3. Clear localStorage (F12 → Application → Clear)"
Write-Host "  4. Try registration!"
Write-Host ""
Write-Host "⚠️  Keep both terminal windows open!" -ForegroundColor Red
Write-Host ""
Write-Host "Press any key to exit this window..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

