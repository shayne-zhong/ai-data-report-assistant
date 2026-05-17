# AI 数据报告生成助手

这是一个按照 `docs/TECH_DESIGN.md` 初始化的 MVP 项目骨架。

当前包含：

- `frontend`：Next.js + React + Tailwind CSS 前端骨架。
- `backend`：Python FastAPI 后端骨架。
- 后端健康检查接口：`GET /health`。
- 后端文件上传接口：`POST /api/files/upload`。
- 前端首页：`http://localhost:3000`。
- 前端上传页：`http://localhost:3000/upload`。

## 目录结构

```text
.
├── backend/
│   ├── app/
│   │   └── main.py
│   ├── uploads/
│   └── requirements.txt
├── frontend/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── upload/page.tsx
│   └── package.json
├── docs/
│   └── TECH_DESIGN.md
├── PRD.md
└── README.md
```

## 启动后端

```bash
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

验证健康检查：

```bash
curl http://localhost:8000/health
```

## 启动前端

```bash
cd frontend
npm install
npm run dev
```

访问：

```text
http://localhost:3000
```

## 本地验证清单

1. 后端启动后访问 `http://localhost:8000/health`，应返回 `status: ok`。
2. 前端启动后访问 `http://localhost:3000`，应看到“AI 数据报告生成助手”首页。
3. 访问 `http://localhost:3000/upload`，选择 `.xlsx` 或 `.csv` 文件上传。
4. 上传成功后，页面应展示 `file_id`、文件名、文件大小和文件类型。
5. 当前版本尚未实现字段识别、报告生成和 PDF 导出业务功能。
