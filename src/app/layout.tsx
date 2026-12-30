import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Footer from '../components/components/Footer';
import Navbar from '../components/components/navbar';
import PageFade from '@/components/site/PageFade';
import ScrollMotion from '@/components/site/ScrollMotion';
import { stages } from '@/data/agencies';

const inter = Inter({ variable: '--font-inter', subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'The O’Gad Impact Group (TOIG)',
  description: 'TOIG builds the infrastructure African businesses run on: water, power, cold storage, workspaces and capital, built where businesses already are.',
};

// Only what the menu shows, so the full agency text stays out of the browser bundle
const agencies = stages.flatMap((s) => s.agencies).map(({ slug, name, category }) => ({ slug, name, category }));

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang='en' className={inter.variable} data-scroll-behavior='smooth'>
      <body className='antialiased'>
        <Navbar agencies={agencies} />
        <PageFade>{children}</PageFade>
        <Footer />
        <ScrollMotion />
      </body>
    </html>
  );
}
