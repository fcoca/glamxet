interface Props {
  avis?: string;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaHref: string;
  secondaryCtaText: string;
  secondaryCtaHref: string;
  backgroundImage: string;
}

export default function Hero({ avis, title, subtitle, ctaText, ctaHref, secondaryCtaText, secondaryCtaHref, backgroundImage }: Props) {
  return (
    <section className="pt-16 sm:pt-20 bg-white" aria-labelledby="hero-title">
      {avis && <p className="bg-glamxet-mustard text-glamxet-charcoal text-center text-sm font-medium py-2 px-4">{avis}</p>}
      <img src={backgroundImage} alt="" className="w-full h-[52vh] sm:h-[68vh] object-cover" loading="eager" />
      <div className="bg-glamxet-terracotta text-white text-center px-4 py-10 sm:py-14">
        <h1 id="hero-title" className="!text-white font-display text-3xl sm:text-5xl font-semibold max-w-4xl mx-auto mb-4">{title}</h1>
        <p className="font-accent italic text-lg sm:text-xl max-w-2xl mx-auto">{subtitle}</p>
      </div>
      <div className="grid sm:grid-cols-2 gap-3 sm:gap-6 p-3 sm:p-6 max-w-7xl mx-auto">
        {[[ctaHref, ctaText, '/images/manolita01.jpg', 'bg-glamxet-sageLight'], [secondaryCtaHref, secondaryCtaText, '/images/civada2.jpg', 'bg-glamxet-roseLight']].map(([href, text, img, color]) => (
          <a key={href} href={href} className={`group block ${color}`}>
            <div className="overflow-hidden aspect-[4/3]"><img src={img} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" /></div>
            <span className="block text-center font-display text-xl sm:text-2xl text-glamxet-charcoal py-5 px-3">{text} →</span>
          </a>
        ))}
      </div>
    </section>
  );
}
