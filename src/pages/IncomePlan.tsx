import { CheckCircle, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import PageHero from '../components/PageHero';
import { goldImages } from '../data/goldImages';
import { useLanguage } from '../context/LanguageContext';

interface PageProps { onJoinClick: () => void; }

export default function IncomePlan({ onJoinClick }: PageProps) {
  const { translate } = useLanguage();
  const [members, setMembers] = useState(30);
  const [contribution, setContribution] = useState(3000);

  const l1 = members * contribution * 0.10;
  const l2 = Math.floor(members * 0.5) * contribution * 0.05;
  const leader = members * contribution * 0.05;
  const goldBonus = Math.floor(members * 0.1) * 50000 * 0.04;
  const total = l1 + l2 + leader + goldBonus;

  const commissions = [
    { title: translate('incomePlanPage.commissions.level1.title'), rate: '10%', desc: translate('incomePlanPage.commissions.level1.desc'), example: translate('incomePlanPage.commissions.level1.example'), benefits: [translate('incomePlanPage.commissions.level1.benefit1'), translate('incomePlanPage.commissions.level1.benefit2'), translate('incomePlanPage.commissions.level1.benefit3')] },
    { title: translate('incomePlanPage.commissions.level2.title'), rate: '5%', desc: translate('incomePlanPage.commissions.level2.desc'), example: translate('incomePlanPage.commissions.level2.example'), benefits: [translate('incomePlanPage.commissions.level2.benefit1'), translate('incomePlanPage.commissions.level2.benefit2'), translate('incomePlanPage.commissions.level2.benefit3')] },
    { title: translate('incomePlanPage.commissions.leader.title'), rate: '5%', desc: translate('incomePlanPage.commissions.leader.desc'), example: translate('incomePlanPage.commissions.leader.example'), benefits: [translate('incomePlanPage.commissions.leader.benefit1'), translate('incomePlanPage.commissions.leader.benefit2'), translate('incomePlanPage.commissions.leader.benefit3')] },
    { title: translate('incomePlanPage.commissions.goldBonus.title'), rate: '4%', desc: translate('incomePlanPage.commissions.goldBonus.desc'), example: translate('incomePlanPage.commissions.goldBonus.example'), benefits: [translate('incomePlanPage.commissions.goldBonus.benefit1'), translate('incomePlanPage.commissions.goldBonus.benefit2'), translate('incomePlanPage.commissions.goldBonus.benefit3')] },
  ];

  return (
    <div className="min-h-screen bg-[#FFF8EE] text-[#1C1917]">
      <PageHero
        kicker="Earnings"
        title={translate('incomePlanPage.hero.title1')}
        highlight={translate('incomePlanPage.hero.title2')}
        subtitle={translate('incomePlanPage.hero.subtitle')}
        image={goldImages.gold3}
        imageAlt="Antique gold bangles"
        imagePosition="object-[center_70%]"
      />

      <section className="py-16 lg:py-24 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-0 border border-[#E8D5A3] mb-16">
          {commissions.map((item, i) => (
            <article key={item.title} className={`p-8 lg:p-10 bg-[#FFFFFF] ${i % 2 === 0 ? 'md:border-r' : ''} ${i < 2 ? 'border-b' : ''} border-[#E8D5A3]`}>
              <p className="font-[var(--font-heading)] text-6xl text-[#C9A227] mb-3">{item.rate}</p>
              <h2 className="font-[var(--font-heading)] text-3xl mb-3">{item.title}</h2>
              <p className="text-[#6B645C] mb-4 leading-relaxed">{item.desc}</p>
              <p className="text-sm text-[#5C564E] mb-5">Example: {item.example}</p>
              <div className="space-y-2">
                {item.benefits.map(benefit => (
                  <div key={benefit} className="flex items-start gap-2 text-sm text-[#5C564E]">
                    <CheckCircle className="w-4 h-4 text-[#C9A227] mt-0.5 shrink-0" />
                    {benefit}
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 border border-[#E8D5A3]">
          <div className="p-8 lg:p-10 bg-[#FFFFFF]">
            <h2 className="font-[var(--font-heading)] text-4xl mb-2">Income Calculator</h2>
            <p className="text-sm text-[#6B645C] mb-8">Estimate potential monthly earnings from your team.</p>
            <label className="flex justify-between text-sm mb-2">
              <span>Team Members</span>
              <span className="font-medium">{members}</span>
            </label>
            <input type="range" min={5} max={200} value={members} onChange={e => setMembers(Number(e.target.value))} className="w-full mb-6 accent-[#C9A227]" />
            <label className="flex justify-between text-sm mb-2">
              <span>Monthly Contribution</span>
              <span className="font-medium">₹{contribution.toLocaleString()}</span>
            </label>
            <input type="range" min={1000} max={10000} step={100} value={contribution} onChange={e => setContribution(Number(e.target.value))} className="w-full accent-[#C9A227]" />
          </div>
          <div className="bg-[#16110A] text-[#FFF8EE] p-8 lg:p-10">
            <p className="text-xs tracking-[0.16em] uppercase text-[#F0C75E] mb-6">Estimated Monthly Earnings</p>
            <div className="space-y-4 text-sm">
              <div className="flex justify-between"><span>Level 1 (10%)</span><span>₹{l1.toLocaleString()}</span></div>
              <div className="flex justify-between"><span>Level 2 (5%)</span><span>₹{l2.toLocaleString()}</span></div>
              <div className="flex justify-between"><span>Leader (5%)</span><span>₹{leader.toLocaleString()}</span></div>
              <div className="flex justify-between"><span>Gold Bonus (4%)</span><span>₹{goldBonus.toLocaleString()}</span></div>
              <div className="border-t border-white/15 pt-5 flex justify-between font-[var(--font-heading)] text-4xl">
                <span>Total Monthly</span>
                <span className="text-[#F0C75E]">₹{total.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 border-t border-[#E8D5A3] text-center">
        <button type="button" onClick={onJoinClick} className="jb-btn">
          Start Earning <ArrowRight className="w-4 h-4" />
        </button>
      </section>
    </div>
  );
}
