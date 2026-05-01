import type { Metadata } from "next";

import "../styles/index.css";

export const metadata: Metadata = {
  title: "AR Calendar",
  description: "Calendar application",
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
