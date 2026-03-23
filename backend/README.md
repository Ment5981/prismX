# openclaw-backend

一个轻量后端服务，提供：

- 文献检索（arXiv / CrossRef）
- AI 代理（MiniMax OpenAI 兼容接口）
- LaTeX 编译（本地引擎或 fallback）
- SQLite 持久化（收藏论文 / 对话历史）

## 运行

在 PowerShell 中：

```powershell
cd d:\openclaw-backend

d:\jdk-24\bin\javac.exe -cp sqlite-jdbc.jar Main.java

$env:PORT="8080"
$env:OPENAI_API_KEY="sk-api-xxxxxxxxxxxxxxxxxxxxxxxx"
$env:OPENAI_BASE_URL="https://api.minimax.chat/v1"
$env:OPENAI_MODEL="abab6.5s-chat"

d:\jdk-24\bin\java.exe -cp ".;sqlite-jdbc.jar;slf4j-api.jar" Main
```

启动后访问：`http://localhost:8080/health`

## Railway 部署（配合 Vercel 前端）

1. 在 [Railway](https://railway.app) 新建项目 → **Deploy from GitHub repo**，**Root Directory** 设为 **`backend`**（或把 Dockerfile 指向 `backend/Dockerfile`）。
2. **Variables** 示例：

| 变量 | 说明 |
|------|------|
| `OPENAI_API_KEY` | MiniMax / OpenAI 兼容密钥 |
| `OPENAI_BASE_URL` | 如 `https://api.minimax.chat/v1` |
| `OPENAI_MODEL` | 如 `abab6.5s-chat` |
| `CORS_ALLOW_ORIGIN` | 你的 Vercel 前端地址，如 `https://xxx.vercel.app`（不要末尾 `/`） |

`PORT` 由 Railway 注入，无需手写。

3. Deploy 完成后，在 **Settings → Networking** 里生成公网域名，把 `https://你的服务.up.railway.app` 填到 Vercel 前端的 **`VITE_API_BASE_URL`**（无末尾斜杠）。

4. **SQLite**：默认数据在容器内，重启可能丢失。若需持久化，在 Railway 为该服务添加 **Volume**，挂载到 `/app`（与 `WORKDIR` 一致）。

