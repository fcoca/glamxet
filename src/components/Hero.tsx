interface Props {
  colorFranja?: string;
  avis?: string;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaHref: string;
  secondaryCtaText: string;
  secondaryCtaHref: string;
  backgroundImage: string;
}

export default function Hero({ colorFranja = '#D47B4A', avis, title, subtitle, ctaText, ctaHref, secondaryCtaText, secondaryCtaHref, backgroundImage }: Props) {
  // Text blanc o fosc segons la claror del fons
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(colorFranja.slice(i, i + 2), 16));
  const colorText = r * 0.299 + g * 0.587 + b * 0.114 > 160 ? '#3D3D3D' : '#FFFFFF';
  return (
    <section className="pt-16 sm:pt-20 bg-white" aria-labelledby="hero-title">
      {avis && <p className="bg-glamxet-mustard text-glamxet-charcoal text-center text-sm font-medium py-2 px-4">{avis}</p>}
      <img src={backgroundImage} alt="" className="w-full h-[52vh] sm:h-[68vh] object-cover" loading="eager" />
      <div id="franja" style={{ backgroundColor: colorFranja, color: colorText }} className="text-center px-4 py-10 sm:py-14">
        <h1 id="hero-title" className="!text-inherit font-display text-3xl sm:text-5xl font-semibold max-w-4xl mx-auto mb-4">{title}</h1>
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
