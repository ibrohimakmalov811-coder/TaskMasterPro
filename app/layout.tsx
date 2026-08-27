import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'TaskMaster Pro | Modern Kanban & Productivity Suite',
  description: 'Full-featured task management and kanban board built with Next.js 15, TypeScript & Tailwind CSS',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-screen bg-[#090e17] text-[#f8fafc] antialiased">
        {children}
      </body>
    </html>
  );
}
