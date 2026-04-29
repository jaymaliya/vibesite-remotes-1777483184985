import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'Remotes — AC Remote Controls',
  description: 'Shop universal and brand-specific air conditioning remote controls. Fast delivery, reliable performance.',
  keywords: 'AC remote, air conditioning remote, universal AC remote, buy AC remote online',
  openGraph: {
    title: 'Remotes — AC Remote Controls',
    description: 'Shop universal and brand-specific air conditioning remote controls.',
    type: 'website',
    siteName: 'Remotes',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Remotes — AC Remote Controls',
    description: 'Shop universal and brand-specific air conditioning remote controls.',
  },
  robots: 'index, follow',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-white text-black font-sans">
        <header className="border-b border-gray-100">
          <div className="mx-auto max-w-site px-6 h-16 flex items-center justify-between">
            <a href="/" className="text-lg font-semibold tracking-tight text-black">
              Remotes
            </a>
            <nav className="flex items-center gap-8">
              <a href="/#products" className="text-sm text-gray-500 hover:text-black transition-colors">Products</a>
              <a href="/#about" className="text-sm text-gray-500 hover:text-black transition-colors">About</a>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="border-t border-gray-100 mt-24">
          <div className="mx-auto max-w-site px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-sm font-medium text-black">Remotes</span>
            <p className="text-xs text-gray-400">&copy; {new Date().getFullYear()} Remotes. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
