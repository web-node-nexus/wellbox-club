import { Phone, Mail, MapPin, MessageCircle, Send } from 'lucide-react';
import { useState } from 'react';
import PageHero from '../components/PageHero';
import { goldImages } from '../data/goldImages';
import { useToast } from '../context/ToastContext';

export default function Contact() {
  const { showToast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    showToast('success', 'Message sent successfully!', 'Success');
    setTimeout(() => setSubmitted(false), 3000);
  };

  const details = [
    { icon: Phone, label: 'Phone', value: '+91 98765 43210', sub: 'Mon–Sat, 10AM–7PM' },
    { icon: Mail, label: 'Email', value: 'support@jewellbox.club', sub: 'We reply within 24 hours' },
    { icon: MapPin, label: 'Address', value: 'Jaipur, Rajasthan, India', sub: 'Head Office' },
  ];

  return (
    <div className="min-h-screen bg-[#FFF8EE] text-[#1C1917]">
      <PageHero
        kicker="Visit"
        title="Contact"
        highlight="Us"
        subtitle="Questions about gold, membership, or an order? Our Jaipur team is here to help."
        image={goldImages.ring1}
        imageAlt="Gold ring"
      />

      <section className="grid lg:grid-cols-2">
        <div className="px-6 sm:px-12 lg:px-16 py-16">
          <p className="jb-kicker mb-4">The atelier</p>
          <h2 className="font-[var(--font-heading)] text-4xl lg:text-5xl mb-8">Get in Touch</h2>
          <div className="space-y-6 mb-10">
            {details.map(item => (
              <div key={item.label} className="flex items-start gap-4 border-t border-[#E8D5A3] pt-5">
                <item.icon className="w-5 h-5 text-[#C9A227] mt-1" />
                <div>
                  <p className="text-xs tracking-[0.16em] uppercase text-[#6B645C]">{item.label}</p>
                  <p className="font-[var(--font-heading)] text-2xl">{item.value}</p>
                  <p className="text-sm text-[#6B645C]">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
          <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noopener noreferrer"
            className="jb-btn-outline"
          >
            <MessageCircle className="w-4 h-4" />
            Chat on WhatsApp
          </a>
        </div>

        <div className="bg-[#16110A] text-[#FFF8EE] px-6 sm:px-12 lg:px-16 py-16">
          <h2 className="font-[var(--font-heading)] text-4xl mb-8">Send a Message</h2>
          {submitted ? (
            <div className="text-center py-12">
              <Send className="w-8 h-8 text-[#F0C75E] mx-auto mb-4" />
              <h3 className="font-[var(--font-heading)] text-3xl">Message Sent</h3>
              <p className="text-sm text-white/55 mt-2">We'll get back to you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs tracking-[0.14em] uppercase text-white/50 mb-2">Name</label>
                <input type="text" required className="w-full px-4 py-3 bg-transparent border border-white/20 text-[#FFF8EE]" placeholder="Your name" />
              </div>
              <div>
                <label className="block text-xs tracking-[0.14em] uppercase text-white/50 mb-2">Phone</label>
                <input type="tel" required className="w-full px-4 py-3 bg-transparent border border-white/20 text-[#FFF8EE]" placeholder="+91 XXXXX XXXXX" />
              </div>
              <div>
                <label className="block text-xs tracking-[0.14em] uppercase text-white/50 mb-2">Message</label>
                <textarea rows={5} required className="w-full px-4 py-3 bg-transparent border border-white/20 text-[#FFF8EE] resize-none" placeholder="How can we help?" />
              </div>
              <button type="submit" className="jb-btn-gold w-full">Send Message</button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
