import tarifes from '../content/textos/enviament.json';
import { CartProvider } from './CartProvider';
import { useCart } from './CartProvider';
import { formatPrice } from './utils/formatPrice';

function CartPageContingut() {
  const { state, removeItem, updateQuantity, clearCart, subtotal, totalItems } = useCart();
  const { items } = state;

  if (items.length === 0) {
    return (
      <section className="section-container text-center py-24" aria-labelledby="empty-cart-title">
        <svg className="w-24 h-24 mx-auto text-glamxet-sand mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
        <h1 id="empty-cart-title" className="font-display text-3xl text-glamxet-charcoal mb-4">El carret està buit</h1>
        <p className="font-body text-glamxet-charcoalLight mb-8 max-w-md mx-auto">
          Encara no has afegit cap company tèxtil. Explora les nostres creacions i troba el teu company perfecte.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="/elaborades" className="btn-primary">Veure Elaborades (Premium)</a>
          <a href="/senzilles" className="btn-outline">Veure Senzilles (Accessibles)</a>
        </div>
      </section>
    );
  }

  return (
    <section className="section-container" aria-labelledby="cart-title">
      <h1 id="cart-title" className="font-display text-3xl sm:text-4xl text-glamxet-charcoal mb-8">El meu carret</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
        <div className="lg:col-span-2">
          <ul className="space-y-4" role="list" aria-label="Productes al carret">
            {items.map((item) => (
              <li key={item.id} className="flex flex-col sm:flex-row gap-4 bg-glamxet-white rounded-2xl p-4 sm:p-6 shadow-soft">
                <div className="relative w-full sm:w-24 h-32 sm:h-auto aspect-[4/5] flex-shrink-0">
                  <img 
                    src={item.imatge} 
                    alt={item.nom + " - " + item.quantitat + " unitats"}
                    className="w-full h-full object-cover rounded-xl"
                    loading="lazy"
                  />
                </div>
                
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h2 className="font-display text-lg sm:text-xl text-glamxet-charcoal mb-1">{item.nom}</h2>
                    <p className="font-body text-sm text-glamxet-terracotta font-medium">{formatPrice(item.preu)}</p>
                  </div>
                  
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-glamxet-sand">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantitat - 1)}
                        disabled={item.quantitat <= 1}
                        className="p-2 rounded-lg bg-glamxet-sand text-glamxet-charcoal hover:bg-glamxet-terracottaLight hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        ariaLabel={"Disminuir quantitat de " + item.nom}
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                        </svg>
                      </button>
                      <span className="font-body font-medium text-glamxet-charcoal w-10 text-center">{item.quantitat}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantitat + 1)}
                        className="p-2 rounded-lg bg-glamxet-sand text-glamxet-charcoal hover:bg-glamxet-terracottaLight hover:text-white transition-colors"
                        ariaLabel={"Augmentar quantitat de " + item.nom}
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                      </button>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <span className="font-display font-semibold text-xl text-glamxet-charcoal">
                        {formatPrice(item.preu * item.quantitat)}
                      </span>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="p-2 text-glamxet-charcoalLight hover:text-glamxet-rose transition-colors rounded-lg hover:bg-glamxet-roseLight"
                        ariaLabel={"Eliminar " + item.nom + " del carret"}
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          
          <div className="mt-6 text-right">
            <button
              onClick={clearCart}
              className="font-body text-sm text-glamxet-charcoalLight hover:text-glamxet-rose transition-colors"
            >
              Buidar el carret
            </button>
          </div>
        </div>

        <aside className="bg-glamxet-white rounded-2xl p-6 sm:p-8 shadow-soft lg:sticky lg:top-24">
          <h2 className="font-display text-xl text-glamxet-charcoal mb-6">Resum del carret</h2>
          
            <div className="mb-4 rounded-2xl bg-glamxet-sageLight p-3 text-sm font-semibold" role="status">
              {subtotal >= tarifes.peninsulaGratis
                ? <span>Ja tens enviament gratuït a la península!</span>
                : <><span>Et falten per l’enviament gratuït a la península:</span> <span>{(tarifes.peninsulaGratis - subtotal).toFixed(2).replace('.', ',')} €</span></>}
              <div className="mt-2 h-1.5 rounded-full bg-white"><div className="h-full rounded-full bg-glamxet-sage" style={{ width: `${Math.min(100, (subtotal / tarifes.peninsulaGratis) * 100)}%` }} /></div>
            </div>
          <dl className="space-y-3 mb-6">
            <div className="flex justify-between">
              <dt className="font-body text-glamxet-charcoalLight">Subtotal ({totalItems} articles)</dt>
              <dd className="font-body font-medium text-glamxet-charcoal">{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="font-body text-glamxet-charcoalLight">Enviament</dt>
              <dd className="font-body font-medium text-glamxet-charcoal">
                {subtotal >= tarifes.peninsulaGratis ? <span className="text-glamxet-sage">Gratuït</span> : <span>{formatPrice(tarifes.peninsulaCost)}</span>}
              </dd>
            </div>
            <p className="text-xs text-glamxet-charcoalLight">Preus amb IVA inclòs</p>
          </dl>
          
          <div className="border-t border-glamxet-sand pt-4 mb-6">
            <div className="flex justify-between text-xl">
              <dt className="font-display font-semibold text-glamxet-charcoal">Total</dt>
              <dd className="font-display font-semibold text-glamxet-terracotta">
                {formatPrice(subtotal + (subtotal >= tarifes.peninsulaGratis ? 0 : tarifes.peninsulaCost))}
              </dd>
            </div>
            <p className="text-xs text-center text-glamxet-charcoalLight mt-2">Total per a la península, gratuït a partir de {tarifes.peninsulaGratis} €. Balears, Canàries i UE: {formatPrice(tarifes.foraCost)}, gratuït a partir de {tarifes.foraGratis} €.</p>
          </div>

          <a 
            href="/checkout" 
            className="btn-primary w-full py-4 text-lg block text-center mb-4"
          >
            Portar-los a casa
          </a>
          <a href="/elaborades" className="block text-center rounded-2xl bg-glamxet-roseLight text-glamxet-charcoal py-3 mt-3 text-sm font-semibold">Conèixer més personatges</a>
          
          <p className="text-xs text-center text-glamxet-charcoalLight">
            Pagament segur: targeta, Bizum o PayPal
          </p>
        </aside>
      </div>
    </section>
  );
}

export default function CartPage() {
  return (
    <CartProvider>
      <div className="stitch-compra"><CartPageContingut /></div>
    </CartProvider>
  );
}
