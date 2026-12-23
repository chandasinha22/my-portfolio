import { Analytics } from '@vercel/analytics/react';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { cn } from '@/lib/utils';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/sonner';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: {
    default: 'Chanda Sinha - Software Developer | Python Backend | AI Output Evaluation',
    template: '%s | Chanda Sinha',
  },
  description:
    'Portfolio of Chanda Sinha, a software developer working with Python, TypeScript and SQL. Built a platform for 8,000+ users and a framework to evaluate AI-generated responses.',
  keywords: [
    'Chanda Sinha',
    'Software Developer',
    'Python Developer',
    'Backend Developer',
    'AI Output Evaluation',
    'Data Analyst',
    'Next.js',
    'PostgreSQL',
    'Portfolio',
  ],
  authors: [{ name: 'Chanda Sinha' }],
  creator: 'Chanda Sinha',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no"
        />
      </head>
      <body className={cn('min-h-screen bg-background font-sans antialiased', inter.variable)}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <main className="flex min-h-screen flex-col">{children}</main>
          <Toaster />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}