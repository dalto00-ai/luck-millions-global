import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LUCK MILLIONS",
  description: "AI Powered Lottery Predictions",
};

export default async function RootLayout({
  children,
  params
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-zinc-950 text-zinc-900 dark:text-zinc-50 min-h-screen flex justify-center`}
      >
        <NextIntlClientProvider messages={messages}>
          <div className="w-full max-w-md bg-white dark:bg-black min-h-screen shadow-2xl overflow-hidden relative">
            {children}
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
