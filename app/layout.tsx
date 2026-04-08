import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'JustGet',
  description: 'A simple shopping list app',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
