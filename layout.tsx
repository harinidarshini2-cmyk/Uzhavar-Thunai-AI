import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import AppProviders from '@/components/providers/AppProviders';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import './globals.css';

const sans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'Uzhavar Thunai AI | உழவர் துணை AI',
  description: 'AI-Powered Farmer Decision Intelligence (SIH26132)',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ta" className={sans.variable}>
      <body className="flex min-h-screen flex-col antialiased">
        <AppProviders>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </AppProviders>
      </body>
    </html>
  );
}
