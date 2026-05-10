'use client';

import { JetBrains_Mono, Noto_Sans_SC } from 'next/font/google';
import './globals.css';

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

const notoSansSC = Noto_Sans_SC({
  subsets: ['latin'],
  variable: '--font-sans',
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className={`${jetbrainsMono.variable} ${notoSansSC.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
