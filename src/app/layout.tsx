import type { Metadata } from 'next';
import { Roboto, Orbitron } from 'next/font/google'; 
import './globals.css';
import Footer from './layout/Footer';
import Navbar from './layout/Navbar';
import WhatsAppIcon from './layout/WhatsAppIcon';

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
  variable: '--font-roboto',
});

const orbitron = Orbitron({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-orbitron',
});

export const metadata: Metadata = {
  title: 'DIGITAL OTTERS | Building Digital Futures',
  description: 'AI-powered solutions and scalable digital experiences.',
  icons: {
    icon: '/', 
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${roboto.variable} ${orbitron.variable}`}>
      <body className="min-h-screen bg-[#020617]">
        <Navbar />
        <main className="relative">
          {children}
        </main>
        <Footer/>
        <WhatsAppIcon/>
      </body>
    </html>
  );
}