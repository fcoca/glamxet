import textos from '../content/textos/general.json';
import { useCart } from './CartProvider';
import CartButton from './CartButton';

export default function Header() {
  const { totalItems } = useCart();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-glamxet-cream/95 backdrop-blur-sm border-b border-glamxet-sand transition-all duration-300">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Navegació principal">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <a href="/" className="flex items-center gap-2 animate-fade-in" aria-label="GLAMXET - Inici">
            <svg className="w-10 h-10 sm:w-12 sm:h-12 text-glamxet-terracotta" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M60 15 L30 75 L90 75 Z" stroke="#D47B4A" strokeWidth="3" fill="#FDF8F3"/>
              <path d="M45 75 L35 95" stroke="#8BA896" strokeWidth="2.5" strokeLinecap="round"/>
              <path d="M55 75 L50 95" stroke="#8BA896" strokeWidth="2.5" strokeLinecap="round"/>
              <path d="M65 75 L70 95" stroke="#8BA896" strokeWidth="2.5" strokeLinecap="round"/>
              <path d="M75 75 L85 95" stroke="#8BA896" strokeWidth="2.5" strokeLinecap="round"/>
              <circle cx="90" cy="25" r="12" fill="#D4A84A"/>
              <text x="60" y="110" fontFamily="Georgia, serif" fontSize="11" fontWeight="600" fill="#3D3D3D" textAnchor="middle">GLAMXET</text>
            </svg>
            <span className="font-display font-semibold text-xl sm:text-2xl text-glamxet-charcoal hidden sm:block">GLAMXET</span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            <a href="/elaborades" className="font-body text-sm font-medium text-glamxet-charcoalLight hover:text-glamxet-terracotta transition-colors">{textos.menu.elaborades}</a>
            <a href="/senzilles" className="font-body text-sm font-medium text-glamxet-charcoalLight hover:text-glamxet-terracotta transition-colors">{textos.menu.senzilles}</a>
            <a href="/qui-soc" className="font-body text-sm font-medium text-glamxet-charcoalLight hover:text-glamxet-terracotta transition-colors">{textos.menu.quiSoc}</a>
            <a href="/contacte" className="font-body text-sm font-medium text-glamxet-charcoalLight hover:text-glamxet-terracotta transition-colors">{textos.menu.contacte}</a>
          </div>

          <div className="flex items-center gap-4">
            <a href="https://instagram.com/amblaltrama" target="_blank" rel="noopener noreferrer" className="p-2 text-glamxet-charcoalLight hover:text-glamxet-rose transition-colors" aria-label="Instagram @amblaltrama">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689-.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.441s.645 1.441 1.441 1.441c.795 0 1.439-.645 1.439-1.441s-.644-1.441-1.439-1.441z"/>
              </svg>
            </a>

            <CartButton />

            <button id="mobile-menu-toggle" className="md:hidden p-2 text-glamxet-charcoal hover:text-glamxet-terracotta transition-colors" aria-label="Obrir menú" aria-expanded="false" aria-controls="mobile-menu">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        <div id="mobile-menu" className="md:hidden hidden overflow-hidden transition-all duration-300 bg-glamxet-cream border-t border-glamxet-sand">
          <div className="py-4 space-y-2">
            <a href="/elaborades" className="block px-4 py-2 font-body text-glamxet-charcoal hover:bg-glamxet-sand hover:text-glamxet-terracotta rounded-lg transition-colors">{textos.menu.elaborades}</a>
            <a href="/senzilles" className="block px-4 py-2 font-body text-glamxet-charcoal hover:bg-glamxet-sand hover:text-glamxet-terracotta rounded-lg transition-colors">{textos.menu.senzilles}</a>
            <a href="/qui-soc" className="block px-4 py-2 font-body text-glamxet-charcoal hover:bg-glamxet-sand hover:text-glamxet-terracotta rounded-lg transition-colors">{textos.menu.quiSoc}</a>
            <a href="/contacte" className="block px-4 py-2 font-body text-glamxet-charcoal hover:bg-glamxet-sand hover:text-glamxet-terracotta rounded-lg transition-colors">{textos.menu.contacte}</a>
          </div>
        </div>
      </nav>
    </header>
  );
}