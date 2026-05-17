"use client";

import { FormEvent, useState } from "react";

type UploadResult = {
  file_id: string;
  file_name: string;
  file_size: number;
  file_type: string;
};

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000";

const supportedExtensions = [".xlsx", ".csv"];

function formatFileSize(size: number) {
  if (size < 1024) {
    return `${size} B`;
  }

  if (size < 1024 * 1024) {
    return `${(size / 1024).toFixed(1)} KB`;
  }

  return `${(size / 1024 / 1024).toFixed(1)} MB`;
}

function getFileExtension(fileName: string) {
  const dotIndex = fileName.lastIndexOf(".");
  return dotIndex >= 0 ? fileName.slice(dotIndex).toLowerCase() : "";
}

export default function UploadPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<UploadResult | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setResult(null);

    if (!selectedFile) {
      setError("请先选择一个 Excel 或 CSV 文件");
      return;
    }

    const extension = getFileExtension(selectedFile.name);
    if (!supportedExtensions.includes(extension)) {
      setError("格式不支持，请上传 .xlsx 或 .csv 文件");
      return;
    }

    if (selectedFile.size === 0) {
      setError("文件为空，请上传包含数据的文件");
      return;
    }

    const formData = new FormData();
    formData.append("file", selectedFile);

    setIsUploading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/files/upload`, {
        method: "POST",
        body: formData
      });

      const payload = await response.json();

      if (!response.ok) {
        setError(payload.detail ?? "上传失败，请稍后重试");
        return;
      }

      setResult(payload);
      setSelectedFile(null);
    } catch {
      setError("无法连接后端服务，请确认 FastAPI 已启动");
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-3xl">
        <a className="text-sm font-medium text-teal-700" href="/">
          返回首页
        </a>

        <section className="mt-8 rounded-lg border border-slate-200 bg-white p-8 shadow-sm">
          <p className="text-sm font-medium text-teal-700">文件上传</p>
          <h1 className="mt-3 text-3xl font-semibold text-slate-950">
            上传 Excel/CSV 数据文件
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            当前支持 .xlsx 和 .csv 文件。上传成功后，后端会保存文件并返回文件信息。
          </p>

          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-800">
                选择文件
              </span>
              <input
                accept=".xlsx,.csv"
                className="block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 file:mr-4 file:rounded-md file:border-0 file:bg-teal-50 file:px-4 file:py-2 file:text-sm file:font-medium file:text-teal-700 hover:file:bg-teal-100"
                onChange={(event) => {
                  setError("");
                  setResult(null);
                  setSelectedFile(event.target.files?.[0] ?? null);
                }}
                type="file"
              />
            </label>

            {selectedFile ? (
              <div className="rounded-md bg-slate-50 p-4 text-sm text-slate-700">
                已选择：{selectedFile.name}，大小：
                {formatFileSize(selectedFile.size)}
              </div>
            ) : null}

            {error ? (
              <div className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                {error}
              </div>
            ) : null}

            <button
              className="inline-flex rounded-md bg-teal-600 px-5 py-3 text-sm font-medium text-white shadow-sm hover:bg-teal-700 disabled:cursor-not-allowed disabled:bg-slate-400"
              disabled={isUploading}
              type="submit"
            >
              {isUploading ? "上传中..." : "上传文件"}
            </button>
          </form>
        </section>

        {result ? (
          <section className="mt-6 rounded-lg border border-teal-200 bg-teal-50 p-6">
            <h2 className="text-lg font-semibold text-teal-950">上传成功</h2>
            <dl className="mt-4 grid gap-3 text-sm text-teal-900 sm:grid-cols-2">
              <div>
                <dt className="font-medium">file_id</dt>
                <dd className="mt-1 break-all">{result.file_id}</dd>
              </div>
              <div>
                <dt className="font-medium">文件名</dt>
                <dd className="mt-1">{result.file_name}</dd>
              </div>
              <div>
                <dt className="font-medium">文件大小</dt>
                <dd className="mt-1">{formatFileSize(result.file_size)}</dd>
              </div>
              <div>
                <dt className="font-medium">文件类型</dt>
                <dd className="mt-1">{result.file_type}</dd>
              </div>
            </dl>
          </section>
        ) : null}
      </div>
    </main>
  );
}
