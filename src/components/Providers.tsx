import { CartProvider, useCart } from './CartProvider';
import { CartSidebarProvider } from './CartSidebar';
import Header from './Header';
import Footer from './Footer';
import CartSidebar from './CartSidebar';
import type { ReactNode } from 'react';

interface ProvidersProps {
  children: ReactNode;
  pathname?: string;
}

function ProvidersInner({ children }: { children: ReactNode }) {
  const { state, closeCart, removeItem, updateQuantity, clearCart, subtotal } = useCart();
  
  return (
    <CartSidebarProvider
      state={state}
      closeCart={closeCart}
      removeItem={removeItem}
      updateQuantity={updateQuantity}
      clearCart={clearCart}
      subtotal={subtotal}
    >
      <Header />
      {children}
      <Footer />
      <CartSidebar />
    </CartSidebarProvider>
  );
}

export default function Providers({ children, pathname = '/' }: ProvidersProps) {
  return (
    <CartProvider>
      <ProvidersInner>{children}</ProvidersInner>
    </CartProvider>
  );
}
