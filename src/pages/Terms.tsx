import PageHero from '../components/PageHero';
import { goldImages } from '../data/goldImages';

export default function Terms() {
  const sections = [
    { title: '1. Acceptance of Terms', content: 'By registering with Jewellbox Club ("the Platform"), you agree to be bound by these Terms & Conditions. If you do not agree, please do not use our services.' },
    { title: '2. Eligibility', content: 'You must be 18 years or older and a resident of India to register. You must provide accurate and complete information during registration.' },
    { title: '3. Membership', content: 'Membership is free. Members can contribute monthly (minimum ₹1,000, maximum ₹10,000 for Autopay) and earn commissions through the referral system. All contributions are locked for 12 months from the date of contribution.' },
    { title: '4. Commission Structure', content: 'Level 1 Commission: 10% of direct referral\'s contribution. Level 2 Commission: 5% of referral-of-referral\'s contribution. Leader Commission: 5% of team members\' L1+L2 commission income (Leaders only, team ≥ 100). Gold Order Commission: 3% of referred gold order value. Percentages may change with notice.' },
    { title: '5. Wallet & Withdrawals', content: 'Commission Wallet: Withdrawable anytime upon admin approval (processed within 24-48 hours). Contribution / investment: Locked for 12 months. After unlock, amount can be used to order gold from the showroom (cash withdrawal of investment is not available).' },
    { title: '6. Leader Program', content: 'Leader status is granted only when a person registers via the Leader join form (or is promoted by Admin). Members who joined via the Member form do not become Leaders by team size. Leader income (5%) requires 100+ team members and is credited on the 3rd of every month.' },
    { title: '7. Gold Showroom', content: 'Gold designs are displayed with weight in grams (no price shown). All gold is BIS hallmarked. Orders are processed through manufacturer direct channel.' },
    { title: '8. Prohibited Activities', content: 'Fake accounts, manipulation of referral system, misrepresentation, and any illegal activity will result in immediate termination.' },
    { title: '9. Limitation of Liability', content: 'Jewellbox Club is not responsible for losses due to market fluctuations in gold prices. We facilitate connections and transactions but do not guarantee returns.' },
    { title: '10. Changes to Terms', content: 'We reserve the right to modify these terms at any time. Continued use of the platform constitutes acceptance of modified terms.' },
    { title: '11. Contact', content: 'For questions about these terms, contact us at support@jewellbox.club or +91 98765 43210.' },
  ];

  return (
    <div className="min-h-screen bg-[#FFF8EE] text-[#1C1917]">
      <PageHero kicker="Legal" title="Terms &" highlight="Conditions" subtitle="Last updated: January 2024" image={goldImages.chain1} imageAlt="Gold chain" />
      <section className="py-16 pb-24 max-w-3xl mx-auto px-4 sm:px-6">
        <div className="space-y-10">
          {sections.map(section => (
            <div key={section.title} className="border-t border-[#E8D5A3] pt-8">
              <h2 className="font-[var(--font-heading)] text-3xl mb-3">{section.title}</h2>
              <p className="text-sm text-[#6B645C] leading-relaxed">{section.content}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
