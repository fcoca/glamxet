export default function Footer() {
  return (
    <footer className="bg-glamxet-charcoal text-glamxet-cream relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-glamxet-terracotta via-glamxet-mustard to-glamxet-sage" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-1">
            <a href="/" className="flex items-center gap-2 mb-6" aria-label="GLAMXET - Inici">
              <svg className="w-10 h-10 text-glamxet-terracottaLight" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M60 15 L30 75 L90 75 Z" stroke="#D47B4A" strokeWidth="3" fill="#FDF8F3"/>
                <path d="M45 75 L35 95" stroke="#8BA896" strokeWidth="2.5" strokeLinecap="round"/>
                <path d="M55 75 L50 95" stroke="#8BA896" strokeWidth="2.5" strokeLinecap="round"/>
                <path d="M65 75 L70 95" stroke="#8BA896" strokeWidth="2.5" strokeLinecap="round"/>
                <path d="M75 75 L85 95" stroke="#8BA896" strokeWidth="2.5" strokeLinecap="round"/>
                <circle cx="90" cy="25" r="12" fill="#D4A84A"/>
                <text x="60" y="110" fontFamily="Georgia, serif" fontSize="11" fontWeight="600" fill="#3D3D3D" textAnchor="middle">GLAMXET</text>
              </svg>
              <span className="font-display font-semibold text-xl text-glamxet-cream">GLAMXET</span>
            </a>
            
            <p className="font-accent italic text-glamxet-sand text-sm sm:text-base leading-relaxed mb-6">
              "Companys tèxtils per l'aventura de jugar, expressar-se i entendre el món"
            </p>
            
            <p className="font-body text-glamxet-sand/80 text-sm leading-relaxed">
              Sònia Rodríguez — Creadora de personatges tèxtils, generadora d'imaginació i teixidora de somnis.
            </p>
          </div>

          <nav className="lg:col-span-1" aria-label="Enllaços web">
            <h3 className="font-display font-semibold text-glamxet-cream mb-4">Navegació</h3>
            <ul className="space-y-3 font-body text-sm">
              <li><a href="/elaborades" className="text-glamxet-sand/80 hover:text-glamxet-terracottaLight transition-colors">Elaborades (Premium)</a></li>
              <li><a href="/senzilles" className="text-glamxet-sand/80 hover:text-glamxet-terracottaLight transition-colors">Senzilles (Accessibles)</a></li>
              <li><a href="/qui-soc" className="text-glamxet-sand/80 hover:text-glamxet-terracottaLight transition-colors">Qui sóc</a></li>
              <li><a href="/contacte" className="text-glamxet-sand/80 hover:text-glamxet-terracottaLight transition-colors">Contacte</a></li>
            </ul>
          </nav>

          <div className="lg:col-span-1" aria-label="Informació de contacte">
            <h3 className="font-display font-semibold text-glamxet-cream mb-4">Contacte</h3>
            <ul className="space-y-3 font-body text-sm text-glamxet-sand/80">
              <li className="flex items-center gap-2">
                <svg className="w-5 h-5 text-glamxet-terracottaLight flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:glamxet@gmail.com" className="hover:text-glamxet-terracottaLight transition-colors">glamxet@gmail.com</a>
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-5 h-5 text-glamxet-terracottaLight flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="tel:+34606903663" className="hover:text-glamxet-terracottaLight transition-colors">606 90 36 63</a>
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-5 h-5 text-glamxet-terracottaLight flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
                </svg>
                <span>Taller a Catalunya</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-1" aria-label="Xarxes socials i subscripció">
            <h3 className="font-display font-semibold text-glamxet-cream mb-4">Connecta</h3>
            <div className="flex gap-4 mb-6">
              <a href="https://instagram.com/amblaltrama" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-glamxet-charcoalLight/30 hover:bg-glamxet-terracotta/30 transition-colors text-glamxet-sand hover:text-glamxet-cream" aria-label="Instagram @amblaltrama">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689-.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.441s.645 1.441 1.441 1.441c.795 0 1.439-.645 1.439-1.441s-.644-1.441-1.439-1.441z"/>
                </svg>
              </a>
            </div>

            <form action="https://formspree.io/f/glamxet-newsletter" method="POST" className="space-y-3" aria-label="Subscripció al butlletí">
              <label htmlFor="email-footer" className="sr-only">Email per al butlletí</label>
              <input type="email" id="email-footer" name="email" placeholder="El teu email" className="input-field bg-glamxet-charcoalLight/20 border-glamxet-charcoalLight/30 text-glamxet-cream placeholder-glamxet-sand/60 focus:ring-glamxet-terracotta" required />
              <button type="submit" className="btn-primary w-full text-sm">Subscriure'm</button>
              <p className="text-xs text-glamxet-sand/60 text-center">Rebràs novetats i històries del taller. Sense spam.</p>
            </form>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-glamxet-charcoalLight/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-body text-xs text-glamxet-sand/60">
              © 2025 GLAMXET. Tots els drets reservats. Fet a mà amb ❤️ a Catalunya.
            </p>
            <div className="flex items-center gap-6 font-body text-xs text-glamxet-sand/60">
              <a href="/privacitat" className="hover:text-glamxet-terracottaLight transition-colors">Privacitat</a>
              <a href="/condicions" className="hover:text-glamxet-terracottaLight transition-colors">Condicions</a>
              <a href="/cookies" className="hover:text-glamxet-terracottaLight transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}