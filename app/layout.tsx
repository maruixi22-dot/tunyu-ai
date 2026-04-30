import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "吞玉AI - AI落地，不止于工具",
  description: "吞玉创意研究院 — AI落地赋能、品牌全案策划、短视频营销、IP孵化、企业深度咨询。",
  keywords: "AI, OpenClaw, AI助手, 人工智能, 品牌策划, AI咨询",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
