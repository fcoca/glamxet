 import { useCart } from './CartProvider';
 import { useEffect, useState } from 'react';

 export default function CartButton() {
   const { totalItems, openCart } = useCart();
   const [mounted, setMounted] = useState(false);

   useEffect(() => {
     setMounted(true);
   }, []);

   const displayTotalItems = mounted ? totalItems : 0;

   return (
     <button
       onClick={openCart}
       className="relative p-2 text-glamxet-charcoal hover:text-glamxet-terracotta transition-colors"
       aria-label={`Carret de compra${displayTotalItems > 0 ? ` (${displayTotalItems} articles)` : ' (buit)'}`}
       aria-expanded="false"
       aria-controls="cart-sidebar"
     >
       <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
       </svg>
       {displayTotalItems > 0 && (
         <span className="absolute -top-1 -right-1 bg-glamxet-terracotta text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center animate-bounce-gentle">
           {displayTotalItems > 9 ? '9+' : displayTotalItems}
         </span>
       )}
     </button>
   );
 }
