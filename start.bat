@echo off
chcp 65001 > nul
echo ========================================
echo   Learning Hub 启动脚本
echo ========================================
echo.

cd /d "%~dp0"

echo [1/3] 正在启动 Next.js 服务...
start "LearningHub" cmd /k "npm run dev"

echo 等待服务启动...
timeout /t 8 /nobreak > nul

echo.
echo [2/3] 检查服务状态...
curl -s http://localhost:3000 > nul 2>&1
if %errorlevel% neq 0 (
    echo 服务启动中，请稍候...
    timeout /t 5 /nobreak > nul
)

echo.
echo [3/3] 获取本机 IP...
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /i "ipv4" ^| findstr /v "127"') do (
    set "IP=%%a"
    goto :found
)
:found
echo 本地访问: http://localhost:3000
echo 内网访问: http:%IP%:3000
echo.

echo ========================================
echo 服务已启动！
echo.
echo 如需外网访问(移动数据)，请运行:
echo   npx ngrok http 3000
echo.
echo 或安装 ngrok 后:
echo   ngrok http 3000
echo ========================================

pause