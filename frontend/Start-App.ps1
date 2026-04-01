Write-Host "----------------------------------------------------" -ForegroundColor Cyan
Write-Host "ACCESS ON YOUR PHONE: http://192.168.0.102:5173" -ForegroundColor Green
Write-Host "Ensure your phone is on the same WiFi network." -ForegroundColor Yellow
Write-Host "----------------------------------------------------" -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit -Command `"cd '$PSScriptRoot\..\backend'; node server.js`""
Start-Process powershell -ArgumentList "-NoExit -Command `"cd '$PSScriptRoot'; npm run dev`""
