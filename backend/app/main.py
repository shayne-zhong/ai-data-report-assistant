from pathlib import Path
from uuid import uuid4

from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="AI 数据报告生成助手 API",
    version="0.1.0",
    description="MVP 项目骨架，当前提供健康检查和文件上传接口。",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_DIR = Path(__file__).resolve().parents[1] / "uploads"
SUPPORTED_EXTENSIONS = {".xlsx": "xlsx", ".csv": "csv"}


@app.get("/health")
def health_check() -> dict[str, str]:
    return {"status": "ok", "service": "ai-data-report-assistant-api"}


@app.post("/api/files/upload")
async def upload_file(file: UploadFile = File(...)) -> dict[str, str | int]:
    original_name = Path(file.filename or "").name
    suffix = Path(original_name).suffix.lower()

    if suffix not in SUPPORTED_EXTENSIONS:
        raise HTTPException(status_code=400, detail="仅支持 .xlsx 和 .csv 文件")

    file_id = str(uuid4())
    stored_name = f"{file_id}{suffix}"
    UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
    stored_path = UPLOAD_DIR / stored_name

    file_size = 0
    with stored_path.open("wb") as target:
        while chunk := await file.read(1024 * 1024):
            file_size += len(chunk)
            target.write(chunk)

    if file_size == 0:
        stored_path.unlink(missing_ok=True)
        raise HTTPException(status_code=400, detail="文件为空，请上传包含数据的文件")

    return {
        "file_id": file_id,
        "file_name": original_name,
        "file_size": file_size,
        "file_type": SUPPORTED_EXTENSIONS[suffix],
    }
