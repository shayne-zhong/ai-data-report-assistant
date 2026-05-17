# AI 数据报告生成助手技术设计

## 1. 总体架构

系统采用前后端分离架构。

| 层级 | 技术选型 | 说明 |
| --- | --- | --- |
| 前端 | Next.js + React + Tailwind CSS | 页面、报告预览、图表展示和交互编辑 |
| 后端 | Python FastAPI | REST API、任务调度、业务编排 |
| 数据处理 | Pandas + OpenPyXL | 解析 Excel/CSV，生成字段画像和数据质量结果 |
| 图表 | ECharts | 前端渲染图表，后端生成 ECharts 配置 |
| PDF 导出 | Playwright | 服务端打开报告 HTML 页面并导出 PDF |
| 数据库 | PostgreSQL | 存储用户、文件、字段、报告、任务等结构化数据 |
| 文件存储 | 本地文件目录 | MVP 使用本地目录，后续可替换为 MinIO |

## 2. 推荐目录结构

```text
frontend/
  app/
    upload/
    files/[fileId]/
    outlines/[outlineId]/
    reports/[reportId]/
  components/
    upload/
    profile/
    outline/
    report/
    charts/
  lib/
    api.ts
    types.ts
    format.ts

backend/
  app/
    main.py
    api/
    core/
    models/
    schemas/
    services/
    repositories/
    workers/
  storage/
    uploads/
    exports/
```

## 3. 核心 API 草案

- `GET /health`：健康检查。
- `POST /api/files/upload`：上传 Excel/CSV 文件。
- `GET /api/files/{file_id}/profile`：获取字段识别与质量分析结果。
- `POST /api/files/{file_id}/outlines`：生成分析大纲。
- `POST /api/outlines/{outline_id}/confirm`：确认分析大纲。
- `POST /api/reports`：生成 HTML 报告。
- `POST /api/reports/{report_id}/modules/{module_id}/revise`：单模块 AI 修改。
- `POST /api/reports/{report_id}/exports/pdf`：导出 PDF。

## 4. 当前实现状态

当前版本仅实现工程骨架、健康检查和文件上传。后续应优先补齐统一 API 客户端、文件解析服务、字段画像服务和上传后的结果页。
