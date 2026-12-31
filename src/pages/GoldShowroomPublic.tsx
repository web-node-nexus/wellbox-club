import { Phone, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { designImages, goldImages } from '../data/goldImages';
import { useLanguage } from '../context/LanguageContext';
import ProductInquiryModal, { type ShowroomProduct } from '../components/ProductInquiryModal';
import ProductCard from '../components/ProductCard';

interface PageProps { onJoinClick: () => void; }

export default function GoldShowroomPublic({ onJoinClick }: PageProps) {
  const { translate } = useLanguage();
  const [category, setCategory] = useState('all');
  const [inquiryProduct, setInquiryProduct] = useState<ShowroomProduct | null>(null);
  const [inquiryMode, setInquiryMode] = useState<'detail' | 'buy' | null>(null);

  const defaultDesigns = [
    { name: 'Royal Necklace Set', category: 'Necklace', weight: 45.5, purity: '22K', making: '₹800/g', image: designImages['Royal Necklace Set'], desc: 'Traditional necklace with fine kundan work.' },
    { name: 'Antique Bangles Pair', category: 'Bangles', weight: 28, purity: '22K', making: '₹600/g', image: designImages['Antique Bangles Pair'], desc: 'Antique finish bangles with traditional motifs.' },
    { name: 'Diamond Cut Chain', category: 'Chain', weight: 15.2, purity: '22K', making: '₹500/g', image: designImages['Diamond Cut Chain'], desc: 'Diamond-cut gold chain with a clean finish.' },
    { name: 'Temple Jewelry Set', category: 'Set', weight: 120, purity: '22K', making: '₹1200/g', image: designImages['Temple Jewelry Set'], desc: 'Necklace, earrings and maang tikka.' },
    { name: 'Minimalist Ring', category: 'Ring', weight: 4.8, purity: '22K', making: '₹400/g', image: designImages['Minimalist Ring'], desc: 'Gold ring with diamond detailing.' },
    { name: 'Jhumka Earrings', category: 'Earrings', weight: 18.5, purity: '22K', making: '₹700/g', image: designImages['Jhumka Earrings'], desc: 'Classic jhumkas with pearl drops.' },
    { name: 'Gold Coin 10g', category: 'Coins', weight: 10, purity: '24K', making: '₹200/g', image: designImages['Gold Coin 10g'], desc: '24K gold coin for investment and gifting.' },
    { name: 'Bridal Choker', category: 'Necklace', weight: 85, purity: '22K', making: '₹1500/g', image: goldImages.mangalsutra, desc: 'Bridal choker with stone detailing.' },
    { name: 'Anklet Pair', category: 'Anklet', weight: 22, purity: '22K', making: '₹550/g', image: designImages['Anklet Pair'], desc: 'Traditional anklets with fine craftsmanship.' },
    { name: 'Mangalsutra', category: 'Necklace', weight: 12, purity: '22K', making: '₹650/g', image: designImages['Mangalsutra'], desc: 'Classic mangalsutra with gold pendant.' },
    { name: 'Nose Ring', category: 'Earrings', weight: 2.5, purity: '22K', making: '₹450/g', image: designImages['Nose Ring'], desc: 'Delicate nose ring with a subtle accent.' },
    { name: 'Gold Bar 50g', category: 'Coins', weight: 50, purity: '24K', making: '₹150/g', image: designImages['Gold Bar 50g'], desc: 'Investment-grade 24K gold bar.' },
  ];

  const [designs] = useState(() => {
    const adminDesigns = localStorage.getItem('admin_gold_designs');
    if (adminDesigns) {
      const parsed = JSON.parse(adminDesigns);
      const adminFormatted = parsed
        .filter((d: { isActive?: boolean }) => d.isActive)
        .map((d: { name: string; category: string; weightGrams: number; purity: string; makingCharges: string; images: string[]; description?: string }) => ({
          name: d.name,
          category: d.category,
          weight: d.weightGrams,
          purity: d.purity,
          making: d.makingCharges,
          image: d.images[0] || designImages[d.name] || designImages['Royal Necklace Set'],
          desc: d.description || 'Premium gold jewellery design',
        }));
      return [...adminFormatted, ...defaultDesigns];
    }
    return defaultDesigns;
  });

  const categories = ['all', ...new Set(designs.map(d => d.category))];
  const filtered = category === 'all' ? designs : designs.filter(d => d.category === category);

  const categoryThumbs: Record<string, string> = {
    Necklace: goldImages.necklace1,
    Bangles: goldImages.bangle1,
    Chain: goldImages.chain1,
    Set: goldImages.set1,
    Ring: goldImages.ring1,
    Earrings: goldImages.earring1,
    Coins: goldImages.coin1,
    Anklet: goldImages.anklet,
  };

  return (
    <div className="min-h-screen bg-[#FFF8EE] text-[#1C1917]">
      <section className="relative min-h-[70vh] lg:min-h-[78vh] flex items-end overflow-hidden bg-[#16110A]">
        <img src={goldImages.hero} alt="Traditional gold jewellery collection" className="jb-jewel absolute inset-0 h-full w-full object-cover object-center" />
        <span className="jb-sparkle" aria-hidden />
        <div className="absolute inset-0 bg-gradient-to-r from-[#16110A]/82 via-[#16110A]/38 to-[#16110A]/12" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#16110A]/70 via-transparent to-[#FFF4C8]/12" />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 lg:pb-20 pt-44 lg:pt-52">
          <p className="jb-kicker mb-5 text-[#F0C75E]">{translate('goldShowroomPage.hero.badge')}</p>
          <div className="jb-gold-rule mb-6" />
          <h1 className="text-5xl lg:text-8xl font-[var(--font-heading)] mb-5 text-[#FFF8EE] max-w-4xl leading-[1.14] overflow-visible pb-1">
            {translate('goldShowroomPage.hero.title1')}{' '}
            <span className="italic jb-gold-shine">{translate('goldShowroomPage.hero.title2')}</span>
          </h1>
          <p className="text-white/70 max-w-lg mb-8">{translate('goldShowroomPage.hero.subtitle')}</p>
          <button type="button" onClick={onJoinClick} className="jb-btn-gold">
            Become a Member
          </button>
        </div>
      </section>

      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <p className="jb-kicker mb-2">Browse</p>
            <h2 className="text-4xl lg:text-5xl font-[var(--font-heading)]">{translate('goldShowroomPage.filter.title')}</h2>
          </div>
          <p className="text-sm tracking-[0.14em] uppercase text-[#6B645C]">{filtered.length} designs</p>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-4 mb-10">
          {categories.map(cat => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`shrink-0 text-left min-w-[112px] ${category === cat ? 'opacity-100' : 'opacity-70 hover:opacity-100'}`}
            >
              <div className={`h-20 w-28 overflow-hidden mb-2 border shadow-[0_8px_18px_rgba(201,162,39,0.12)] ${category === cat ? 'border-[#F0C75E] shadow-[0_0_18px_rgba(240,199,94,0.4)]' : 'border-[#E8D5A3]'}`}>
                <img
                  src={cat === 'all' ? goldImages.hero : categoryThumbs[cat] || goldImages.gold1}
                  alt=""
                  className="jb-jewel h-full w-full object-cover"
                />
              </div>
              <span className={`block text-[11px] tracking-[0.14em] uppercase ${category === cat ? 'text-[#C9A227]' : 'text-[#3F3A34]'}`}>
                {cat === 'all' ? translate('goldShowroomPage.filter.allDesigns') : cat}
              </span>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-5 gap-y-12">
          {filtered.map((item, i) => (
            <ProductCard
              key={`${item.name}-${i}`}
              item={item}
              viewLabel={translate('showroom.viewDetails')}
              buyLabel={translate('showroom.buyNow')}
              onDetail={() => { setInquiryProduct(item); setInquiryMode('detail'); }}
              onBuy={() => { setInquiryProduct(item); setInquiryMode('buy'); }}
            />
          ))}
        </div>

        <div className="mt-20 grid lg:grid-cols-2 bg-[#16110A] text-[#FFF8EE] overflow-hidden">
          <div className="min-h-[280px]">
            <img src={goldImages.necklace1} alt="" className="jb-jewel w-full h-full object-cover" />
          </div>
          <div className="p-10 lg:p-14 flex flex-col justify-center">
            <h3 className="font-[var(--font-heading)] text-4xl lg:text-5xl mb-4 leading-[1.14] overflow-visible">
              {translate('goldShowroomPage.contact.title1')}{' '}
              <span className="italic jb-gold-shine">{translate('goldShowroomPage.contact.title2')}</span>
            </h3>
            <p className="text-white/65 mb-8 max-w-md">{translate('goldShowroomPage.contact.subtitle')}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="tel:+919876543210" className="jb-btn-gold">
                <Phone className="w-4 h-4" /> {translate('goldShowroomPage.contact.callNow')}
              </a>
              <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="jb-btn-ghost">
                <MessageCircle className="w-4 h-4" /> {translate('goldShowroomPage.contact.whatsappUs')}
              </a>
            </div>
          </div>
        </div>
      </section>

      <ProductInquiryModal
        product={inquiryProduct}
        mode={inquiryMode}
        onClose={() => { setInquiryProduct(null); setInquiryMode(null); }}
        onSwitchToBuy={() => setInquiryMode('buy')}
      />
    </div>
  );
}
