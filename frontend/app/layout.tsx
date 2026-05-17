import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI 数据报告生成助手",
  description: "上传 Excel/CSV，生成数据分析报告。"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
