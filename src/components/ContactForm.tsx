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
    if (!data.nom.trim()) newErrors.nom = 'El nom és obligatori';
    if (!data.email.trim()) newErrors.email = "L'email és obligatori";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) newErrors.email = "Email no vàlid";
    if (!data.assumpte.trim()) newErrors.assumpte = "L'assumpte és obligatori";
    if (!data.missatge.trim()) newErrors.missatge = "El missatge és obligatori";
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
      const response = await fetch('https://formspree.io/f/glamxet-contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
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
        <h2 className="font-display text-2xl text-glamxet-charcoal mb-2">Missatge enviat!</h2>
        <p className="font-body text-glamxet-charcoalLight mb-6">Gràcies per contactar. La Sònia et respondrà aviat.</p>
        <button 
          onClick={() => setStatus('idle')}
          className="btn-outline"
        >
          Enviar un altre missatge
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-glamxet-white rounded-2xl p-6 sm:p-8 shadow-soft" noValidate>
      <h2 className="font-display text-xl text-glamxet-charcoal mb-6">Envia'm un missatge</h2>
      
      <div className="space-y-5">
        <div>
          <label htmlFor="nom" className="block font-body text-sm font-medium text-glamxet-charcoal mb-1">
            Nom <span className="text-glamxet-rose">*</span>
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
            Email <span className="text-glamxet-rose">*</span>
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
            Assumpte <span className="text-glamxet-rose">*</span>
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
            <option value="">Selecciona un assumpte</option>
            <option value="consulta">Consulta general</option>
            <option value="comanda-personalitzada">Comanda personalitzada</option>
            <option value="colaboracio">Col·laboració / Prensa</option>
            <option value="taller">Taller / Activitats</option>
            <option value="altres">Altres</option>
          </select>
          {errors.assumpte && <p id="assumpte-error" className="text-sm text-glamxet-rose mt-1" role="alert">{errors.assumpte}</p>}
        </div>

        <div>
          <label htmlFor="missatge" className="block font-body text-sm font-medium text-glamxet-charcoal mb-1">
            Missatge <span className="text-glamxet-rose">*</span>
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
          {status === 'submitting' ? 'Enviant...' : 'Enviar missatge'}
        </button>

        {status === 'error' && (
          <p className="text-center text-glamxet-rose text-sm" role="alert">
            Hi ha hagut un error. Torna-ho a provar o escrig directament a glamxet@gmail.com
          </p>
        )}

        <p className="text-xs text-center text-glamxet-charcoalLight">
          Les teves dades es processen segons la nostra <a href="/privacitat" className="underline hover:text-glamxet-terracotta">Política de Privacitat</a>.
        </p>
      </div>
    </form>
  );
}