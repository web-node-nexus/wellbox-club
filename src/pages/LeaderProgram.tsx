import { CheckCircle } from 'lucide-react';
import PageHero from '../components/PageHero';
import { goldImages } from '../data/goldImages';
import { useLanguage } from '../context/LanguageContext';

interface PageProps { onJoinClick: () => void; }

export default function LeaderProgram({ onJoinClick }: PageProps) {
  const { translate } = useLanguage();

  const points = [
    { title: translate('leaderProgramPage.whatMakes.item1.title'), desc: translate('leaderProgramPage.whatMakes.item1.desc') },
    { title: translate('leaderProgramPage.whatMakes.item2.title'), desc: translate('leaderProgramPage.whatMakes.item2.desc') },
    { title: translate('leaderProgramPage.whatMakes.item3.title'), desc: translate('leaderProgramPage.whatMakes.item3.desc') },
    { title: translate('leaderProgramPage.whatMakes.item4.title'), desc: translate('leaderProgramPage.whatMakes.item4.desc') },
  ];

  const benefits = [
    translate('leaderProgramPage.benefits.item1'),
    translate('leaderProgramPage.benefits.item2'),
    translate('leaderProgramPage.benefits.item3'),
    translate('leaderProgramPage.benefits.item4'),
    translate('leaderProgramPage.benefits.item5'),
    translate('leaderProgramPage.benefits.item6'),
    translate('leaderProgramPage.benefits.item7'),
    translate('leaderProgramPage.benefits.item8'),
  ];

  return (
    <div className="min-h-screen bg-[#FFF8EE] text-[#1C1917]">
      <PageHero
        kicker="Leadership"
        title={translate('leaderProgramPage.hero.title1')}
        highlight={translate('leaderProgramPage.hero.title2')}
        subtitle={translate('leaderProgramPage.hero.subtitle')}
        image={goldImages.set1}
        imageAlt="Traditional gold jewellery collection"
      />

      <section className="py-16 lg:py-24 max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-14">
        <div>
          <h2 className="font-[var(--font-heading)] text-4xl lg:text-5xl mb-10 leading-[1.14] overflow-visible">
            {translate('leaderProgramPage.whatMakes.title1')}{' '}
            <span className="italic text-[#C9A227]">{translate('leaderProgramPage.whatMakes.title2')}</span>
          </h2>
          <div>
            {points.map((item, i) => (
              <div key={item.title} className="grid grid-cols-[64px_1fr] gap-4 py-6 border-t border-[#E8D5A3]">
                <p className="font-[var(--font-heading)] text-3xl text-[#C9A227]">{String(i + 1).padStart(2, '0')}</p>
                <div>
                  <h3 className="font-[var(--font-heading)] text-2xl mb-1">{item.title}</h3>
                  <p className="text-sm text-[#6B645C] leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#16110A] text-[#FFF8EE] p-8 lg:p-10">
          <h3 className="font-[var(--font-heading)] text-4xl mb-8">{translate('leaderProgramPage.benefits.title')}</h3>
          <div className="space-y-4">
            {benefits.map(item => (
              <div key={item} className="flex items-start gap-3 text-sm text-white/75">
                <CheckCircle className="w-4 h-4 text-[#F0C75E] mt-0.5 shrink-0" />
                {item}
              </div>
            ))}
          </div>
          <p className="text-sm text-white/45 mt-8">{translate('leaderProgramPage.benefits.note')}</p>
          <button type="button" onClick={onJoinClick} className="jb-btn-gold mt-8">
            {translate('navbar.becomeLeader')}
          </button>
        </div>
      </section>
    </div>
  );
}
