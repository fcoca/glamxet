import { CartProvider } from './CartProvider';
import { CartSidebarProvider } from './CartSidebar';
import Header from './Header';
import Footer from './Footer';
import CartSidebar from './CartSidebar';
import type { ReactNode } from 'react';

interface Props {
  title: string;
  description?: string;
  image?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  noIndex?: boolean;
  children: ReactNode;
  pathname?: string;
  site?: string;
}

function getCanonicalURL(pathname: string) {
  return `https://glamxet.cat${pathname}`;
}

function getOgImageURL(image: string, site: string) {
  return new URL(image, site).href;
}

export default function Layout({ 
  title, 
  description = 'GLAMXET - Companys tèxtils artesanals fets a mà per Sònia Rodríguez. Personatges tèxtils premium i accessibles per jugar, expressar-se i entendre el món.',
  image = '/images/og-default.jpg',
  type = 'website',
  publishedTime,
  modifiedTime,
  noIndex = false,
  children,
  pathname = '/',
  site = 'https://glamxet.cat'
}: Props) {
  const canonicalURL = getCanonicalURL(pathname);
  const ogImageURL = getOgImageURL(image, site);

  return (
    <html lang="ca" className="scroll-smooth">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="generator" content="Astro" />
        
        <title>{title} | GLAMXET</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={canonicalURL} />
        {noIndex && <meta name="robots" content="noindex, nofollow" />}
        
        <meta property="og:type" content={type} />
        <meta property="og:url" content={canonicalURL} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={ogImageURL} />
        <meta property="og:site_name" content="GLAMXET" />
        {publishedTime && <meta property="article:published_time" content={publishedTime} />}
        {modifiedTime && <meta property="article:modified_time" content={modifiedTime} />}
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={ogImageURL} />
        
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://js.stripe.com" />
        <link rel="preconnect" href="https://www.paypal.com" />
        
        <link rel="stylesheet" href="/src/styles/global.css" />
      </head>
      <body className="font-body text-glamxet-charcoal bg-glamxet-cream">
        <script
          dangerouslySetInnerHTML={{
            __html: `window.__GLAMXET_CART__ = JSON.parse(localStorage.getItem('glamxet-cart') || '[]');`
          }}
        />
        
        <CartProvider>
          <CartSidebarProvider>
            <Header />
            <main>{children}</main>
            <Footer />
            <CartSidebar />
          </CartSidebarProvider>
        </CartProvider>
        
        <script
          dangerouslySetInnerHTML={{
            __html: `
              document.addEventListener('DOMContentLoaded', () => {
                const overlay = document.getElementById('overlay');
                const mobileMenu = document.getElementById('mobile-menu');
                const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
                
                function closeMobileMenu() {
                  overlay?.classList.add('hidden');
                  overlay?.classList.remove('opacity-100');
                  mobileMenu?.classList.add('hidden');
                  mobileMenuToggle?.setAttribute('aria-expanded', 'false');
                }
                
                mobileMenuToggle?.addEventListener('click', () => {
                  const isOpen = mobileMenu?.classList.toggle('hidden') === false;
                  mobileMenuToggle.setAttribute('aria-expanded', String(isOpen));
                  overlay?.classList.toggle('hidden', !isOpen);
                  setTimeout(() => overlay?.classList.toggle('opacity-100', isOpen), 10);
                });
                
                overlay?.addEventListener('click', closeMobileMenu);
                
                document.addEventListener('keydown', (e) => {
                  if (e.key === 'Escape') closeMobileMenu();
                });
              });
            `
          }}
        />
      </body>
    </html>
  );
}