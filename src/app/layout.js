import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ScrollMotion from '@/components/ScrollMotion';

export const metadata = {
  title: 'Zyventa | Creating healthy tomorrow',
  description: 'Zyventa is a pharmaceutical company headquartered in Dubai that develops its own brands of healthcare products with certified manufacturing partners.',
  icons: {
    icon: '/assets/logos/cropped-zyventa-logo-png1.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth" data-blue="logo" suppressHydrationWarning>
      <head>
        {/* Enable scroll motion before first paint; reduced-motion visitors get fades only */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add(window.matchMedia('(prefers-reduced-motion: reduce)').matches?'motion-reduce':'motion-ok')",
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased bg-brand-paper text-ink">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-white focus:px-4 focus:py-2 focus:text-brand-navy focus:rounded">Skip to content</a>
        <Header />
        <main id="main-content" className="flex-grow">
          {children}
        </main>
        <Footer />
        <ScrollMotion />
      </body>
    </html>
  );
}
