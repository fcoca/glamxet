import { createContext, useContext, useReducer, useEffect, useRef, useState } from 'react';

export interface CartItem {
  id: string;
  nom: string;
  preu: number;
  imatge: string;
  quantitat: number;
}

export interface CartState {
  items: CartItem[];
  isOpen: boolean;
}

type CartAction =
  | { type: 'ADD_ITEM'; payload: CartItem }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'UPDATE_QUANTITY'; payload: { id: string; quantitat: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'TOGGLE_CART'; payload?: boolean }
  | { type: 'HYDRATE'; payload: CartItem[] };

const CartContext = createContext<{
  state: CartState;
  addItem: (item: Omit<CartItem, 'quantitat'>) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantitat: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: (force?: boolean) => void;
  subtotal: number;
  totalItems: number;
} | null>(null);

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart ha de ser usat dins d\'un CartProvider');
  }
  return context;
}

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existingIndex = state.items.findIndex(item => item.id === action.payload.id);
      if (existingIndex >= 0) {
        const newItems = [...state.items];
        newItems[existingIndex] = { ...newItems[existingIndex], quantitat: newItems[existingIndex].quantitat + 1 };
        return { ...state, items: newItems, isOpen: true };
      }
      return { ...state, items: [...state.items, { ...action.payload, quantitat: 1 }], isOpen: true };
    }
    case 'REMOVE_ITEM':
      return { ...state, items: state.items.filter(item => item.id !== action.payload) };
    case 'UPDATE_QUANTITY':
      if (action.payload.quantitat <= 0) {
        return { ...state, items: state.items.filter(item => item.id !== action.payload.id) };
      }
      return { ...state, items: state.items.map(item => item.id === action.payload.id ? { ...item, quantitat: action.payload.quantitat } : item) };
    case 'CLEAR_CART':
      return { ...state, items: [] };
    case 'TOGGLE_CART':
      return { ...state, isOpen: action.payload ?? !state.isOpen };
    case 'HYDRATE':
      return { ...state, items: action.payload };
    default:
      return state;
  }
}

const initialState: CartState = { items: [], isOpen: false };

interface CartProviderProps { children: React.ReactNode; }

export function CartProvider({ children }: CartProviderProps) {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  const [hydrated, setHydrated] = useState(false);
  const hydrationRef = useRef(false);

  useEffect(() => {
    if (!hydrationRef.current) {
      hydrationRef.current = true;
      try {
        const saved = localStorage.getItem('glamxet-cart');
        if (saved) dispatch({ type: 'HYDRATE', payload: JSON.parse(saved) });
      } catch (e) { console.warn('Error carregant carret:', e); }
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem('glamxet-cart', JSON.stringify(state.items));
  }, [state.items, hydrated]);

  // Llegir query params ?added=... per afegir via form POST (ProductGrid.astro)
  useEffect(() => {
    if (!hydrated) return;
    const params = new URLSearchParams(window.location.search);
    const addedId = params.get('added');
    if (addedId) {
      const nom = params.get('nom');
      const preu = parseFloat(params.get('preu') || '0');
      const imatge = params.get('imatge');
      if (nom && preu && imatge) {
        dispatch({ type: 'ADD_ITEM', payload: { id: addedId, nom, preu, imatge, quantitat: 1 } });
        // Netejar URL sense recarregar
        window.history.replaceState({}, '', window.location.pathname);
      }
    }
  }, [hydrated]);

  // Botons "Afegir al carret" de les pàgines estàtiques
  useEffect(() => {
    if (!hydrated) return;
    const onSubmit = (e: Event) => {
      const form = e.target as HTMLFormElement;
      if (form.getAttribute('action') !== '/api/add-to-cart') return;
      e.preventDefault();
      const d = new FormData(form);
      const id = String(d.get('id'));
      const item = { id, nom: String(d.get('nom')), preu: Number(d.get('preu')), imatge: String(d.get('imatge')), quantitat: 1 };
      const q = Math.min(20, Math.max(1, Math.round(Number(d.get('quantitat') || 1))));
      for (let i = 0; i < q; i++) dispatch({ type: 'ADD_ITEM', payload: item });
      const packaging = String(d.get('packaging') || '').trim();
      if (packaging) {
        const noms = JSON.parse(localStorage.getItem('glamxet-packaging') || '{}');
        localStorage.setItem('glamxet-packaging', JSON.stringify({ ...noms, [id]: packaging }));
      }
      if (d.get('redirect')) {
        // Desar abans de canviar de pàgina
        setTimeout(() => { window.location.href = '/carret'; }, 50);
      }
    };
    document.addEventListener('submit', onSubmit);
    return () => document.removeEventListener('submit', onSubmit);
  }, [hydrated]);

  const addItem = (item: Omit<CartItem, 'quantitat'>) => dispatch({ type: 'ADD_ITEM', payload: item as CartItem });
  const removeItem = (id: string) => dispatch({ type: 'REMOVE_ITEM', payload: id });
  const updateQuantity = (id: string, quantitat: number) => dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantitat } });
  const clearCart = () => dispatch({ type: 'CLEAR_CART' });
  const openCart = () => dispatch({ type: 'TOGGLE_CART', payload: true });
  const closeCart = () => dispatch({ type: 'TOGGLE_CART', payload: false });
  const toggleCart = (force?: boolean) => dispatch({ type: 'TOGGLE_CART', payload: force });

  const subtotal = state.items.reduce((sum, item) => sum + item.preu * item.quantitat, 0);
  const totalItems = state.items.reduce((sum, item) => sum + item.quantitat, 0);

  if (!hydrated) {
    return (
      <CartContext.Provider value={{
        state: initialState,
        addItem: () => {}, removeItem: () => {}, updateQuantity: () => {},
        clearCart: () => {}, openCart: () => {}, closeCart: () => {},
        toggleCart: () => {}, subtotal: 0, totalItems: 0
      }}>{children}</CartContext.Provider>
    );
  }

  return (
    <CartContext.Provider value={{ state, addItem, removeItem, updateQuantity, clearCart, openCart, closeCart, toggleCart, subtotal, totalItems }}>
      {children}
    </CartContext.Provider>
  );
}