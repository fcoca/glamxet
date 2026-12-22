interface Props {
  title: string;
  subtitle: string;
  ctaText: string;
  ctaHref: string;
  secondaryCtaText: string;
  secondaryCtaHref: string;
  backgroundImage: string;
}

export default function Hero({ title, subtitle, ctaText, ctaHref, secondaryCtaText, secondaryCtaHref, backgroundImage }: Props) {
  return (
    <section className="relative min-h-[80vh] sm:min-h-[90vh] flex items-center justify-center overflow-hidden" aria-labelledby="hero-title">
      <div className="absolute inset-0 z-0">
        <img 
          src={backgroundImage} 
          alt="" 
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-glamxet-charcoal/60 via-glamxet-charcoal/40 to-glamxet-charcoal/70" />
      </div>
      
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 id="hero-title" className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-glamxet-cream mb-6 animate-fade-in-up">
          {title.split(' ').map((word, i) => (
            <span key={i} className="block">{word}</span>
          ))}
        </h1>
        
        <p className="font-accent italic text-xl sm:text-2xl text-glamxet-cream/90 mb-10 max-w-3xl mx-auto animate-fade-in-up" style={{ animationDelay: '100ms' }}>
          {subtitle}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: '200ms' }}>
          <a href={ctaHref} className="btn-primary px-8 py-4 text-lg">
            {ctaText}
          </a>
          <a href={secondaryCtaHref} className="btn-outline px-8 py-4 text-lg bg-glamxet-cream/10 border-glamxet-cream/30 text-glamxet-cream hover:bg-glamxet-cream/20">
            {secondaryCtaText}
          </a>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce-gentle" aria-hidden="true">
        <svg className="w-8 h-8 text-glamxet-cream/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}