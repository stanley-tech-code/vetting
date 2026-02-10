import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Crash - Play & Win',
  description: 'The most thrilling Crash game in Kenya. Win up to 3000x your stake!',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased bg-[#0B0E14] text-white`}>{children}</body>
    </html>
  );
}
