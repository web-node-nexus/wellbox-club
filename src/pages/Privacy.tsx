import PageHero from '../components/PageHero';
import { goldImages } from '../data/goldImages';

export default function Privacy() {
  const sections = [
    { title: '1. Information We Collect', content: 'We collect personal information you provide during registration: name, mobile number, email, city, and referral code. We also collect transaction data, wallet balances, and usage analytics.' },
    { title: '2. How We Use Your Information', content: 'Your information is used to: process transactions, calculate commissions, manage your wallet, communicate updates, improve our platform, and comply with legal requirements.' },
    { title: '3. Data Security', content: 'We implement industry-standard security measures including encryption, secure servers, and access controls. All financial transactions are recorded in an immutable ledger for transparency.' },
    { title: '4. Data Sharing', content: 'We do not sell your personal data. We may share information with: payment processors (for withdrawals), gold manufacturers (for orders), and regulatory authorities (when required by law).' },
    { title: '5. Cookies & Tracking', content: 'We use cookies and analytics tools to improve user experience. You can control cookie preferences through your browser settings.' },
    { title: '6. Your Rights', content: 'You have the right to: access your data, correct inaccurate information, request data deletion, and opt-out of marketing communications. Contact us to exercise these rights.' },
    { title: '7. Data Retention', content: 'We retain your data for as long as your account is active. After account closure, transaction records are kept for 7 years as required by law.' },
    { title: "8. Children's Privacy", content: 'Our platform is not intended for users under 18. We do not knowingly collect data from minors.' },
    { title: '9. Changes to Policy', content: 'We may update this policy periodically. Significant changes will be notified via email or platform notification.' },
    { title: '10. Contact', content: 'For privacy concerns, contact our Data Protection Officer at privacy@jewellbox.club.' },
  ];

  return (
    <div className="min-h-screen bg-[#FFF8EE] text-[#1C1917]">
      <PageHero kicker="Legal" title="Privacy" highlight="Policy" subtitle="Last updated: January 2024" image={goldImages.earring1} imageAlt="Gold jhumka earrings" />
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
