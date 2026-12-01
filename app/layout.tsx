// @ts-nocheck

import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html>
      <body className="min-h-screen w-full flex grid-rows-1 ">{children}</body>
    </html>
  );
}
