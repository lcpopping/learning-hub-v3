# 外网访问设置指南

## 方法一：使用 ngrok（推荐）

### 1. 安装 ngrok

**Windows:**
- 访问 https://ngrok.com/download
- 下载 Windows 版本
- 解压到任意目录（如 `C:\Tools\ngrok`）
- 添加到系统 PATH 环境变量

**或者使用 npm:**
```bash
npm install -g ngrok
```

### 2. 注册 ngrok 并获取 Token

1. 访问 https://ngrok.com 注册账号
2. 登录后进入 Dashboard
3. 复制你的 Authtoken

### 3. 配置 ngrok

```bash
ngrok config add-authtoken <your-token>
```

### 4. 启动服务

**方式 A - 使用启动脚本:**
```bash
# Windows
.\start.bat

# Linux/Mac
./start.sh
```

**方式 B - 手动启动:**
```bash
# 终端 1: 启动 Next.js
npm run dev

# 终端 2: 启动 ngrok
ngrok http 3000
```

### 5. 获取公网地址

ngrok 启动后会显示类似以下内容：
```
Session Status                online
Account                       your@email.com
Forwarding                    http://xxxx-xx-xx.ngrok-free.app -> http://localhost:3000
```

复制 `http://xxxx-xx-xx.ngrok-free.app` 即可在任何设备（移动数据）上访问。

---

## 方法二：使用 Cloudflare Tunnel（免费）

### 1. 安装 cloudflared

```bash
npm install -g cloudflared
```

### 2. 创建隧道

```bash
cloudflared tunnel --url http://localhost:3000
```

### 3. 获取公网地址

cloudflared 会显示分配的自定义域名。

---

## 方法三：使用 GitHub Codespaces

如果以上方法都不方便，可以将项目部署到 Vercel：

```bash
# 安装 Vercel CLI
npm i -g vercel

# 部署
vercel
```

部署后会获得一个公网地址，可在任何设备访问。

---

## 快速对比

| 方法 | 成本 | 难度 | 稳定性 |
|------|------|------|--------|
| ngrok | 免费(有限制) | 简单 | 良好 |
| Cloudflare Tunnel | 免费 | 简单 | 良好 |
| Vercel | 免费 | 简单 | 最佳 |

**推荐**：对于临时使用，ngrok 最简单；对于长期使用，建议部署到 Vercel。