import { config } from '@fortawesome/fontawesome-svg-core';
import '@fortawesome/fontawesome-svg-core/styles.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

config.autoAddCss = false;

const inter = Inter({
  subsets: ['latin'],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Swapnil Sahare | Full Stack Developer',
  description:
    'Portfolio of Swapnil Sahare, Full Stack Developer. Explore projects in Next.js, React, Node.js, and Tailwind CSS. Open to opportunities.',
  keywords: [
    'Swapnil Sahare',
    'Full Stack Developer',
    'React Developer',
    'Next.js Developer',
    'MERN Stack',
    'Web Developer Portfolio',
    'Open to Opportunities',
  ],
  authors: [{ name: 'Swapnil Sahare', url: 'https://www.swapnilsahare.in' }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}
