import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import { goldImages } from '../data/goldImages';
import { useLanguage } from '../context/LanguageContext';

interface PageProps { onJoinClick: () => void; }

export default function HowItWorks({ onJoinClick }: PageProps) {
  const { translate } = useLanguage();

  const steps = [
    { title: translate('howItWorksPage.steps.step1.title'), desc: translate('howItWorksPage.steps.step1.desc'), image: goldImages.necklace1 },
    { title: translate('howItWorksPage.steps.step2.title'), desc: translate('howItWorksPage.steps.step2.desc'), image: goldImages.ring1 },
    { title: translate('howItWorksPage.steps.step3.title'), desc: translate('howItWorksPage.steps.step3.desc'), image: goldImages.bangle1 },
    { title: translate('howItWorksPage.steps.step4.title'), desc: translate('howItWorksPage.steps.step4.desc'), image: goldImages.coin1 },
    { title: translate('howItWorksPage.steps.step5.title'), desc: translate('howItWorksPage.steps.step5.desc'), image: goldImages.mangalsutra },
  ];

  return (
    <div className="min-h-screen bg-[#FFF8EE] text-[#1C1917]">
      <PageHero
        kicker="The process"
        title={translate('howItWorksPage.hero.title1')}
        highlight={translate('howItWorksPage.hero.title2')}
        subtitle={translate('howItWorksPage.hero.subtitle')}
        image={goldImages.necklace1}
        imageAlt="Handcrafted gold necklace"
      />

      <section className="py-8 lg:py-12">
        {steps.map((step, i) => (
          <article key={step.title} className="grid lg:grid-cols-2">
            <div className={`min-h-[280px] lg:min-h-[420px] ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
              <img src={step.image} alt="" className="w-full h-full object-cover" />
            </div>
            <div className="px-6 sm:px-12 lg:px-16 py-14 flex flex-col justify-center bg-[#FFFFFF]">
              <p className="font-[var(--font-heading)] text-6xl text-[#F0C75E] mb-4">{String(i + 1).padStart(2, '0')}</p>
              <h2 className="font-[var(--font-heading)] text-3xl sm:text-5xl mb-4">{step.title}</h2>
              <p className="text-[#6B645C] leading-relaxed max-w-md">{step.desc}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="py-16 border-t border-[#E8D5A3]">
        <div className="px-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
          <Link to="/income-plan" className="jb-btn-outline">
            View Income Plan <ArrowRight className="w-4 h-4" />
          </Link>
          <button type="button" onClick={onJoinClick} className="jb-btn">
            Get Started
          </button>
        </div>
      </section>
    </div>
  );
}
