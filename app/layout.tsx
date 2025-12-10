import type { Metadata, Viewport } from 'next';
import { Providers } from '@/components/providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'Stress Relief - Chăm sóc tinh thần mỗi ngày',
  description: 'Ứng dụng giúp bạn giảm căng thẳng và lo âu thông qua các nhiệm vụ gamified, AI chatbot và kết nối chuyên gia.',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Stress Relief',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#10B981',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body className="min-h-screen bg-gray-50 antialiased">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
