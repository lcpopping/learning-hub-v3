import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AI Learning Hub - OpenCLAUDE & Claude Code 学习资源",
  description: "聚合高质量的 AI 编程工具学习资料，帮助初学者系统学习 OpenCLAUDE、Claude Code 等工具",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className={inter.className}>{children}</body>
    </html>
  );
}