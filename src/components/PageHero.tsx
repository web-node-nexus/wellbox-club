interface PageHeroProps {
  kicker?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
}

export default function PageHero({
  kicker,
  title,
  highlight,
  subtitle,
  image,
  imageAlt = 'Gold jewellery',
  imagePosition = 'object-center',
}: PageHeroProps) {
  if (!image) {
    return (
      <section className="pt-36 lg:pt-44 pb-14 jb-hero-glow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          {kicker && <p className="jb-kicker mb-4">{kicker}</p>}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-[var(--font-heading)] leading-[1.14] text-[#1C1917] overflow-visible pb-1">
            {title}
            {highlight ? (
              <>
                {' '}
                <span className="italic jb-gold-shine">{highlight}</span>
              </>
            ) : null}
          </h1>
          {subtitle && (
            <p className="mt-5 text-base sm:text-lg text-[#6B645C] leading-relaxed max-w-xl">{subtitle}</p>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="relative min-h-[70vh] lg:min-h-[78vh] flex items-end overflow-hidden bg-[#16110A]">
      <img
        src={image}
        alt={imageAlt}
        className={`jb-jewel absolute inset-0 h-full w-full object-cover ${imagePosition}`}
      />
      <div className="jb-sparkle" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-r from-[#16110A]/82 via-[#16110A]/38 to-[#16110A]/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#16110A]/70 via-transparent to-[#FFF4C8]/10" />
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 lg:pb-20 pt-44 lg:pt-52">
        {kicker && <p className="jb-kicker mb-5 text-[#F0C75E]">{kicker}</p>}
        <div className="jb-gold-rule mb-6" />
        <h1 className="text-5xl sm:text-6xl lg:text-8xl font-[var(--font-heading)] leading-[1.14] text-[#FFF8EE] max-w-4xl overflow-visible pb-2">
          {title}
          {highlight ? (
            <>
              {' '}
              <span className="italic jb-gold-shine">{highlight}</span>
            </>
          ) : null}
        </h1>
        {subtitle && (
          <p className="mt-6 text-base sm:text-lg text-white/80 leading-relaxed max-w-xl">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
