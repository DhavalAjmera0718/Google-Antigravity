@echo off
echo ========================================
echo   Backend Deployment Script
echo ========================================
echo.

cd backend

echo Building Spring Boot application...
call .\mvnw.cmd clean package -DskipTests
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
echo Your JAR file is ready:
echo   backend\target\user-management-api-1.0.0.jar
echo.
echo Next steps for deployment:
echo.
echo Option 1 - Railway (Recommended):
echo   1. Go to railway.app
echo   2. Create new project from GitHub
echo   3. Select this repository
echo   4. Railway will auto-deploy
echo.
echo Option 2 - Render:
echo   1. Go to render.com
echo   2. New Web Service from GitHub
echo   3. Use render.yaml configuration
echo.
echo Option 3 - Manual JAR deployment:
echo   Upload the JAR file to any Java hosting service
echo.
pause
