import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'موقع التوظيف العربي',
  description: 'منصة وظائف عربية لأصحاب العمل والباحثين عن فرص مهنية.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
