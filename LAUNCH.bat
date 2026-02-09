@echo off
REM Launch Ohemaa Styles Frontend Locally

echo.
echo ╔═══════════════════════════════════════════════════════════╗
echo ║         LAUNCHING OHEMAA STYLES                           ║
echo ╚═══════════════════════════════════════════════════════════╝
echo.

set FILE_PATH=%~dp0index.html
echo Opening: %FILE_PATH%
echo.

start "" "%FILE_PATH%"

echo ✅ Website is now opening in your browser!
echo.
echo 📱 Full features available:
echo - Shopping Cart (saved locally)
echo - Wishlist System
echo - Product Search
echo - WhatsApp Integration
echo - Checkout Form
echo.
echo 💡 To customize:
echo - Update js/app.js for products
echo - Change colors in css/styles.css  
echo - Update business info in index.html
echo.
pause
