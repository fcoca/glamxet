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
    <section className="pt-16 sm:pt-20" aria-labelledby="hero-title">
      {avis && <p className="bg-glamxet-sage text-white text-center text-xs font-semibold py-2 px-4">{avis}</p>}
      <div className="relative bg-[#230211]">
        <img src={backgroundImage} alt="" className="w-full h-[600px] sm:h-[540px] object-cover opacity-50" loading="eager" />
        <div className="absolute inset-0 flex items-center justify-center px-4">
          <div className="max-w-3xl text-center flex flex-col items-center gap-5">
            <span className="rounded-full bg-white text-glamxet-charcoal px-4 py-1.5 text-xs font-semibold">✦ Artesania tèxtil · Girona</span>
            <h1 id="hero-title" className="!text-white font-display font-bold text-3xl md:text-5xl text-balance">{title}</h1>
            <p className="text-[#FFEFEF] text-base md:text-lg max-w-prose">{subtitle}</p>
            <div className="flex flex-wrap justify-center gap-3">
              <a href={ctaHref} className="rounded-2xl bg-glamxet-terracotta text-white px-5 py-3.5 text-sm font-semibold">{ctaText}</a>
              <a href={secondaryCtaHref} className="rounded-2xl bg-white text-glamxet-charcoal border border-glamxet-sand px-5 py-3.5 text-sm font-semibold">{secondaryCtaText}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
