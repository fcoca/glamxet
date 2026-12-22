import { useCart } from './CartProvider';
import type { ReactNode } from 'react';

interface Props {
  id: string;
  nom: string;
  preu: number;
  imatge: string;
  className?: string;
  children?: ReactNode;
  ariaLabel?: string;
}

export default function AddToCartButton({ id, nom, preu, imatge, className = '', children, ariaLabel }: Props) {
  const { addItem } = useCart();

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({ id, nom, preu, imatge });
  };

  return (
    <button
      onClick={handleClick}
      className={`btn-primary whitespace-nowrap ${className}`}
      aria-label={ariaLabel || `Afegir ${nom} al carret`}
    >
      {children || 'Afegir al carret'}
    </button>
  );
}