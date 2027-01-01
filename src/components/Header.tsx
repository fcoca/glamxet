import Cercador from './Cercador';
import textos from '../content/textos/general.json';
import { useCart } from './CartProvider';
import CartButton from './CartButton';

export default function Header() {
  const { totalItems } = useCart();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-glamxet-sand transition-all duration-300">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Navegació principal">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <a href="/" className="flex flex-shrink-0 items-center gap-1 sm:gap-2 animate-fade-in" aria-label="GLAMXET - Inici">
            <img src="/images/logo-arbres.png" alt="" className="h-9 sm:h-16 w-auto" />
            <img src="/images/logo-nom.png" alt="glamxet" className="h-7 sm:h-11 w-auto" />
          </a>

          <div className="hidden md:flex items-center gap-8">
            <a href="/elaborades" className="font-body text-sm font-semibold text-glamxet-charcoalLight hover:text-glamxet-charcoal py-1 border-b-2 border-transparent hover:border-glamxet-terracotta">{textos.menu.elaborades}</a>
            <a href="/senzilles" className="font-body text-sm font-semibold text-glamxet-charcoalLight hover:text-glamxet-charcoal py-1 border-b-2 border-transparent hover:border-glamxet-terracotta">{textos.menu.senzilles}</a>
            <a href="/qui-soc" className="font-body text-sm font-semibold text-glamxet-charcoalLight hover:text-glamxet-charcoal py-1 border-b-2 border-transparent hover:border-glamxet-terracotta">{textos.menu.quiSoc}</a>
            <a href="/contacte" className="font-body text-sm font-semibold text-glamxet-charcoalLight hover:text-glamxet-charcoal py-1 border-b-2 border-transparent hover:border-glamxet-terracotta">{textos.menu.contacte}</a>
          </div>

          <div className="flex items-center gap-0 sm:gap-4">
            <select aria-label="Idioma" className="sm:hidden bg-transparent text-xs font-medium py-2"
              ref={(el) => { if (el) try { el.value = localStorage.getItem('glamxet-lang') || 'ca'; } catch {} }}
              onChange={(e) => { try { localStorage.setItem('glamxet-lang', e.target.value); } catch {} location.reload(); }}>
              <option value="ca">CA</option><option value="es">ES</option><option value="en">EN</option>
            </select>
            <div className="hidden sm:flex text-xs font-medium" aria-label="Idioma">
              {['ca', 'es', 'en'].map((l) => <button key={l} type="button" data-lang={l} lang={l} className="px-2 py-1 rounded-full uppercase hover:bg-glamxet-roseLight">{l}</button>)}
            </div>
            <Cercador />

            <a href="/la-meva-comanda" aria-label="La meva comanda" className="p-2 text-glamxet-charcoalLight hover:text-glamxet-terracotta transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="8" r="4" />
                <path strokeLinecap="round" d="M4 21c0-4 4-6 8-6s8 2 8 6" />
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