import textos from '../content/textos/contacte.json';
import { useState } from 'react';

interface FormData {
  nom: string;
  email: string;
  assumpte: string;
  missatge: string;
}

interface FormErrors {
  nom?: string;
  email?: string;
  assumpte?: string;
  missatge?: string;
}

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    nom: '',
    email: '',
    assumpte: '',
    missatge: ''
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const validate = (data: FormData): FormErrors => {
    const newErrors: FormErrors = {};
    if (!data.nom.trim()) newErrors.nom = textos.formulari.errorNom;
    if (!data.email.trim()) newErrors.email = textos.formulari.errorEmail;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) newErrors.email = textos.formulari.emailNoValid;
    if (!data.assumpte.trim()) newErrors.assumpte = textos.formulari.errorAssumpte;
    if (!data.missatge.trim()) newErrors.missatge = textos.formulari.errorMissatge;
    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validate(formData);
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setStatus('submitting');
    setErrors({});

    try {
      const response = await fetch(`https://formspree.io/f/${textos.formulari.idFormspree}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ nom: '', email: '', assumpte: '', missatge: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  if (status === 'success') {
    return (
      <div className="bg-glamxet-white rounded-2xl p-8 shadow-soft text-center" role="alert">
        <svg className="w-16 h-16 mx-auto text-glamxet-sage mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h2 className="font-display text-2xl text-glamxet-charcoal mb-2">{textos.formulari.enviat}</h2>
        <p className="font-body text-glamxet-charcoalLight mb-6">{textos.formulari.gracies}</p>
        <button 
          onClick={() => setStatus('idle')}
          className="btn-outline"
        >
          {textos.formulari.altre}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-glamxet-white rounded-2xl p-6 sm:p-8 shadow-soft" noValidate>
      <h2 className="font-display text-xl text-glamxet-charcoal mb-6">{textos.formulari.titol}</h2>
      
      <div className="space-y-5">
        <div>
          <label htmlFor="nom" className="block font-body text-sm font-medium text-glamxet-charcoal mb-1">
            {textos.formulari.nom} <span className="text-glamxet-rose">*</span>
          </label>
          <input
            type="text"
            id="nom"
            name="nom"
            value={formData.nom}
            onChange={handleChange}
            className={`input-field ${errors.nom ? 'border-glamxet-rose' : ''}`}
            aria-invalid={errors.nom ? 'true' : 'false'}
            aria-describedby={errors.nom ? 'nom-error' : undefined}
          />
          {errors.nom && <p id="nom-error" className="text-sm text-glamxet-rose mt-1" role="alert">{errors.nom}</p>}
        </div>

        <div>
          <label htmlFor="email" className="block font-body text-sm font-medium text-glamxet-charcoal mb-1">
            {textos.formulari.email} <span className="text-glamxet-rose">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`input-field ${errors.email ? 'border-glamxet-rose' : ''}`}
            aria-invalid={errors.email ? 'true' : 'false'}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email && <p id="email-error" className="text-sm text-glamxet-rose mt-1" role="alert">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="assumpte" className="block font-body text-sm font-medium text-glamxet-charcoal mb-1">
            {textos.formulari.assumpte} <span className="text-glamxet-rose">*</span>
          </label>
          <select
            id="assumpte"
            name="assumpte"
            value={formData.assumpte}
            onChange={handleChange}
            className={`input-field ${errors.assumpte ? 'border-glamxet-rose' : ''}`}
            aria-invalid={errors.assumpte ? 'true' : 'false'}
            aria-describedby={errors.assumpte ? 'assumpte-error' : undefined}
          >
            <option value="">{textos.formulari.tria}</option>
            <option value="consulta">{textos.formulari.opcio1}</option>
            <option value="comanda-personalitzada">{textos.formulari.opcio2}</option>
            <option value="colaboracio">{textos.formulari.opcio3}</option>
            <option value="taller">{textos.formulari.opcio4}</option>
            <option value="altres">{textos.formulari.opcio5}</option>
          </select>
          {errors.assumpte && <p id="assumpte-error" className="text-sm text-glamxet-rose mt-1" role="alert">{errors.assumpte}</p>}
        </div>

        <div>
          <label htmlFor="missatge" className="block font-body text-sm font-medium text-glamxet-charcoal mb-1">
            {textos.formulari.missatge} <span className="text-glamxet-rose">*</span>
          </label>
          <textarea
            id="missatge"
            name="missatge"
            value={formData.missatge}
            onChange={handleChange}
            rows={5}
            className={`input-field resize-none ${errors.missatge ? 'border-glamxet-rose' : ''}`}
            aria-invalid={errors.missatge ? 'true' : 'false'}
            aria-describedby={errors.missatge ? 'missatge-error' : undefined}
          />
          {errors.missatge && <p id="missatge-error" className="text-sm text-glamxet-rose mt-1" role="alert">{errors.missatge}</p>}
        </div>

        <button 
          type="submit" 
          disabled={status === 'submitting'}
          className="btn-primary w-full py-4 text-lg"
        >
          {status === 'submitting' ? textos.formulari.enviant : textos.formulari.boto}
        </button>

        {status === 'error' && (
          <p className="text-center text-glamxet-rose text-sm" role="alert">
            {textos.formulari.error}
          </p>
        )}

        <p className="text-xs text-center text-glamxet-charcoalLight">
          {textos.formulari.privacitat} <a href="/privacitat" className="underline hover:text-glamxet-terracotta">{textos.formulari.enllacPrivacitat}</a>.
        </p>
      </div>
    </form>
  );
}