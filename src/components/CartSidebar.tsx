import { createContext, useContext, useEffect, useState } from 'react';
import type { CartState, CartItem } from './CartProvider';

interface CartSidebarContextValue {
  state: CartState;
  closeCart: () => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantitat: number) => void;
  clearCart: () => void;
  subtotal: number;
}

const CartSidebarContext = createContext<CartSidebarContextValue | null>(null);

export function useCartSidebar() {
  const context = useContext(CartSidebarContext);
  if (!context) {
    throw new Error('useCartSidebar ha de ser usat dins d\'un CartSidebarProvider');
  }
  return context;
}

interface CartSidebarProviderProps {
  children: ReactNode;
  state: CartState;
  closeCart: () => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantitat: number) => void;
  clearCart: () => void;
  subtotal: number;
}

export function CartSidebarProvider({ children, state, closeCart, removeItem, updateQuantity, clearCart, subtotal }: CartSidebarProviderProps) {
  return (
    <CartSidebarContext.Provider value={{ state, closeCart, removeItem, updateQuantity, clearCart, subtotal }}>
      {children}
    </CartSidebarContext.Provider>
  );
}

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('ca-ES', { style: 'currency', currency: 'EUR' }).format(price);
}

function CartSidebarContent() {
  const { state, closeCart, removeItem, updateQuantity, clearCart, subtotal } = useCartSidebar();
  const { items, isOpen } = state;
  const totalItems = items.reduce((sum, item) => sum + item.quantitat, 0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || !isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Carret de compra">
      <div className="fixed inset-0 bg-black/50 animate-fade-in" onClick={closeCart} aria-hidden="true" />
      
      <aside className="relative w-full max-w-sm bg-glamxet-cream shadow-lg flex flex-col h-full animate-slide-in-right z-10">
        <header className="flex items-center justify-between p-4 border-b border-glamxet-sand bg-glamxet-white">
          <h2 className="font-display text-xl text-glamxet-charcoal">El meu carret</h2>
          <button 
            onClick={closeCart} 
            className="p-2 text-glamxet-charcoal hover:text-glamxet-terracotta transition-colors rounded-lg hover:bg-glamxet-sand"
            ariaLabel="Tancar carret"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {items.length === 0 ? (
            <div className="text-center py-12">
              <svg className="w-16 h-16 mx-auto text-glamxet-sand mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <p className="font-body text-glamxet-charcoalLight">El carret està buit</p>
              <p className="font-body text-sm text-glamxet-charcoalLight/70 mt-1">Afegeix els teus companys tèxtils preferits</p>
            </div>
          ) : (
            <ul className="space-y-4" role="list" aria-label="Productes al carret">
              {items.map((item: CartItem) => (
                <li key={item.id} className="flex gap-3 bg-glamxet-white rounded-xl p-3 shadow-soft">
                  <img 
                    src={item.imatge} 
                    alt={item.nom + ' - ' + item.quantitat + ' unitats'}
                    className="w-16 h-20 object-cover rounded-lg flex-shrink-0"
                    loading="lazy"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display text-sm font-semibold text-glamxet-charcoal truncate">{item.nom}</h3>
                    <p className="font-body text-sm text-glamxet-terracotta font-medium">{formatPrice(item.preu)}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantitat - 1)}
                        disabled={item.quantitat <= 1}
                        className="p-1 rounded-lg bg-glamxet-sand text-glamxet-charcoal hover:bg-glamxet-terracottaLight hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        ariaLabel={'Disminuir quantitat de ' + item.nom}
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                        </svg>
                      </button>
                      <span className="font-body font-medium text-glamxet-charcoal w-8 text-center">{item.quantitat}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantitat + 1)}
                        className="p-1 rounded-lg bg-glamxet-sand text-glamxet-charcoal hover:bg-glamxet-terracottaLight hover:text-white transition-colors"
                        ariaLabel={'Augmentar quantitat de ' + item.nom}
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                      </button>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="ml-auto p-1 text-glamxet-charcoalLight hover:text-glamxet-rose transition-colors"
                        ariaLabel={'Eliminar ' + item.nom + ' del carret'}
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <footer className="p-4 border-t border-glamxet-sand bg-glamxet-white/50 space-y-4">
            <div className="flex justify-between text-glamxet-charcoal">
              <span className="font-body">Subtotal ({totalItems} articles)</span>
              <span className="font-display font-semibold text-lg">{formatPrice(subtotal)}</span>
            </div>
            <p className="text-xs text-center text-glamxet-charcoalLight">IVA inclòs · L’enviament es calcula al final</p>
            <a href="/checkout" className="btn-primary w-full py-4 text-lg block text-center" onClick={closeCart}>
              Portar-los a casa
            </a>
            <a href="/elaborades" className="block text-center rounded-2xl bg-glamxet-roseLight text-glamxet-charcoal py-3 mt-3 text-sm font-semibold">Conèixer més personatges</a>
            <p className="text-xs text-center text-glamxet-charcoalLight">Pagament segur: Stripe · PayPal · Bizum</p>
          </footer>
        )}
      </aside>
    </div>
  );
}

export default function CartSidebar() {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);
  
  if (!mounted) return null;
  
  return <CartSidebarContent />;
}

if (typeof document !== 'undefined' && !document.getElementById('cart-sidebar-styles')) {
  const style = document.createElement('style');
  style.id = 'cart-sidebar-styles';
  style.textContent = `
    @keyframes slideInRight { from { transform: translateX(100%); } to { transform: translateX(0); } }
    .animate-slide-in-right { animation: slideInRight 0.3s ease-out; }
    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
    .animate-fade-in { animation: fadeIn 0.3s ease-out; }
  `;
  document.head.appendChild(style);
}