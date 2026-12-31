import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Youtube, MessageCircle } from 'lucide-react';
import { goldImages } from '../data/goldImages';
import BrandLogo from './BrandLogo';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#16110A] text-[#FFF8EE]">
      <div className="grid lg:grid-cols-2 min-h-[42vh]">
        <div className="relative min-h-[280px]">
          <img src={goldImages.necklace1} alt="" className="jb-jewel absolute inset-0 h-full w-full object-cover" />
          <span className="jb-sparkle" aria-hidden />
        </div>
        <div className="flex flex-col justify-center px-6 sm:px-12 lg:px-16 py-16 bg-[radial-gradient(circle_at_20%_20%,rgba(240,199,94,0.18),transparent_40%),#16110A]">
          <p className="jb-kicker mb-4 text-[#F0C75E]">Visit the showroom</p>
          <div className="jb-gold-rule mb-6" />
          <h2 className="font-[var(--font-heading)] text-4xl lg:text-6xl leading-[1.14] mb-8 overflow-visible">Gold, chosen with care.</h2>
          <Link to="/gold-showroom-public" className="jb-btn-gold self-start">
            Shop the collection
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <Link to="/" onClick={() => window.scrollTo(0, 0)} className="inline-flex items-center gap-3 mb-4">
              <BrandLogo size={52} />
              <span>
                <p className="font-display text-3xl">Jewellbox Club</p>
                <p className="text-[10px] tracking-[0.28em] uppercase text-[#F0C75E] mt-1">Fine Gold Jewellery</p>
              </span>
            </Link>
            <p className="text-sm text-white/60 leading-relaxed">
              BIS hallmarked 22K and 24K gold, sourced directly from manufacturers. Transparent weights, refined craftsmanship, and a members club for gold savings.
            </p>
            <div className="flex items-center gap-3 mt-6">
              {[Facebook, Instagram, Twitter, Youtube, MessageCircle].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 border border-white/15 flex items-center justify-center hover:border-[#F0C75E] transition-colors"
                >
                  <Icon className="w-4 h-4 text-white/70" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#F0C75E] mb-4">Explore</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Home', path: '/' },
                { label: 'How it Works', path: '/how-it-works' },
                { label: 'Income Plan', path: '/income-plan' },
                { label: 'Leader Program', path: '/leader-program' },
                { label: 'Gold Showroom', path: '/gold-showroom-public' },
                { label: 'Why Buy Gold', path: '/why-buy-gold' },
              ].map(link => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    onClick={() => window.scrollTo(0, 0)}
                    className="text-sm text-white/60 hover:text-[#F0C75E] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#F0C75E] mb-4">Policies</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'About Us', path: '/about' },
                { label: 'FAQ', path: '/faq' },
                { label: 'Terms & Conditions', path: '/terms' },
                { label: 'Privacy Policy', path: '/privacy' },
                { label: 'Refund Policy', path: '/refund-policy' },
                { label: 'Contact Us', path: '/contact' },
              ].map(link => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    onClick={() => window.scrollTo(0, 0)}
                    className="text-sm text-white/60 hover:text-[#F0C75E] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#F0C75E] mb-4">Visit</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#F0C75E] mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm text-white/80">+91 98765 43210</p>
                  <p className="text-xs text-white/40">Mon–Sat, 10AM–7PM</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#F0C75E] mt-0.5 shrink-0" />
                <p className="text-sm text-white/80">support@jewellbox.club</p>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#F0C75E] mt-0.5 shrink-0" />
                <p className="text-sm text-white/80">Jaipur, Rajasthan, India</p>
              </li>
            </ul>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 px-4 py-2 border border-white/20 text-sm text-white/80 hover:border-[#F0C75E] hover:text-[#F0C75E] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/40">© {currentYear} Jewellbox Club. All rights reserved.</p>
          <div className="flex items-center gap-4 text-xs text-white/40">
            <span>BIS Hallmarked</span>
            <span>Secure Checkout</span>
            <span>Direct from Manufacturer</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
