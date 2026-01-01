@echo off
echo ========================================
echo   Frontend Deployment Script
echo ========================================
echo.

cd frontend

echo Step 1: Installing dependencies...
call npm install
if %errorlevel% neq 0 (
    echo Error: npm install failed
    pause
    exit /b 1
)

echo.
echo Step 2: Building production bundle...
call npm run build
if %errorlevel% neq 0 (
    echo Error: Build failed
    pause
    exit /b 1
)

echo.
echo ========================================
echo   Build Complete!
echo ========================================
echo.
echo Your production build is ready in:
echo   frontend\dist\frontend\browser
echo.
echo Next steps:
echo   1. Go to netlify.com
echo   2. Drag and drop the 'browser' folder
echo   3. Your site will be live!
echo.
echo Or use Netlify CLI:
echo   netlify deploy --prod
echo.
pause
