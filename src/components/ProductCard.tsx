import AddToCartButton from './AddToCartButton';
import { formatPrice } from './utils/formatPrice';

interface Props {
  product: {
    id: string;
    nom: string;
    slug: string;
    categoria: 'elaborades' | 'senzilles';
    preu: number;
    descripcioCurta: string;
    imatgePrincipal: string;
    destacat?: boolean;
    packagingPersonalitzat?: boolean;
    ordre?: number;
  };
  delay?: number;
}

const categoriaLabels: Record<'elaborades' | 'senzilles', string> = {
  elaborades: 'Premium',
  senzilles: 'Accessible'
};

const badgeClasses: Record<'elaborades' | 'senzilles', string> = {
  elaborades: 'badge-premium',
  senzilles: 'badge-accessible'
};

export default function ProductCard({ product, delay = 0 }: Props) {
  const categoriaLabel = categoriaLabels[product.categoria];
  const badgeClass = badgeClasses[product.categoria];

  return (
    <article 
      className="card card-hover-lift group animate-fade-in" 
      style={{ '--delay': delay, animationDelay: `calc(${delay} * 100ms)` }}
      role="listitem"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-glamxet-sand">
        <a href={`/producte/${product.slug}`} className="block h-full" ariaLabel={`Veure ${product.nom}`}>
          <img 
            src={product.imatgePrincipal} 
            alt={`${product.nom} - ${product.descripcioCurta}`}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        </a>
        
        <div className="absolute top-3 left-3 right-3 flex flex-wrap gap-2">
          <span className={badgeClass}>{categoriaLabel}</span>
          {product.packagingPersonalitzat && (
            <span className="badge bg-glamxet-roseLight text-glamxet-charcoal">Packaging personalitzat</span>
          )}
          {product.destacat && (
            <span className="badge bg-glamxet-mustardLight text-glamxet-charcoal">Destacat</span>
          )}
        </div>
        
        <AddToCartButton
          id={product.id}
          nom={product.nom}
          preu={product.preu}
          imatge={product.imatgePrincipal}
          className="absolute bottom-3 left-1/2 -translate-x-1/2 btn-primary opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 whitespace-nowrap"
          ariaLabel={`Afegir ${product.nom} al carret`}
        >
          Afegir al carret
        </AddToCartButton>
      </div>
      
      <div className="p-4 sm:p-5">
        <h3 className="font-display text-lg sm:text-xl text-glamxet-charcoal mb-1">
          <a href={`/producte/${product.slug}`} className="hover:text-glamxet-terracotta transition-colors">{product.nom}</a>
        </h3>
        <p className="font-body text-sm text-glamxet-charcoalLight mb-3 line-clamp-2">{product.descripcioCurta}</p>
        <div className="flex items-center justify-between">
          <span className="font-display font-semibold text-xl text-glamxet-terracotta">{formatPrice(product.preu)}</span>
          <a href={`/producte/${product.slug}`} className="font-body text-sm text-glamxet-sage hover:text-glamxet-terracotta transition-colors font-medium">
            Veure detalls →
          </a>
        </div>
      </div>
    </article>
  );
}