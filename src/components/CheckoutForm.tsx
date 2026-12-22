import { useState, type FormEvent } from 'react';
import { useCart } from './CartProvider';
import { loadStripe } from '@stripe/stripe-js';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY || '');

interface CheckoutData {
  email: string;
  nom: string;
  cognoms: string;
  adreca: string;
  codiPostal: string;
  ciutat: string;
  provincia: string;
  telefon: string;
  metodePagament: 'stripe' | 'paypal' | 'bizum';
  notes?: string;
}

export default function CheckoutForm() {
  const { items, subtotal, clearCart, closeCart } = useCart();
  const [step, setStep] = useState<'form' | 'payment' | 'success' | 'error'>('form');
  const [formData, setFormData] = useState<CheckoutData>({
    email: '',
    nom: '',
    cognoms: '',
    adreca: '',
    codiPostal: '',
    ciutat: '',
    provincia: '',
    telefon: '',
    metodePagament: 'stripe',
    notes: '',
  });
  const [errors, setErrors] = useState<Partial<CheckoutData>>({});
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const validateForm = (): boolean => {
    const newErrors: Partial<CheckoutData> = {};
    const requiredFields: (keyof CheckoutData)[] = ['email', 'nom', 'cognoms', 'adreca', 'codiPostal', 'ciutat', 'provincia', 'telefon'];
    
    requiredFields.forEach(field => {
      if (!formData[field]?.trim()) {
        newErrors[field] = true;
      }
    });
    
    // Validació email
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = true;
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    
    setLoading(true);
    setErrorMessage('');

    try {
      // Crear ordre al backend (API route)
      const orderData = {
        items: items.map(item => ({
          id: item.id,
          nom: item.nom,
          preu: item.preu,
          quantitat: item.quantitat,
        })),
        subtotal,
        client: formData,
      };

      const response = await fetch('/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Error creant la comanda');
      }

      // Segons mètode de pagament
      if (formData.metodePagament === 'stripe' && data.stripeSessionId) {
        const stripe = await stripePromise;
        if (stripe) {
          const { error } = await stripe.redirectToCheckout({ sessionId: data.stripeSessionId });
          if (error) throw error;
        }
      } else if (formData.metodePagament === 'paypal' && data.paypalOrderId) {
        // Redirigir a PayPal (s'obre en finestra nova o iframe)
        window.location.href = `https://www.paypal.com/checkoutnow?token=${data.paypalOrderId}`;
      } else if (formData.metodePagament === 'bizum' && data.bizumUrl) {
        // Redirigir a TPV virtual (Redsys/CECA)
        window.location.href = data.bizumUrl;
      } else {
        // Èxit simulació (per desenvolupament)
        setStep('success');
        clearCart();
        closeCart();
      }
    } catch (err) {
      console.error('Checkout error:', err);
      setErrorMessage(err instanceof Error ? err.message : 'Error processant el pagament. Torna-ho a provar.');
      setStep('error');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof CheckoutData]) {
      setErrors(prev => ({ ...prev, [name]: false }));
    }
  };

  if (step === 'success') {
    return (
      <div className="text-center py-12 animate-fade-in">
        <svg className="w-20 h-20 mx-auto text-glamxet-sage mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
        </svg>
        <h2 className="font-display text-2xl text-glamxet-charcoal mb-3">Comanda confirmada!</h2>
        <p className="font-body text-glamxet-charcoalLight mb-6">Gràcies per la teva comanda. Rebràs un email de confirmació a {formData.email}.</p>
        <p className="font-body text-sm text-glamxet-charcoalLight/70">El número de comanda és: <strong className="font-display">GLX-{Date.now().toString().slice(-6)}</strong></p>
      </div>
    );
  }

  if (step === 'error') {
    return (
      <div className="text-center py-12 animate-fade-in">
        <svg className="w-20 h-20 mx-auto text-glamxet-rose mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
        </svg>
        <h2 className="font-display text-2xl text-glamxet-charcoal mb-3">Error en el pagament</h2>
        <p className="font-body text-glamxet-charcoalLight mb-6">{errorMessage}</p>
        <button onClick={() => setStep('form')} className="btn-outline">Tornar a provar</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="email" className="label-field">Email *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`input-field ${errors.email ? 'border-glamxet-rose focus:ring-glamxet-rose' : ''}`}
            placeholder="elteu@email.com"
            required
            autoComplete="email"
            disabled={loading}
          />
          {errors.email && <p className="text-xs text-glamxet-rose mt-1">Introdueix un email vàlid</p>}
        </div>
        <div>
          <label htmlFor="telefon" className="label-field">Telèfon *</label>
          <input
            type="tel"
            id="telefon"
            name="telefon"
            value={formData.telefon}
            onChange={handleChange}
            className={`input-field ${errors.telefon ? 'border-glamxet-rose focus:ring-glamxet-rose' : ''}`}
            placeholder="600 00 00 00"
            required
            autoComplete="tel"
            disabled={loading}
          />
          {errors.telefon && <p className="text-xs text-glamxet-rose mt-1">Telèfon requerit</p>}
        </div>
        <div>
          <label htmlFor="nom" className="label-field">Nom *</label>
          <input
            type="text"
            id="nom"
            name="nom"
            value={formData.nom}
            onChange={handleChange}
            className={`input-field ${errors.nom ? 'border-glamxet-rose focus:ring-glamxet-rose' : ''}`}
            placeholder="Sònia"
            required
            autoComplete="given-name"
            disabled={loading}
          />
          {errors.nom && <p className="text-xs text-glamxet-rose mt-1">Nom requerit</p>}
        </div>
        <div>
          <label htmlFor="cognoms" className="label-field">Cognoms *</label>
          <input
            type="text"
            id="cognoms"
            name="cognoms"
            value={formData.cognoms}
            onChange={handleChange}
            className={`input-field ${errors.cognoms ? 'border-glamxet-rose focus:ring-glamxet-rose' : ''}`}
            placeholder="Rodríguez"
            required
            autoComplete="family-name"
            disabled={loading}
          />
          {errors.cognoms && <p className="text-xs text-glamxet-rose mt-1">Cognoms requerits</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-2">
          <label htmlFor="adreca" className="label-field">Adreça *</label>
          <input
            type="text"
            id="adreca"
            name="adreca"
            value={formData.adreca}
            onChange={handleChange}
            className={`input-field ${errors.adreca ? 'border-glamxet-rose focus:ring-glamxet-rose' : ''}`}
            placeholder="Carrer Exemple, 123, 4t 2a"
            required
            autoComplete="street-address"
            disabled={loading}
          />
          {errors.adreca && <p className="text-xs text-glamxet-rose mt-1">Adreça requerida</p>}
        </div>
        <div>
          <label htmlFor="codiPostal" className="label-field">Codi postal *</label>
          <input
            type="text"
            id="codiPostal"
            name="codiPostal"
            value={formData.codiPostal}
            onChange={handleChange}
            className={`input-field ${errors.codiPostal ? 'border-glamxet-rose focus:ring-glamxet-rose' : ''}`}
            placeholder="08001"
            required
            autoComplete="postal-code"
            disabled={loading}
          />
          {errors.codiPostal && <p className="text-xs text-glamxet-rose mt-1">Codi postal requerit</p>}
        </div>
        <div>
          <label htmlFor="ciutat" className="label-field">Ciutat *</label>
          <input
            type="text"
            id="ciutat"
            name="ciutat"
            value={formData.ciutat}
            onChange={handleChange}
            className={`input-field ${errors.ciutat ? 'border-glamxet-rose focus:ring-glamxet-rose' : ''}`}
            placeholder="Barcelona"
            required
            autoComplete="address-level2"
            disabled={loading}
          />
          {errors.ciutat && <p className="text-xs text-glamxet-rose mt-1">Ciutat requerida</p>}
        </div>
        <div>
          <label htmlFor="provincia" className="label-field">Província *</label>
          <select
            id="provincia"
            name="provincia"
            value={formData.provincia}
            onChange={handleChange}
            className={`input-field ${errors.provincia ? 'border-glamxet-rose focus:ring-glamxet-rose' : ''}`}
            required
            disabled={loading}
          >
            <option value="">Selecciona provincia</option>
            <option value="Barcelona">Barcelona</option>
            <option value="Girona">Girona</option>
            <option value="Lleida">Lleida</option>
            <option value="Tarragona">Tarragona</option>
            <option value="Altres">Altres</option>
          </select>
          {errors.provincia && <p className="text-xs text-glamxet-rose mt-1">Província requerida</p>}
        </div>
      </div>

      <div>
        <label htmlFor="metodePagament" className="label-field">Mètode de pagament *</label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { value: 'stripe', label: 'Targeta (Stripe)', icon: '💳' },
            { value: 'paypal', label: 'PayPal', icon: '🅿️' },
            { value: 'bizum', label: 'Bizum', icon: '📱' },
          ].map(({ value, label, icon }) => (
            <label key={value} className={`relative cursor-pointer ${formData.metodePagament === value ? 'ring-2 ring-glamxet-terracotta' : ''}`}>
              <input
                type="radio"
                name="metodePagament"
                value={value}
                checked={formData.metodePagament === value}
                onChange={handleChange}
                className="sr-only"
                disabled={loading}
              />
              <div className="p-4 rounded-xl border-2 border-glamxet-sand bg-glamxet-white hover:border-glamxet-terracottaLight transition-colors text-center">
                <span className="text-2xl block mb-1" aria-hidden="true">{icon}</span>
                <span className="font-body text-sm font-medium text-glamxet-charcoal">{label}</span>
              </div>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="notes" className="label-field">Notes addicionals (opcional)</label>
        <textarea
          id="notes"
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          className="input-field min-h-[100px] resize-y"
          placeholder="Instruccions d'entrega, dedicatòria, etc."
          disabled={loading}
        />
      </div>

      <div className="border-t border-glamxet-sand pt-6">
        <div className="flex justify-between text-glamxet-charcoal mb-4">
          <span className="font-body">Subtotal ({items.reduce((s, i) => s + i.quantitat, 0)} articles)</span>
          <span className="font-display font-semibold text-xl">{new Intl.NumberFormat('ca-ES', { style: 'currency', currency: 'EUR' }).format(subtotal)}</span>
        </div>
        <p className="text-xs text-center text-glamxet-charcoalLight mb-4">Enviament i impostos calculats al finalizar la compra</p>
        <button
          type="submit"
          disabled={loading || items.length === 0}
          className="btn-primary w-full py-4 text-lg"
        >
          {loading ? 'Processant...' : `Pagar ${new Intl.NumberFormat('ca-ES', { style: 'currency', currency: 'EUR' }).format(subtotal)}`}
        </button>
        <p className="text-xs text-center text-glamxet-charcoalLight mt-3">Pagament 100% segur · Les teves dades estan protegides</p>
      </div>
    </form>
  );
}