import ProductCard from './ProductCard';

interface Props {
  products: Array<{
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
  }>;
  title?: string;
  showViewAll?: boolean;
  viewAllHref?: string;
}

export default function ProductGrid({ products, title, showViewAll = false, viewAllHref }: Props) {
  return (
    <>
      {title && (
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display text-2xl sm:text-3xl text-glamxet-charcoal">{title}</h2>
          {showViewAll && viewAllHref && (
            <a href={viewAllHref} className="font-body text-sm text-glamxet-sage hover:text-glamxet-terracotta transition-colors font-medium">
              Veure tots →
            </a>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8" role="list">
        {products.map((product, index) => (
          <ProductCard 
            key={product.id}
            product={{
              ...product,
              ordre: product.ordre ?? index
            }} 
            delay={index % 8}
          />
        ))}
      </div>

      {products.length === 0 && (
        <div className="text-center py-16">
          <p className="font-body text-glamxet-charcoalLight">No hi ha productes en aquesta categoria.</p>
        </div>
      )}
    </>
  );
}