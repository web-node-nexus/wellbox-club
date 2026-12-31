import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRight, MessageCircle, Shield, Gem, Scale, Package,
} from 'lucide-react';
import { designImages, goldImages } from '../data/goldImages';
import { useLanguage } from '../context/LanguageContext';
import OrderGoldModal from '../components/OrderGoldModal';
import ProductInquiryModal, { type ShowroomProduct } from '../components/ProductInquiryModal';
import ProductCard from '../components/ProductCard';

interface LandingProps {
  onJoinClick: (tab?: 'member' | 'leader') => void;
}

function AnimatedCounter({ target, suffix = '', prefix = '' }: { target: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setInView(true);
    }, { threshold: 0.4 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const duration = 1600;
    const steps = 50;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <div ref={ref} className="text-4xl lg:text-6xl font-[var(--font-heading)] text-[#FFF8EE]">
      {prefix}{count.toLocaleString()}{suffix}
    </div>
  );
}

const FEATURED = [
  { name: 'Royal Necklace', weight: '45.5g', purity: '22K', image: designImages['Royal Necklace Set'], category: 'Necklace', desc: 'Traditional necklace with fine kundan work.' },
  { name: 'Diamond Ring', weight: '4.8g', purity: '22K', image: designImages['Minimalist Ring'], category: 'Ring', desc: 'Gold ring with diamond detailing.' },
  { name: 'Temple Set', weight: '120g', purity: '22K', image: designImages['Temple Jewelry Set'], category: 'Set', desc: 'Necklace, earrings and maang tikka.' },
  { name: 'Gold Coin', weight: '10g', purity: '24K', image: designImages['Gold Coin 10g'], category: 'Coins', desc: '24K gold coin for investment and gifting.' },
  { name: 'Jhumka Earrings', weight: '18.5g', purity: '22K', image: designImages['Jhumka Earrings'], category: 'Earrings', desc: 'Classic jhumkas with pearl drops.' },
  { name: 'Antique Bangles', weight: '28g', purity: '22K', image: designImages['Antique Bangles Pair'], category: 'Bangles', desc: 'Antique finish bangles with traditional motifs.' },
  { name: 'Bridal Choker', weight: '85g', purity: '22K', image: goldImages.mangalsutra, category: 'Bridal', desc: 'Bridal jewellery with stone detailing.' },
  { name: 'Gold Bar', weight: '50g', purity: '24K', image: designImages['Gold Bar 50g'], category: 'Coins', desc: 'Investment-grade 24K gold bar.' },
];

export default function Landing({ onJoinClick }: LandingProps) {
  const [orderGoldOpen, setOrderGoldOpen] = useState(false);
  const [inquiryProduct, setInquiryProduct] = useState<ShowroomProduct | null>(null);
  const [inquiryMode, setInquiryMode] = useState<'detail' | 'buy' | null>(null);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [calcMembers, setCalcMembers] = useState(20);
  const [calcContribution, setCalcContribution] = useState(3000);
  const { translate } = useLanguage();

  const testimonials = [
    { name: 'Rajesh Kumar', city: 'Jaipur', text: 'Jewellbox Club changed my life. In 6 months I built a 50-member team and became a Leader. Monthly income is ₹45,000+.', earning: '₹45,000/mo' },
    { name: 'Priya Sharma', city: 'Delhi', text: 'I bought gold directly from the manufacturer via the digital showroom — a much lower price, plus income from referrals.', earning: '₹28,000/mo' },
    { name: 'Amit Patel', city: 'Mumbai', text: 'After the 12-month lock I converted contributions to gold. Commissions credit cleanly. A serious platform.', earning: '₹62,000/mo' },
  ];

  const incomeL1 = calcMembers * calcContribution * 0.10;
  const incomeL2 = Math.floor(calcMembers * 0.5) * calcContribution * 0.05;
  const leaderIncome = calcMembers * calcContribution * 0.05;
  const totalMonthly = incomeL1 + incomeL2 + leaderIncome;

  return (
    <div className="min-h-screen bg-[#FFF8EE] text-[#1C1917]">
      <section className="grid lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] min-h-[100svh] jb-hero-glow">
        <div className="relative flex flex-col justify-end lg:justify-center px-5 sm:px-10 lg:px-14 pb-10 pt-32 lg:pt-36 order-2 lg:order-1">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <p className="jb-kicker mb-4">{translate('hero.tagline')}</p>
            <div className="jb-gold-rule mb-5" />
            <h1 className="font-[var(--font-heading)] text-[3.1rem] sm:text-6xl lg:text-[4.7rem] leading-[1.14] text-[#1C1917] mb-4 overflow-visible pt-1 pb-1">
              {translate('hero.title1')}{' '}
              <span className="italic jb-gold-shine">{translate('hero.title2')}</span>
            </h1>
            <p className="text-base lg:text-lg text-[#3F3A34] max-w-md leading-relaxed mb-3">
              {translate('hero.title3')}
            </p>
            <p className="text-sm text-[#6B645C] max-w-md leading-relaxed mb-6">
              {translate('hero.subtitle')}{' '}
              <span className="text-[#1C1917] font-medium">{translate('hero.subtitleHighlight')}</span>
              <span className="block mt-2 tracking-wide">{translate('hero.subtitle2')}</span>
            </p>
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
              <Link to="/gold-showroom-public" className="jb-btn-gold whitespace-nowrap">
                Shop the collection
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>
              <button type="button" onClick={() => onJoinClick('member')} className="jb-btn-outline whitespace-nowrap">
                {translate('navbar.becomeMember')}
              </button>
              <button type="button" onClick={() => onJoinClick('leader')} className="jb-btn-gold whitespace-nowrap">
                {translate('navbar.becomeLeader')}
              </button>
            </div>
            <button
              type="button"
              onClick={() => setOrderGoldOpen(true)}
              className="mt-5 text-[11px] tracking-[0.18em] uppercase text-[#C9A227] hover:text-[#A07812]"
            >
              Order gold by weight
            </button>
          </motion.div>
        </div>
        <div className="relative min-h-[52vh] lg:min-h-full order-1 lg:order-2 jb-frame">
          <img
            src={goldImages.hero}
            alt="Traditional gold jewellery collection"
            className="jb-jewel absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-[#F0C75E]/15 via-transparent to-white/20" />
          <span className="jb-sparkle" aria-hidden />
        </div>
      </section>

      <section className="bg-white/70 border-y border-[#E8D5A3] shadow-[0_10px_30px_rgba(201,162,39,0.08)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: Shield, label: 'BIS Hallmarked' },
            { icon: Gem, label: '22K & 24K gold' },
            { icon: Scale, label: 'Weight shown first' },
            { icon: Package, label: 'Insured delivery' },
          ].map(item => (
            <div key={item.label} className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FFF4C8] to-[#F0C75E] flex items-center justify-center shadow-[0_0_16px_rgba(240,199,94,0.4)]">
                <item.icon className="w-5 h-5 text-[#16110A]" />
              </span>
              <p className="text-[11px] tracking-[0.18em] uppercase text-[#3F3A34]">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="jb-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
            <div>
              <p className="jb-kicker mb-3">Collections</p>
              <h2 className="text-4xl lg:text-6xl font-[var(--font-heading)]">Shop by category</h2>
            </div>
            <Link to="/gold-showroom-public" className="jb-link self-start">
              {translate('showroom.exploreShowroom')} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-12 lg:grid-rows-[270px_270px_230px] gap-3 lg:gap-4">
            <Link to="/gold-showroom-public" className="group relative col-span-2 lg:col-span-6 lg:row-span-2 min-h-[320px] overflow-hidden">
              <img src={goldImages.necklace1} alt="Necklaces" className="jb-jewel absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#16110A]/78 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6">
                <p className="text-[10px] tracking-[0.24em] uppercase text-[#F0C75E] mb-2">01</p>
                <p className="font-[var(--font-heading)] text-4xl text-[#FFF8EE]">Necklaces</p>
              </div>
            </Link>
            <Link to="/gold-showroom-public" className="group relative col-span-1 lg:col-span-3 min-h-[220px] overflow-hidden">
              <img src={goldImages.earring1} alt="Earrings" className="jb-jewel absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#16110A]/72 via-transparent to-transparent" />
              <p className="absolute bottom-5 left-5 font-[var(--font-heading)] text-3xl text-[#FFF8EE]">Earrings</p>
            </Link>
            <Link to="/gold-showroom-public" className="group relative col-span-1 lg:col-span-3 min-h-[220px] overflow-hidden">
              <img src={goldImages.gold3} alt="Bangles" className="jb-jewel absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#16110A]/72 via-transparent to-transparent" />
              <p className="absolute bottom-5 left-5 font-[var(--font-heading)] text-3xl text-[#FFF8EE]">Bangles</p>
            </Link>
            <Link to="/gold-showroom-public" className="group relative col-span-1 lg:col-span-3 min-h-[180px] overflow-hidden">
              <img src={goldImages.ring1} alt="Rings" className="jb-jewel absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#16110A]/72 via-transparent to-transparent" />
              <p className="absolute bottom-5 left-5 font-[var(--font-heading)] text-2xl text-[#FFF8EE]">Rings</p>
            </Link>
            <Link to="/gold-showroom-public" className="group relative col-span-1 lg:col-span-3 min-h-[180px] overflow-hidden">
              <img src={goldImages.bridal} alt="Bridal" className="jb-jewel absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#16110A]/72 via-transparent to-transparent" />
              <p className="absolute bottom-5 left-5 font-[var(--font-heading)] text-2xl text-[#FFF8EE]">Bridal</p>
            </Link>
            <Link to="/gold-showroom-public" className="group relative col-span-2 lg:col-span-4 min-h-[180px] overflow-hidden">
              <img src={goldImages.coin1} alt="Coins" className="jb-jewel absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#16110A]/72 via-transparent to-transparent" />
              <p className="absolute bottom-5 left-5 font-[var(--font-heading)] text-2xl text-[#FFF8EE]">Coins</p>
            </Link>
            <Link to="/gold-showroom-public" className="group relative hidden lg:block lg:col-span-4 min-h-[180px] overflow-hidden">
              <img src={goldImages.chain1} alt="Chains" className="jb-jewel absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#16110A]/72 via-transparent to-transparent" />
              <p className="absolute bottom-5 left-5 font-[var(--font-heading)] text-2xl text-[#FFF8EE]">Chains</p>
            </Link>
            <Link to="/gold-showroom-public" className="group relative hidden lg:block lg:col-span-4 min-h-[180px] overflow-hidden">
              <img src={goldImages.coin2} alt="Bars" className="jb-jewel absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#16110A]/72 via-transparent to-transparent" />
              <p className="absolute bottom-5 left-5 font-[var(--font-heading)] text-2xl text-[#FFF8EE]">Investment</p>
            </Link>
          </div>
        </div>
      </section>

      <section className="pb-20 lg:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
            <div>
              <p className="jb-kicker mb-3">{translate('showroom.title')}</p>
              <h2 className="text-4xl lg:text-6xl font-[var(--font-heading)] leading-[1.14] overflow-visible">
                {translate('showroom.heading')}{' '}
                <span className="italic jb-gold-shine">{translate('showroom.headingHighlight')}</span>
              </h2>
              <p className="text-[#6B645C] mt-3 max-w-xl">{translate('showroom.subtitle')}</p>
            </div>
            <Link to="/gold-showroom-public" className="jb-btn-outline self-start">
              {translate('showroom.exploreShowroom')}
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-12">
            {FEATURED.map(item => (
              <ProductCard
                key={item.name}
                item={item}
                viewLabel={translate('showroom.viewDetails')}
                buyLabel={translate('showroom.buyNow')}
                onDetail={() => { setInquiryProduct(item); setInquiryMode('detail'); }}
                onBuy={() => { setInquiryProduct(item); setInquiryMode('buy'); }}
              />
            ))}
          </div>

          <p className="text-sm text-[#6B645C] mt-10">
            {translate('showroom.proTip')} {translate('showroom.proTipText')}
          </p>
        </div>
      </section>

      <section className="bg-[#16110A] text-[#FFF8EE]">
        <div className="grid lg:grid-cols-2">
          <div className="min-h-[420px] lg:min-h-[640px] jb-frame">
            <img src={goldImages.mangalsutra} alt="Bridal gold jewellery" className="jb-jewel w-full h-full object-cover" />
            <span className="jb-sparkle" aria-hidden />
          </div>
          <div className="px-6 sm:px-12 lg:px-16 py-16 flex flex-col justify-center bg-[radial-gradient(circle_at_80%_20%,rgba(240,199,94,0.16),transparent_36%),#16110A]">
            <p className="jb-kicker mb-4 text-[#F0C75E]">The atelier</p>
            <div className="jb-gold-rule mb-6" />
            <h2 className="text-4xl lg:text-6xl font-[var(--font-heading)] leading-[1.14] mb-6 overflow-visible">Jewellery, photographed as it is made.</h2>
            <p className="text-white/70 leading-relaxed mb-8 max-w-md">
              Necklaces, rings, bangles and coins from certified manufacturers — shown with weight and purity, priced at the live factory rate.
            </p>
            <Link to="/gold-showroom-public" className="jb-link self-start text-[#F0C75E] border-[#F0C75E]">
              View the showroom <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#16110A] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { target: 12500, suffix: '+', label: translate('hero.stats.activeMembers') },
            { target: 850, suffix: '+', label: translate('hero.stats.goldDesigns') },
            { target: 2, prefix: '₹', suffix: 'Cr+', label: translate('hero.stats.goldSold') },
            { target: 500, suffix: '+', label: translate('hero.stats.activeLeaders') },
          ].map(stat => (
            <div key={stat.label}>
              <AnimatedCounter target={stat.target} suffix={stat.suffix} prefix={stat.prefix} />
              <p className="text-xs tracking-[0.16em] uppercase text-white/45 mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="jb-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-16">
            <div>
              <p className="jb-kicker mb-3">{translate('leaderProgram.title')}</p>
              <h2 className="text-4xl lg:text-6xl font-[var(--font-heading)] mb-4 leading-[1.08] overflow-visible">
                {translate('leaderProgram.heading1')}{' '}
                <span className="italic jb-gold-shine">{translate('leaderProgram.heading2')}</span>
              </h2>
              <p className="text-[#6B645C] mb-8 max-w-md">{translate('leaderProgram.subtitle')}</p>
              <button type="button" onClick={() => onJoinClick('leader')} className="jb-btn-gold">
                {translate('navbar.becomeLeader')}
              </button>
            </div>
            <div className="space-y-0">
              {[
                { n: '01', title: translate('leaderProgram.steps.step1.title'), desc: translate('leaderProgram.steps.step1.desc') },
                { n: '02', title: translate('leaderProgram.steps.step2.title'), desc: `${translate('leaderProgram.steps.step2.desc')} ${translate('leaderProgram.steps.step2.descHighlight')} ${translate('leaderProgram.steps.step2.desc2')}` },
                { n: '03', title: translate('leaderProgram.steps.step3.title'), desc: `${translate('leaderProgram.steps.step3.desc')} ${translate('leaderProgram.steps.step3.descHighlight')}${translate('leaderProgram.steps.step3.desc2')}` },
              ].map(step => (
                <div key={step.n} className="grid grid-cols-[72px_1fr] gap-4 py-7 border-t border-[#E8D5A3]">
                  <p className="font-[var(--font-heading)] text-3xl text-[#C9A227]">{step.n}</p>
                  <div>
                    <h3 className="font-[var(--font-heading)] text-3xl mb-2">{step.title}</h3>
                    <p className="text-sm text-[#6B645C] leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 grid md:grid-cols-2 gap-8 text-sm text-[#5C564E] border-t border-[#E8D5A3] pt-10">
            <p><strong className="text-[#1C1917]">{translate('leaderProgram.rules.rule1.title')}.</strong> {translate('leaderProgram.rules.rule1.desc')} {translate('leaderProgram.rules.rule1.descHighlight')} {translate('leaderProgram.rules.rule1.desc2')}</p>
            <p><strong className="text-[#1C1917]">{translate('leaderProgram.rules.rule2.title')}.</strong> {translate('leaderProgram.rules.rule2.desc')} {translate('leaderProgram.rules.rule2.descHighlight')} {translate('leaderProgram.rules.rule2.desc2')}</p>
            <p><strong className="text-[#1C1917]">{translate('leaderProgram.rules.rule3.title')}.</strong> {translate('leaderProgram.rules.rule3.desc')} {translate('leaderProgram.rules.rule3.descHighlight')} {translate('leaderProgram.rules.rule3.desc2')}</p>
            <p><strong className="text-[#1C1917]">{translate('leaderProgram.rules.rule4.title')}.</strong> {translate('leaderProgram.rules.rule4.desc')} {translate('leaderProgram.rules.rule4.descHighlight')}{translate('leaderProgram.rules.rule4.desc2')}</p>
          </div>
          <p className="text-xs text-[#6B645C] mt-6">{translate('leaderProgram.steps.step2.importantText')}</p>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-[#16110A] text-[#FFF8EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="jb-kicker mb-3 text-[#F0C75E]">{translate('common.features')}</p>
          <h2 className="text-4xl lg:text-6xl font-[var(--font-heading)] mb-3">{translate('howItWorks.title')}</h2>
          <p className="text-white/55 mb-14 max-w-xl">{translate('howItWorks.subtitle')}</p>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              { step: '01', title: translate('howItWorks.steps.step1.title'), desc: translate('howItWorks.steps.step1.desc') },
              { step: '02', title: translate('howItWorks.steps.step2.title'), desc: translate('howItWorks.steps.step2.desc') },
              { step: '03', title: translate('howItWorks.steps.step3.title'), desc: translate('howItWorks.steps.step3.desc') },
            ].map(item => (
              <div key={item.step}>
                <p className="font-[var(--font-heading)] text-6xl text-[#F0C75E] mb-4">{item.step}</p>
                <h3 className="font-[var(--font-heading)] text-3xl mb-3">{item.title}</h3>
                <p className="text-sm text-white/60 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="jb-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="jb-kicker mb-3">{translate('common.features')}</p>
          <h2 className="text-4xl lg:text-6xl font-[var(--font-heading)] mb-3">{translate('incomePlan.title')}</h2>
          <p className="text-[#6B645C] mb-12">{translate('incomePlan.subtitle')}</p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-0 border border-[#E8D5A3] mb-12">
            {[
              { title: translate('incomePlan.commissions.level1'), rate: '10%', desc: translate('incomePlan.commissions.level1Desc') },
              { title: translate('incomePlan.commissions.level2'), rate: '5%', desc: translate('incomePlan.commissions.level2Desc') },
              { title: translate('incomePlan.commissions.leader'), rate: '5%', desc: translate('incomePlan.commissions.leaderDesc') },
              { title: translate('incomePlan.commissions.goldBonus'), rate: '4%', desc: translate('incomePlan.commissions.goldBonusDesc') },
            ].map(item => (
              <div key={item.title} className="p-8 border-b sm:border-b-0 sm:border-r last:border-r-0 border-[#E8D5A3] bg-[#FFFFFF]">
                <p className="font-[var(--font-heading)] text-5xl text-[#C9A227] mb-3">{item.rate}</p>
                <p className="font-medium mb-1">{item.title}</p>
                <p className="text-sm text-[#6B645C]">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-0 border border-[#E8D5A3]">
            <div className="p-8 lg:p-10 bg-[#FFFFFF]">
              <h3 className="font-[var(--font-heading)] text-3xl mb-1">{translate('incomePlan.calculator.title')}</h3>
              <p className="text-sm text-[#6B645C] mb-8">{translate('incomePlan.calculator.subtitle')}</p>
              <label className="flex justify-between text-sm mb-2">
                <span>{translate('incomePlan.calculator.teamMembers')}</span>
                <span className="font-medium">{calcMembers}</span>
              </label>
              <input type="range" min={5} max={200} value={calcMembers} onChange={e => setCalcMembers(Number(e.target.value))} className="w-full mb-6 accent-[#C9A227]" />
              <label className="flex justify-between text-sm mb-2">
                <span>{translate('incomePlan.calculator.monthlyContribution')}</span>
                <span className="font-medium">₹{calcContribution.toLocaleString()}</span>
              </label>
              <input type="range" min={1000} max={10000} step={100} value={calcContribution} onChange={e => setCalcContribution(Number(e.target.value))} className="w-full accent-[#C9A227]" />
            </div>
            <div className="bg-[#16110A] text-[#FFF8EE] p-8 lg:p-10">
              <p className="text-xs tracking-[0.16em] uppercase text-[#F0C75E] mb-6">{translate('incomePlan.calculator.estimatedIncome')}</p>
              <div className="space-y-4 text-sm">
                <div className="flex justify-between"><span>{translate('incomePlan.commissions.level1')} (10%)</span><span>₹{incomeL1.toLocaleString()}</span></div>
                <div className="flex justify-between"><span>{translate('incomePlan.commissions.level2')} (5%)</span><span>₹{incomeL2.toLocaleString()}</span></div>
                <div className="flex justify-between"><span>{translate('incomePlan.commissions.leader')} (5%)</span><span>₹{leaderIncome.toLocaleString()}</span></div>
                <div className="border-t border-white/15 pt-5 flex justify-between font-[var(--font-heading)] text-4xl">
                  <span>{translate('incomePlan.calculator.totalMonthly')}</span>
                  <span className="text-[#F0C75E]">₹{totalMonthly.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-28 overflow-hidden bg-[#16110A] text-[#FFF8EE]">
        <img src={goldImages.earring1} alt="" className="absolute inset-0 h-full w-full object-cover opacity-20" />
        <div className="absolute inset-0 bg-[#16110A]/75" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <p className="jb-kicker mb-4 text-[#F0C75E]">{translate('testimonials.title')}</p>
          <AnimatePresence mode="wait">
            <motion.div
              key={testimonialIdx}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
            >
              <p className="font-[var(--font-heading)] text-3xl lg:text-4xl italic leading-relaxed mb-8">
                “{testimonials[testimonialIdx].text}”
              </p>
              <p className="font-medium">{testimonials[testimonialIdx].name}</p>
              <p className="text-sm text-white/55">{testimonials[testimonialIdx].city} · {testimonials[testimonialIdx].earning}</p>
            </motion.div>
          </AnimatePresence>
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setTestimonialIdx(i)}
                className={`h-1.5 ${i === testimonialIdx ? 'w-8 bg-[#F0C75E]' : 'w-2 bg-white/30'}`}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="grid lg:grid-cols-2 min-h-[56vh]">
        <div className="relative min-h-[320px]">
          <img src={goldImages.bridal} alt="" className="jb-jewel absolute inset-0 h-full w-full object-cover" />
          <span className="jb-sparkle" aria-hidden />
        </div>
        <div className="bg-[#16110A] text-[#FFF8EE] px-6 sm:px-12 lg:px-16 py-16 flex flex-col justify-center">
          <h2 className="text-4xl lg:text-6xl font-[var(--font-heading)] leading-[1.08] mb-4 overflow-visible">
            {translate('finalCTA.title1')}{' '}
            <span className="italic jb-gold-shine">{translate('finalCTA.title2')}</span>
          </h2>
          <p className="text-white/65 mb-8 max-w-md">{translate('finalCTA.subtitle')}</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <button type="button" onClick={() => onJoinClick('member')} className="jb-btn-gold">
              {translate('finalCTA.joinFree')}
            </button>
            <button type="button" onClick={() => onJoinClick('leader')} className="jb-btn-ghost">
              {translate('navbar.becomeLeader')}
            </button>
            <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="jb-btn-ghost">
              <MessageCircle className="w-4 h-4" />
              {translate('showroom.whatsappUs')}
            </a>
          </div>
        </div>
      </section>

      <OrderGoldModal isOpen={orderGoldOpen} onClose={() => setOrderGoldOpen(false)} />
      <ProductInquiryModal
        product={inquiryProduct}
        mode={inquiryMode}
        onClose={() => {
          setInquiryProduct(null);
          setInquiryMode(null);
        }}
        onSwitchToBuy={() => setInquiryMode('buy')}
      />
    </div>
  );
}
