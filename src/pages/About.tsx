import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Target, Award, Users, Shield, CheckCircle, FileText, Phone, Lock, X, Loader2, AlertCircle, ExternalLink } from 'lucide-react';
import PageHero from '../components/PageHero';
import { goldImages } from '../data/goldImages';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

interface PageProps { onJoinClick: () => void; }

type DocItem = {
  id: string;
  title: string;
  subtitle: string;
  file: string;
};

const COMPANY_DOCS: DocItem[] = [
  { id: 'gst', title: 'GST / RC Certificate', subtitle: 'Registration certificate', file: '/docs/gst-registration-certificate.pdf' },
  { id: 'license', title: 'Trade License Approval', subtitle: 'Official license approval', file: '/docs/trade-license-approval.pdf' },
  { id: 'udyam', title: 'Udyam Registration', subtitle: 'MSME / Udyam certificate', file: '/docs/udyam-registration.pdf' },
];

export default function About({ onJoinClick }: PageProps) {
  const { translate } = useLanguage();
  const { getAllUsers, user } = useAuth();
  const [verifyDoc, setVerifyDoc] = useState<DocItem | null>(null);
  const [mobile, setMobile] = useState('');
  const [error, setError] = useState('');
  const [checking, setChecking] = useState(false);

  const openDocRequest = (doc: DocItem) => {
    setVerifyDoc(doc);
    setError('');
    if (user && (user.role === 'member' || user.role === 'leader' || user.role === 'admin' || user.isLeader)) {
      setMobile(user.mobile);
    } else {
      setMobile('');
    }
  };

  const closeVerify = () => {
    setVerifyDoc(null);
    setMobile('');
    setError('');
    setChecking(false);
  };

  const handleVerifyAndOpen = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!/^[6-9]\d{9}$/.test(mobile)) {
      setError('Enter a valid 10-digit mobile number');
      return;
    }

    setChecking(true);

    const found = getAllUsers().find(u => u.mobile === mobile);
    const allowed =
      !!found &&
      (found.role === 'member' ||
        found.role === 'leader' ||
        found.role === 'admin' ||
        found.isLeader);

    setTimeout(() => {
      setChecking(false);
      if (!found) {
        setError('This number is not registered. Document access denied.');
        return;
      }
      if (!allowed) {
        setError('Only Members & Leaders can open company documents.');
        return;
      }
      if (!verifyDoc) return;

      window.open(verifyDoc.file, '_blank', 'noopener,noreferrer');
      closeVerify();
    }, 400);
  };

  const stats = [
    { icon: Heart, label: translate('about.stats.trust'), value: '12,000+' },
    { icon: Target, label: translate('about.stats.cities'), value: '200+' },
    { icon: Award, label: translate('about.stats.goldSold'), value: '₹5Cr+' },
    { icon: Users, label: translate('about.stats.leaders'), value: '500+' },
  ];

  const values = [
    { icon: Shield, title: translate('about.values.transparency.title'), desc: translate('about.values.transparency.desc') },
    { icon: Heart, title: translate('about.values.community.title'), desc: translate('about.values.community.desc') },
    { icon: Award, title: translate('about.values.quality.title'), desc: translate('about.values.quality.desc') },
  ];

  const timeline = [
    { year: '2023', title: translate('about.journey.2023.title'), desc: translate('about.journey.2023.desc') },
    { year: '2024', title: translate('about.journey.2024.title'), desc: translate('about.journey.2024.desc') },
    { year: '2025', title: translate('about.journey.2025.title'), desc: translate('about.journey.2025.desc') },
  ];

  return (
    <div className="min-h-screen bg-[#FFF8EE] text-[#1C1917]">
      <PageHero
        kicker={translate('about.hero.badge')}
        title={translate('about.hero.title1')}
        highlight="Jewellbox Club"
        subtitle={translate('about.hero.subtitle')}
        image={goldImages.hero}
        imageAlt="Traditional gold jewellery collection"
      />

      <section className="bg-[#16110A] text-[#FFF8EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map(item => (
            <div key={item.label}>
              <item.icon className="w-5 h-5 text-[#F0C75E] mb-3" />
              <p className="font-[var(--font-heading)] text-4xl">{item.value}</p>
              <p className="text-xs tracking-[0.16em] uppercase text-white/45 mt-2">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid lg:grid-cols-2">
        <div className="min-h-[420px] lg:min-h-[640px]">
          <img src={goldImages.necklace1} alt="Gold necklace set" className="w-full h-full object-cover" />
        </div>
        <div className="px-6 sm:px-12 lg:px-16 py-16 flex flex-col justify-center">
          <p className="jb-kicker mb-4">Our mission</p>
          <div className="jb-gold-rule mb-6" />
          <h2 className="font-[var(--font-heading)] text-4xl lg:text-5xl mb-6 leading-[1.14] overflow-visible">
            {translate('about.mission.title1')}{' '}
            <span className="italic text-[#C9A227]">{translate('about.mission.title2')}</span>
          </h2>
          <p className="text-[#3F3A34] leading-relaxed mb-4">{translate('about.mission.desc1')}</p>
          <p className="text-[#3F3A34] leading-relaxed mb-6">{translate('about.mission.desc2')}</p>
          <div className="flex flex-wrap gap-2 mb-8">
            {[translate('about.mission.badge1'), translate('about.mission.badge2'), translate('about.mission.badge3'), translate('about.mission.badge4')].map(badge => (
              <span key={badge} className="inline-flex items-center gap-2 text-sm border border-[#E8D5A3] px-3 py-1.5 bg-[#FFFFFF]">
                <CheckCircle className="w-4 h-4 text-[#C9A227]" />
                {badge}
              </span>
            ))}
          </div>
          <p className="font-[var(--font-heading)] italic text-3xl text-[#C9A227]">
            {translate('about.mission.quote')}
          </p>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="font-[var(--font-heading)] text-4xl lg:text-5xl mb-3">
            {translate('about.values.title1')}{' '}
            <span className="italic text-[#C9A227]">{translate('about.values.title2')}</span>
          </h2>
          <p className="text-[#6B645C] mb-12">{translate('about.values.subtitle')}</p>
          <div className="grid md:grid-cols-3 gap-0 border border-[#E8D5A3]">
            {values.map((item, i) => (
              <article key={item.title} className={`p-8 bg-[#FFFFFF] ${i < values.length - 1 ? 'md:border-r border-b md:border-b-0 border-[#E8D5A3]' : ''}`}>
                <p className="font-[var(--font-heading)] text-4xl text-[#F0C75E] mb-5">0{i + 1}</p>
                <item.icon className="w-5 h-5 text-[#C9A227] mb-4" />
                <h3 className="font-[var(--font-heading)] text-3xl mb-3">{item.title}</h3>
                <p className="text-sm text-[#6B645C] leading-relaxed">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-8 pb-20 max-w-5xl mx-auto px-4 sm:px-6">
        <h2 className="font-[var(--font-heading)] text-4xl lg:text-5xl mb-3">
          {translate('about.journey.title1')}{' '}
          <span className="italic text-[#C9A227]">{translate('about.journey.title2')}</span>
        </h2>
        <p className="text-[#6B645C] mb-10">{translate('about.journey.subtitle')}</p>
        <div>
          {timeline.map(item => (
            <div key={item.year} className="grid md:grid-cols-[140px_1fr] gap-4 py-7 border-t border-[#E8D5A3]">
              <p className="font-[var(--font-heading)] text-4xl text-[#C9A227]">{item.year}</p>
              <div>
                <h3 className="font-[var(--font-heading)] text-2xl mb-1">{item.title}</h3>
                <p className="text-sm text-[#6B645C]">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 bg-[#FFFFFF] border-y border-[#E8D5A3]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="inline-flex items-center gap-2 text-sm text-[#C9A227] mb-4">
            <Lock className="w-4 h-4" />
            Members & Leaders only
          </div>
          <h2 className="font-[var(--font-heading)] text-4xl lg:text-5xl mb-3">
            Company <span className="italic text-[#C9A227]">Documents</span>
          </h2>
          <p className="text-[#6B645C] max-w-2xl mb-10">
            GST, Trade License and Udyam certificates. Opening requires mobile verification — the number must be a registered member or leader.
          </p>
          <div className="grid md:grid-cols-3 gap-5">
            {COMPANY_DOCS.map(doc => (
              <article key={doc.id} className="bg-[#FFF8EE] border border-[#E8D5A3] p-7 flex flex-col">
                <FileText className="w-5 h-5 text-[#C9A227] mb-4" />
                <h3 className="font-[var(--font-heading)] text-2xl mb-1">{doc.title}</h3>
                <p className="text-sm text-[#6B645C] mb-6 flex-1">{doc.subtitle}</p>
                <button type="button" onClick={() => openDocRequest(doc)} className="jb-btn w-full">
                  <Lock className="w-4 h-4" />
                  Verify & Open
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="grid lg:grid-cols-2">
        <div className="min-h-[280px]">
          <img src={goldImages.bridal} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="bg-[#16110A] text-[#FFF8EE] px-6 sm:px-12 py-16 flex flex-col justify-center">
          <h2 className="font-[var(--font-heading)] text-4xl lg:text-5xl mb-4">
            {translate('about.cta.title1')}{' '}
            <span className="italic text-[#F0C75E]">{translate('about.cta.title2')}</span>
          </h2>
          <p className="text-white/65 mb-8 max-w-md">{translate('about.cta.subtitle')}</p>
          <button type="button" onClick={onJoinClick} className="jb-btn-gold self-start">
            {translate('about.cta.button')}
          </button>
        </div>
      </section>

      <AnimatePresence>
        {verifyDoc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/50"
            onClick={closeVerify}
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="relative w-full max-w-md bg-[#FFFFFF] border border-[#E8D5A3] p-6"
              onClick={e => e.stopPropagation()}
            >
              <button type="button" onClick={closeVerify} className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center" aria-label="Close">
                <X className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-3 mb-4 pr-8">
                <FileText className="w-5 h-5 text-[#C9A227]" />
                <div>
                  <h3 className="font-medium">{verifyDoc.title}</h3>
                  <p className="text-xs text-[#6B645C] flex items-center gap-1">
                    <Lock className="w-3 h-3" /> Member / Leader verification required
                  </p>
                </div>
              </div>

              <form onSubmit={handleVerifyAndOpen} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#6B645C] mb-1.5">Registered Mobile Number</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8A837A]" />
                    <span className="absolute left-10 top-1/2 -translate-y-1/2 text-sm text-[#8A837A]">+91</span>
                    <input
                      type="tel"
                      value={mobile}
                      onChange={e => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                      placeholder="Enter mobile number"
                      className="w-full pl-20 pr-4 py-3 bg-white border border-[#E8D5A3]"
                      required
                      disabled={checking}
                    />
                  </div>
                </div>

                {error && (
                  <div className="flex items-start gap-2 p-3 bg-red-50 border border-red-200 text-sm text-red-700">
                    <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                    <p>{error}</p>
                  </div>
                )}

                <button type="submit" disabled={checking || mobile.length !== 10} className="jb-btn w-full disabled:opacity-50">
                  {checking ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Checking…
                    </>
                  ) : (
                    <>
                      <ExternalLink className="w-4 h-4" />
                      Verify & Open Document
                    </>
                  )}
                </button>
                <p className="text-[11px] text-center text-[#8A837A]">
                  If the number is not in the database, or the role is buyer/individual, the document will not open.
                </p>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
