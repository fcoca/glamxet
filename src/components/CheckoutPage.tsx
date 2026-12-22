import { useState } from 'react';
import { useCart } from './CartProvider';
import { formatPrice } from './utils/formatPrice';
import CheckoutForm from './CheckoutForm';

export default function CheckoutPage() {
  const { state, subtotal, clearCart, totalItems } = useCart();
  const { items } = state;
  const [step, setStep] = useState<'form' | 'payment' | 'success'>('form');
  const [orderData, setOrderData] = useState<{
    email: string;
    nom: string;
    cognoms: string;
    adreca: string;
    codiPostal: string;
    ciutat: string;
    provincia: string;
    telefon: string;
    notes: string;
    metodePagament: 'stripe' | 'paypal' | 'bizum';
  } | null>(null);

  if (items.length === 0) {
    return (
      <section className='section-container text-center py-24' aria-labelledby='empty-checkout-title'>
        <svg className='w-24 h-24 mx-auto text-glamxet-sand mb-6' fill='none' stroke='currentColor' viewBox='0 0 24 24' aria-hidden='true'>
          <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={1.5} d='M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z' />
        </svg>
        <h1 id='empty-checkout-title' className='font-display text-3xl text-glamxet-charcoal mb-4'>El carret està buit</h1>
        <p className='font-body text-glamxet-charcoalLight mb-8 max-w-md mx-auto'>
          No hi ha res per processar. Torna a la botiga per afegir productes.
        </p>
        <a href='/elaborades' className='btn-primary'>Començar a comprar</a>
      </section>
    );
  }

  const enviament = subtotal >= 75 ? 0 : 4.95;
  const impostos = subtotal * 0.21;
  const total = subtotal + enviament + impostos;

  const handleFormSubmit = (data: typeof orderData) => {
    setOrderData(data);
    setStep('payment');
  };

  const handlePaymentSuccess = () => {
    clearCart();
    setStep('success');
  };

  const handleBackToForm = () => {
    setStep('form');
  };

  return (
    <section className='section-container' aria-labelledby='checkout-title'>
      <h1 id='checkout-title' className='font-display text-3xl sm:text-4xl text-glamxet-charcoal mb-8'>Finalitzar compra</h1>
      
      <div className='mb-8 flex gap-4' role='tablist' aria-label='Passos del procés de compra'>
        <button 
          role='tab' 
          aria-selected={step === 'form'}
          className={'px-4 py-2 rounded-lg font-body text-sm font-medium transition-colors ' + (step === 'form' ? 'bg-glamxet-terracotta text-white' : 'bg-glamxet-sand text-glamxet-charcoalLight')}
          disabled
        >
          1. Dades d'enviament
        </button>
        <button 
          role='tab' 
          aria-selected={step === 'payment'}
          className={'px-4 py-2 rounded-lg font-body text-sm font-medium transition-colors ' + (step === 'payment' ? 'bg-glamxet-terracotta text-white' : 'bg-glamxet-sand text-glamxet-charcoalLight')}
          disabled
        >
          2. Pagament
        </button>
        <button 
          role='tab' 
          aria-selected={step === 'success'}
          className={'px-4 py-2 rounded-lg font-body text-sm font-medium transition-colors ' + (step === 'success' ? 'bg-glamxet-sage text-white' : 'bg-glamxet-sand text-glamxet-charcoalLight')}
          disabled
        >
          3. Confirmació
        </button>
      </div>

      {step === 'form' && (
        <CheckoutForm 
          onSubmit={handleFormSubmit}
          subtotal={subtotal}
          enviament={enviament}
          impostos={impostos}
          total={total}
        />
      )}

      {step === 'payment' && orderData && (
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12'>
          <div className='lg:col-span-2'>
            <PaymentMethods 
              orderData={orderData}
              total={total}
              onSuccess={handlePaymentSuccess}
              onBack={handleBackToForm}
            />
          </div>
          
          <aside className='bg-glamxet-white rounded-2xl p-6 sm:p-8 shadow-soft lg:sticky lg:top-24'>
            <h2 className='font-display text-xl text-glamxet-charcoal mb-6'>Resum del carret</h2>
            
            <dl className='space-y-3 mb-6'>
              <div className='flex justify-between'>
                <dt className='font-body text-glamxet-charcoalLight'>Subtotal ({totalItems} articles)</dt>
                <dd className='font-body font-medium text-glamxet-charcoal'>{formatPrice(subtotal)}</dd>
              </div>
              <div className='flex justify-between'>
                <dt className='font-body text-glamxet-charcoalLight'>Enviament</dt>
                <dd className='font-body font-medium text-glamxet-charcoal'>
                  {enviament === 0 ? (
                    <span className='text-glamxet-sage'>Gratuït</span>
                  ) : (
                    <span>{formatPrice(enviament)}</span>
                  )}
                </dd>
              </div>
              <div className='flex justify-between'>
                <dt className='font-body text-glamxet-charcoalLight'>Impostos (IVA 21%)</dt>
                <dd className='font-body font-medium text-glamxet-charcoal'>{formatPrice(impostos)}</dd>
              </div>
            </dl>
            
            <div className='border-t border-glamxet-sand pt-4 mb-6'>
              <div className='flex justify-between text-xl'>
                <dt className='font-display font-semibold text-glamxet-charcoal'>Total</dt>
                <dd className='font-display font-semibold text-glamxet-terracotta'>{formatPrice(total)}</dd>
              </div>
            </div>

            <div className='space-y-3 text-sm text-glamxet-charcoalLight border-t border-glamxet-sand pt-4'>
              <p><strong>Enviar a:</strong> {orderData.nom} {orderData.cognoms}</p>
              <p>{orderData.adreca}</p>
              <p>{orderData.codiPostal} {orderData.ciutat}, {orderData.provincia}</p>
              <p>{orderData.telefon}</p>
              <p><strong>Email:</strong> {orderData.email}</p>
            </div>
          </aside>
        </div>
      )}

      {step === 'success' && (
        <section className='section-container text-center py-16' aria-labelledby='success-title'>
          <svg className='w-24 h-24 mx-auto text-glamxet-sage mb-6' fill='none' stroke='currentColor' viewBox='0 0 24 24' aria-hidden='true'>
            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={1.5} d='M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' />
          </svg>
          <h1 id='success-title' className='font-display text-3xl text-glamxet-charcoal mb-4'>Comanda confirmada!</h1>
          <p className='font-body text-glamxet-charcoalLight mb-8 max-w-md mx-auto'>
            Gràcies per la teva compra. Has rebut un email de confirmació a {orderData?.email}. Els teus companys tèxtils estan sent preparats amb molt d'amor al taller.
          </p>
          <div className='flex flex-col sm:flex-row gap-4 justify-center'>
            <a href='/' className='btn-primary'>Tornar a l'inici</a>
            <a href='/comanda/confirmada' className='btn-outline'>Veure la meva comanda</a>
          </div>
        </section>
      )}
    </section>
  );
}

function PaymentMethods({ orderData, total, onSuccess, onBack }: {
  orderData: NonNullable<typeof orderData>;
  total: number;
  onSuccess: () => void;
  onBack: () => void;
}) {
  const [selectedMethod, setSelectedMethod] = useState<'stripe' | 'paypal' | 'bizum'>('stripe');
  const [loading, setLoading] = useState(false);

  const handlePay = async () => {
    setLoading(true);
    try {
      if (selectedMethod === 'stripe') {
        const response = await fetch('/api/create-order', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...orderData, items: orderData, total, paymentMethod: 'stripe' })
        });
        const data = await response.json();
        if (data.sessionId) {
          const stripe = (window as any).Stripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);
          await stripe.redirectToCheckout({ sessionId: data.sessionId });
        }
      } else if (selectedMethod === 'paypal') {
        window.location.href = '/api/paypal/create-order?total=' + total + '&orderData=' + encodeURIComponent(JSON.stringify(orderData));
      } else if (selectedMethod === 'bizum') {
        alert('Bizum estarà disponible properament. Contacta amb nosaltres per gestionar el pagament.');
      }
      onSuccess();
    } catch (error) {
      console.error('Error al processar el pagament:', error);
      alert('Hi ha hagut un error. Torna-ho a provar.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='bg-glamxet-white rounded-2xl p-6 sm:p-8 shadow-soft'>
      <h2 className='font-display text-xl text-glamxet-charcoal mb-6'>Mètode de pagament</h2>
      
      <div className='space-y-3 mb-8' role='radiogroup' aria-label='Mètode de pagament'>
        <label className={'flex items-center gap-4 p-4 rounded-xl border-2 transition-colors cursor-pointer ' + (selectedMethod === 'stripe' ? 'border-glamxet-terracotta bg-glamxet-terracottaLight/10' : 'border-glamxet-sand hover:border-glamxet-terracotta')}>
          <input
            type='radio'
            name='payment'
            value='stripe'
            checked={selectedMethod === 'stripe'}
            onChange={() => setSelectedMethod('stripe')}
            className='w-5 h-5 text-glamxet-terracotta focus:ring-glamxet-terracotta'
          />
          <div className='flex items-center gap-3'>
            <svg className='w-8 h-8 text-glamxet-charcoal' viewBox='0 0 100 100' fill='none' aria-hidden='true'>
              <rect x='5' y='25' width='90' height='50' rx='5' stroke='#635BFF' strokeWidth='3'/>
              <text x='50' y='58' textAnchor='middle' fontFamily='system-ui' fontSize='20' fontWeight='bold' fill='#635BFF'>Stripe</text>
            </svg>
            <div>
              <p className='font-body font-medium text-glamxet-charcoal'>Targeta de crèdit/dèbit</p>
              <p className='font-body text-sm text-glamxet-charcoalLight'>Visa, Mastercard, Amex via Stripe</p>
            </div>
          </div>
        </label>

        <label className={'flex items-center gap-4 p-4 rounded-xl border-2 transition-colors cursor-pointer ' + (selectedMethod === 'paypal' ? 'border-glamxet-terracotta bg-glamxet-terracottaLight/10' : 'border-glamxet-sand hover:border-glamxet-terracotta')}>
          <input
            type='radio'
            name='payment'
            value='paypal'
            checked={selectedMethod === 'paypal'}
            onChange={() => setSelectedMethod('paypal')}
            className='w-5 h-5 text-glamxet-terracotta focus:ring-glamxet-terracotta'
          />
          <div className='flex items-center gap-3'>
            <svg className='w-8 h-8 text-glamxet-charcoal' viewBox='0 0 100 100' fill='none' aria-hidden='true'>
              <text x='50' y='60' textAnchor='middle' fontFamily='system-ui' fontSize='24' fontWeight='bold' fill='#003087'>PayPal</text>
            </svg>
            <div>
              <p className='font-body font-medium text-glamxet-charcoal'>PayPal</p>
              <p className='font-body text-sm text-glamxet-charcoalLight'>Paga amb el teu compte PayPal</p>
            </div>
          </div>
        </label>

        <label className={'flex items-center gap-4 p-4 rounded-xl border-2 transition-colors cursor-pointer opacity-60 ' + (selectedMethod === 'bizum' ? 'border-glamxet-terracotta bg-glamxet-terracottaLight/10' : 'border-glamxet-sand')}>
          <input
            type='radio'
            name='payment'
            value='bizum'
            checked={selectedMethod === 'bizum'}
            onChange={() => setSelectedMethod('bizum')}
            className='w-5 h-5 text-glamxet-terracotta focus:ring-glamxet-terracotta'
            disabled
          />
          <div className='flex items-center gap-3'>
            <svg className='w-8 h-8 text-glamxet-charcoal' viewBox='0 0 100 100' fill='none' aria-hidden='true'>
              <text x='50' y='60' textAnchor='middle' fontFamily='system-ui' fontSize='18' fontWeight='bold' fill='#00B4D8'>Bizum</text>
            </svg>
            <div>
              <p className='font-body font-medium text-glamxet-charcoal'>Bizum (Properament)</p>
              <p className='font-body text-sm text-glamxet-charcoalLight'>Pendent contracte TPV virtual amb el banc</p>
            </div>
          </div>
        </label>
      </div>

      <div className='flex gap-4'>
        <button
          onClick={onBack}
          className='btn-outline flex-1'
          disabled={loading}
        >
          Tornar enrere
        </button>
        <button
          onClick={handlePay}
          className='btn-primary flex-1 py-4 text-lg'
          disabled={loading}
        >
          {loading ? 'Processant...' : 'Pagar ' + formatPrice(total)}
        </button>
      </div>

      <p className='text-xs text-center text-glamxet-charcoalLight mt-4'>
        El pagament es processa de forma segura. No guardem les dades de la teva targeta.
      </p>
    </div>
  );
}
