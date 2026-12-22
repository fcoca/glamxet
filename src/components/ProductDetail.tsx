import { useState } from 'react';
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
    descripcioLlarga?: string;
    imatgePrincipal: string;
    imatgesAddicionals?: string[];
    destacat?: boolean;
    packagingPersonalitzat?: boolean;
    etiquetes?: string[];
    stock?: number;
  };
}

const categoriaLabels: Record<'elaborades' | 'senzilles', string> = {
  elaborades: 'Premium',
  senzilles: 'Accessible'
};

const badgeClasses: Record<'elaborades' | 'senzilles', string> = {
  elaborades: 'badge-premium',
  senzilles: 'badge-accessible'
};

export default function ProductDetail({ product }: Props) {
  const [selectedImage, setSelectedImage] = useState(product.imatgePrincipal);
  const allImages = [product.imatgePrincipal, ...(product.imatgesAddicionals || [])];

  return (
    <section className="section-container" aria-labelledby="product-title">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        <div className="space-y-4">
          <div className="relative aspect-[4/5] overflow-hidden bg-glamxet-sand rounded-2xl">
            <img
              src={selectedImage}
              alt={`${product.nom} - Vista principal`}
              className="w-full h-full object-cover transition-opacity duration-300"
            />
            {product.packagingPersonalitzat && (
              <div className="absolute top-4 left-4 right-4 flex flex-wrap gap-2">
                <span className="badge-premium">{categoriaLabels[product.categoria]}</span>
                <span className="badge bg-glamxet-roseLight text-glamxet-charcoal">Packaging personalitzat</span>
                {product.destacat && (
                  <span className="badge bg-glamxet-mustardLight text-glamxet-charcoal">Destacat</span>
                )}
              </div>
            )}
          </div>
          
          {allImages.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2" role="list" aria-label="Imatges del producte">
              {allImages.map((img, index) => (
                <button
                  key={img}
                  onClick={() => setSelectedImage(img)}
                  className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                    selectedImage === img 
                      ? 'border-glamxet-terracotta' 
                      : 'border-transparent hover:border-glamxet-sand'
                  }`}
                  aria-label={`Veure imatge ${index + 1}`}
                  aria-current={selectedImage === img ? 'true' : 'false'}
                  role="listitem"
                >
                  <img src={img} alt={`${product.nom} - Imatge ${index + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="lg:sticky lg:top-24">
          <div className="space-y-6">
            <div>
              <span className={badgeClasses[product.categoria]}>{categoriaLabels[product.categoria]}</span>
              {product.packagingPersonalitzat && (
                <span className="badge bg-glamxet-roseLight text-glamxet-charcoal ml-2">Packaging personalitzat</span>
              )}
              {product.destacat && (
                <span className="badge bg-glamxet-mustardLight text-glamxet-charcoal ml-2">Destacat</span>
              )}
            </div>

            <h1 id="product-title" className="font-display text-3xl sm:text-4xl text-glamxet-charcoal">{product.nom}</h1>

            <p className="font-display font-semibold text-3xl text-glamxet-terracotta">{formatPrice(product.preu)}</p>

            <div className="prose prose-glamxet max-w-none font-body text-glamxet-charcoalLight">
              <p className="text-lg leading-relaxed">{product.descripcioCurta}</p>
              {product.descripcioLlarga && (
                <p className="mt-4 leading-relaxed">{product.descripcioLlarga}</p>
              )}
            </div>

            {product.etiquetes && product.etiquetes.length > 0 && (
              <div className="flex flex-wrap gap-2" aria-label="Etiquetes">
                {product.etiquetes.map((tag) => (
                  <span key={tag} className="badge bg-glamxet-sand text-glamxet-charcoal">{tag}</span>
                ))}
              </div>
            )}

            <AddToCartButton
              id={product.id}
              nom={product.nom}
              preu={product.preu}
              imatge={product.imatgePrincipal}
              className="w-full py-5 text-xl"
              ariaLabel={`Afegir ${product.nom} al carret`}
            >
              Afegir al carret
            </AddToCartButton>

            <div className="pt-4 border-t border-glamxet-sand space-y-4 text-sm text-glamxet-charcoalLight">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-glamxet-sage flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                </svg>
                <span>Enviament a tota Catalunya i Espanya peninsular</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-glamxet-sage flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <span>Pagament segur: Stripe · PayPal · Bizum (properament)</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-glamxet-sage flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                <span>Fet a mà a Catalunya amb materials sostenibles</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {product.descripcioLlarga && (
        <div className="mt-16 pt-12 border-t border-glamxet-sand">
          <h2 className="font-display text-2xl text-glamxet-charcoal mb-6">Detalls del producte</h2>
          <div className="prose prose-glamxet max-w-none font-body text-glamxet-charcoalLight">
            <p>{product.descripcioLlarga}</p>
          </div>
        </div>
      )}
    </section>
  );
}