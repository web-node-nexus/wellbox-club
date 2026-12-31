import PageHero from '../components/PageHero';
import { goldImages } from '../data/goldImages';

interface PageProps { onJoinClick: () => void; }

export default function WhyBuyGold({ onJoinClick }: PageProps) {
  const reasons = [
    { title: 'Always Appreciates', desc: 'Gold has consistently increased in value over decades. Unlike stocks or crypto, gold never goes to zero. It is the ultimate safe-haven asset.', image: goldImages.coin2 },
    { title: 'Inflation Hedge', desc: 'When prices rise, gold rises too. Your gold savings protect your purchasing power against inflation year after year.', image: goldImages.bars || goldImages.coin2 },
    { title: 'Cultural Value', desc: 'In India, gold is more than investment — it is tradition, auspiciousness, and family heritage passed through generations.', image: goldImages.mangalsutra },
    { title: 'Emergency Fund', desc: 'Gold can be liquidated instantly anywhere in India. It is the most trusted emergency fund — always accepted, always valued.', image: goldImages.coin1 },
    { title: 'Global Currency', desc: 'Gold is recognized worldwide. Unlike paper money, gold has intrinsic value that transcends borders and governments.', image: goldImages.necklace1 },
    { title: 'Transparent Weight', desc: 'Every design is listed with grams and purity. You pay for gold, with making charges shown clearly before you order.', image: goldImages.ring1 },
  ];

  return (
    <div className="min-h-screen bg-[#FFF8EE] text-[#1C1917]">
      <PageHero
        kicker="Why gold"
        title="Why Buy"
        highlight="Gold?"
        subtitle="Gold is security, tradition, and lasting wealth. Here is why members choose certified gold over paper assets."
        image={goldImages.coin2}
        imageAlt="Investment gold bars"
      />

      <section>
        {reasons.map((item, i) => (
          <article key={item.title} className="grid lg:grid-cols-2">
            <div className={`min-h-[260px] lg:min-h-[380px] ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
              <img src={item.image} alt="" className="w-full h-full object-cover" />
            </div>
            <div className={`px-6 sm:px-12 lg:px-16 py-14 flex flex-col justify-center ${i % 2 === 1 ? 'bg-[#16110A] text-[#FFF8EE]' : 'bg-[#FFFFFF]'}`}>
              <p className="font-[var(--font-heading)] text-5xl text-[#F0C75E] mb-4">{String(i + 1).padStart(2, '0')}</p>
              <h2 className="font-[var(--font-heading)] text-4xl mb-4">{item.title}</h2>
              <p className={`leading-relaxed max-w-md ${i % 2 === 1 ? 'text-white/65' : 'text-[#6B645C]'}`}>{item.desc}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="bg-[#16110A] text-[#FFF8EE] py-20 text-center px-4">
        <h3 className="font-[var(--font-heading)] text-4xl lg:text-5xl mb-4">Why buy from Jewellbox</h3>
        <p className="text-white/65 max-w-2xl mx-auto mb-8">
          We connect you directly with manufacturers. BIS hallmarked gold at wholesale prices, with weight and purity shown on every piece.
        </p>
        <button type="button" onClick={onJoinClick} className="jb-btn-gold">
          Start Saving in Gold
        </button>
      </section>
    </div>
  );
}
