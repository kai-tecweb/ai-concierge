import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Concierge | 問い合わせ対応AI",
  description: "AIが問い合わせへの返信案を自動生成する問い合わせ管理システム",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
