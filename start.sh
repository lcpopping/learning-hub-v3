#!/bin/bash

echo "========================================"
echo "  Learning Hub 启动脚本"
echo "========================================"
echo ""

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$SCRIPT_DIR"

echo "[1/4] 启动 Next.js 服务..."
npm run dev &
DEV_PID=$!

echo "等待服务启动..."
sleep 8

echo ""
echo "[2/4] 检查服务状态..."
curl -s http://localhost:3000 > /dev/null 2>&1
if [ $? -ne 0 ]; then
    echo "服务启动中，请稍候..."
    sleep 5
fi

echo ""
echo "[3/4] 获取本机 IP..."
LOCAL_IP=$(hostname -I 2>/dev/null | awk '{print $1}')
if [ -z "$LOCAL_IP" ]; then
    LOCAL_IP=$(ipconfig 2>/dev/null | grep -A 5 "IPv4" | grep ":" | head -1 | awk '{print $NF}' | tr -d ' ')
fi

echo ""
echo "========================================"
echo "服务已启动！"
echo ""
echo "本地访问: http://localhost:3000"
echo "内网访问: http://$LOCAL_IP:3000"
echo ""
echo "[4/4] 启动内网穿透 (ngrok)..."
echo ""

# Check if ngrok exists
if command -v ngrok &> /dev/null; then
    ngrok http 3000 --log=stdout &
else
    echo "提示: 如需外网访问(移动数据)，请安装 ngrok:"
    echo "  1. 访问 https://ngrok.com 下载并安装"
    echo "  2. 注册账号获取 authtoken"
    echo "  3. 运行: ngrok config add-authtoken <your-token>"
    echo "  4. 运行: ngrok http 3000"
    echo ""
    echo "或使用 npx:"
    echo "  npx ngrok http 3000"
fi

echo ""
echo "========================================"