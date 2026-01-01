@echo off
echo ========================================
echo   Deployment Readiness Check
echo ========================================
echo.

set "errors=0"

echo Checking Backend...
echo -------------------
if exist "backend\pom.xml" (
    echo [OK] Backend pom.xml found
) else (
    echo [ERROR] Backend pom.xml not found
    set /a errors+=1
)

if exist "backend\src\main\resources\application.properties" (
    echo [OK] Application properties found
) else (
    echo [ERROR] Application properties not found
    set /a errors+=1
)

if exist "backend\mvnw.cmd" (
    echo [OK] Maven wrapper found
) else (
    echo [ERROR] Maven wrapper not found
    set /a errors+=1
)

echo.
echo Checking Frontend...
echo -------------------
if exist "frontend\package.json" (
    echo [OK] Frontend package.json found
) else (
    echo [ERROR] Frontend package.json not found
    set /a errors+=1
)

if exist "frontend\angular.json" (
    echo [OK] Angular configuration found
) else (
    echo [ERROR] Angular configuration not found
    set /a errors+=1
)

if exist "frontend\src\environments\environment.prod.ts" (
    echo [OK] Production environment file found
) else (
    echo [ERROR] Production environment file not found
    set /a errors+=1
)

echo.
echo Checking Deployment Files...
echo ---------------------------
if exist "netlify.toml" (
    echo [OK] Netlify configuration found
) else (
    echo [WARNING] netlify.toml not found (optional)
)

if exist "backend\railway.json" (
    echo [OK] Railway configuration found
) else (
    echo [WARNING] railway.json not found (optional)
)

if exist "DEPLOYMENT.md" (
    echo [OK] Deployment guide found
) else (
    echo [WARNING] Deployment guide not found
)

echo.
echo Checking Node.js...
echo ------------------
where node >nul 2>&1
if %errorlevel% equ 0 (
    echo [OK] Node.js is installed
    node --version
) else (
    echo [ERROR] Node.js not found
    set /a errors+=1
)

echo.
echo Checking Java...
echo ---------------
where java >nul 2>&1
if %errorlevel% equ 0 (
    echo [OK] Java is installed
    java -version 2>&1 | findstr "version"
) else (
    echo [ERROR] Java not found
    set /a errors+=1
)

echo.
echo ========================================
if %errors% equ 0 (
    echo   Status: READY FOR DEPLOYMENT! ✓
    echo ========================================
    echo.
    echo Next steps:
    echo   1. Run: deploy-backend.bat
    echo   2. Deploy backend to Railway
    echo   3. Update frontend environment with backend URL
    echo   4. Run: deploy-frontend.bat
    echo   5. Deploy frontend to Netlify
    echo.
    echo See QUICK-DEPLOY.md for detailed instructions
) else (
    echo   Status: NOT READY - %errors% error(s) found ✗
    echo ========================================
    echo.
    echo Please fix the errors above before deploying
)

echo.
pause
