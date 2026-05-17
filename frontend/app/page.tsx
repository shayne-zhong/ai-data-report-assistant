const workflowSteps = [
  "上传 Excel/CSV",
  "识别字段与质量",
  "确认分析大纲",
  "生成 HTML 报告",
  "导出 PDF"
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <section className="mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-6 py-12">
        <div className="mb-10">
          <p className="mb-3 text-sm font-medium text-teal-700">
            MVP 项目骨架
          </p>
          <h1 className="max-w-3xl text-4xl font-semibold leading-tight text-slate-950">
            AI 数据报告生成助手
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            当前版本已初始化前端与后端工程骨架。后续会在这里接入文件上传、
            字段识别、分析大纲、报告预览和 PDF 导出流程。
          </p>
          <a
            className="mt-8 inline-flex rounded-md bg-teal-600 px-5 py-3 text-sm font-medium text-white shadow-sm hover:bg-teal-700"
            href="/upload"
          >
            上传数据文件
          </a>
        </div>

        <div className="grid gap-4 md:grid-cols-5">
          {workflowSteps.map((step, index) => (
            <div
              className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
              key={step}
            >
              <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-full bg-teal-600 text-sm font-semibold text-white">
                {index + 1}
              </div>
              <p className="text-sm font-medium text-slate-900">{step}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
