import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';
import BrandLogo from './BrandLogo';

interface NavbarProps {
  onJoinClick?: (tab?: 'member' | 'leader') => void;
}

export default function Navbar({ onJoinClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { translate } = useLanguage();

  const publicRoutes = [
    '/',
    '/about',
    '/how-it-works',
    '/income-plan',
    '/leader-program',
    '/gold-showroom-public',
    '/why-buy-gold',
    '/faq',
    '/contact',
    '/terms',
    '/privacy',
    '/refund-policy',
    '/login',
    '/register',
  ];

  const isPublicRoute =
    publicRoutes.includes(location.pathname) || location.pathname.startsWith('/register/');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  if (!isPublicRoute) return null;

  const navLinks = [
    { label: translate('navbar.home'), path: '/' },
    { label: 'Collections', path: '/gold-showroom-public' },
    { label: translate('navbar.howItWorks'), path: '/how-it-works' },
    { label: translate('navbar.incomePlan'), path: '/income-plan' },
    { label: translate('navbar.leaders'), path: '/leader-program' },
    { label: translate('navbar.about'), path: '/about' },
    { label: translate('navbar.contact'), path: '/contact' },
  ];

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50">
        <div className="jb-gold-bar h-8 flex items-center overflow-hidden">
          <div className="marquee-content flex gap-10 text-[10px] tracking-[0.22em] uppercase whitespace-nowrap px-4 font-semibold">
            {[
              'BIS Hallmarked 22K & 24K',
              'Direct from manufacturer',
              'Insured delivery',
              'Jaipur atelier',
              'Transparent weight & purity',
              'BIS Hallmarked 22K & 24K',
              'Direct from manufacturer',
              'Insured delivery',
              'Jaipur atelier',
              'Transparent weight & purity',
            ].map((item, i) => (
              <span key={`${item}-${i}`}>{item}</span>
            ))}
          </div>
        </div>

        <nav className={`transition-all duration-300 bg-[#FFFCF6]/92 backdrop-blur-md ${scrolled ? 'shadow-[0_8px_24px_rgba(201,162,39,0.12)]' : 'shadow-[0_1px_0_#E8D5A3]'}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-center justify-between h-[4.25rem] lg:h-[5rem] gap-3">
              <Link to="/" className="flex items-center gap-3 shrink-0">
                <BrandLogo size={46} className="drop-shadow-[0_0_12px_rgba(240,199,94,0.55)]" />
                <div>
                  <p className="font-display text-[1.15rem] sm:text-[1.35rem] leading-none tracking-wide text-[#1C1917]">
                    Jewellbox Club
                  </p>
                  <p className="hidden sm:block text-[10px] tracking-[0.28em] uppercase text-[#C9A227] mt-1">Fine Gold Jewellery</p>
                </div>
              </Link>

              <div className="hidden xl:flex items-center gap-1">
                {navLinks.map(link => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`px-2 py-1.5 text-[11px] tracking-[0.12em] uppercase whitespace-nowrap transition-colors ${
                      location.pathname === link.path
                        ? 'text-[#C9A227]'
                        : 'text-[#3F3A34] hover:text-[#C9A227]'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <div className="hidden lg:flex items-center gap-3 shrink-0">
                <LanguageSwitcher variant="light" align="end" compact />
                <Link
                  to="/login"
                  className="text-[11px] tracking-[0.16em] uppercase border-b pb-0.5 whitespace-nowrap text-[#1C1917] border-[#1C1917] hover:text-[#C9A227] hover:border-[#C9A227]"
                >
                  {translate('common.signIn')}
                </Link>
                <button
                  type="button"
                  onClick={() => onJoinClick?.('leader')}
                  className="jb-btn-gold !min-h-10 !py-2 !px-4 whitespace-nowrap"
                >
                  {translate('navbar.becomeLeader')}
                </button>
                <Link
                  to="/gold-showroom-public"
                  className="jb-btn-gold !min-h-10 !py-2 !px-4 whitespace-nowrap"
                >
                  Shop Gold
                </Link>
              </div>

              <div className="flex items-center gap-2 xl:hidden">
                <button
                  type="button"
                  onClick={() => onJoinClick?.('leader')}
                  className="lg:!hidden jb-btn-gold !w-auto !min-h-9 !py-1.5 !px-3 !text-[10px] whitespace-nowrap"
                >
                  {translate('navbar.becomeLeader')}
                </button>
                <button
                  onClick={() => setMobileOpen(!mobileOpen)}
                  className="p-2 text-[#1C1917]"
                  aria-label="Open menu"
                >
                  {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </div>
            </div>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 xl:hidden"
          >
            <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.25 }}
              className="absolute right-0 top-0 bottom-0 w-80 bg-[#FFF8EE] text-[#1C1917] p-6 overflow-y-auto shadow-[-12px_0_40px_rgba(201,162,39,0.18)]"
            >
              <div className="pt-24 space-y-1">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onJoinClick?.('leader');
                  }}
                  className="jb-btn-gold mb-3 w-full"
                >
                  {translate('navbar.becomeLeader')}
                </button>
                {navLinks.map(link => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileOpen(false)}
                    className={`block px-3 py-3 text-lg font-[var(--font-heading)] ${
                      location.pathname === link.path ? 'text-[#C9A227]' : 'text-[#1C1917]'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  to="/faq"
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-3 text-lg font-[var(--font-heading)] text-[#1C1917]"
                >
                  {translate('navbar.faq')}
                </Link>
                <div className="pt-4">
                  <LanguageSwitcher variant="light" align="start" />
                </div>
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="mt-4 flex w-full min-h-12 items-center justify-center border border-[#C9A227] text-[#C9A227] font-medium tracking-[0.12em] uppercase text-sm"
                >
                  {translate('common.signIn')}
                </Link>
                <Link
                  to="/gold-showroom-public"
                  onClick={() => setMobileOpen(false)}
                  className="jb-btn-gold mt-3 w-full"
                >
                  Shop Gold
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
