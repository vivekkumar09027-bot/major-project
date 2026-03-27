@echo off
echo 🚀 Starting MongoDB...

REM Check if MongoDB service exists
sc query MongoDB >nul 2>&1
if %errorlevel% == 0 (
    echo ✅ MongoDB service found
    echo 🔄 Starting MongoDB service...
    net start MongoDB
    if %errorlevel% == 0 (
        echo ✅ MongoDB started successfully!
        echo 📍 MongoDB is now running on localhost:27017
        echo 🧪 Run "node test-mongo.js" to test the connection
    ) else (
        echo ❌ Failed to start MongoDB service
        echo 🔧 Try running this script as Administrator
    )
) else (
    echo ❌ MongoDB service not found
    echo 🔧 Please install MongoDB first:
    echo    1. Download from: https://www.mongodb.com/try/download/community
    echo    2. Run installer with "Install MongoDB as a Service" checked
    echo    3. Restart this script
)

echo.
echo 💡 Tips:
echo    - To stop MongoDB: net stop MongoDB
echo    - To restart MongoDB: net stop MongoDB && net start MongoDB
echo    - To check status: sc query MongoDB
echo    - Data directory: C:\data\db

pause