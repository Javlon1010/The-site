import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Champion Shipping Logistics LLC | Nationwide Vehicle Transport',
  description: 'Premium nationwide vehicle shipping services with reliable door-to-door transport, real-time tracking, and exceptional customer care.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
