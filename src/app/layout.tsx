import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { AppDescription, AppName } from '@/constants/app';
import type { IRootLayoutProps } from '@/types/root-layout-props';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: AppName,
  description: AppDescription,
};

export default function RootLayout({ children }: IRootLayoutProps) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
