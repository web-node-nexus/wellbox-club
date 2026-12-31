import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingCart, Scale, Gem, Phone, User, Loader2, CheckCircle } from 'lucide-react';
import { saveGoldOrder } from '../services/investmentService';
import { useAuth } from '../context/AuthContext';

export type ShowroomProduct = {
  id?: string;
  name: string;
  category: string;
  weight: number | string;
  purity: string;
  making?: string;
  image?: string;
  desc?: string;
};

interface ProductInquiryModalProps {
  product: ShowroomProduct | null;
  mode: 'detail' | 'buy' | null;
  onClose: () => void;
  onSwitchToBuy?: () => void;
}

function parseWeight(weight: number | string): number {
  if (typeof weight === 'number') return weight;
  const n = parseFloat(String(weight).replace(/[^\d.]/g, ''));
  return Number.isFinite(n) ? n : 0;
}

export default function ProductInquiryModal({
  product,
  mode,
  onClose,
  onSwitchToBuy,
}: ProductInquiryModalProps) {
  const { user } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [mobile, setMobile] = useState(user?.mobile || '');
  const [confirmStep, setConfirmStep] = useState(false);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  const resetBuy = () => {
    setConfirmStep(false);
    setLoading(false);
    setDone(false);
    setError('');
    setName(user?.name || '');
    setMobile(user?.mobile || '');
  };

  const handleClose = () => {
    resetBuy();
    onClose();
  };

  const startBuyConfirm = () => {
    setConfirmStep(true);
    setError('');
    setDone(false);
  };

  const submitBuy = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!product) return;
    setError('');

    if (!name.trim()) {
      setError('Please enter your name');
      return;
    }
    if (!/^[6-9]\d{9}$/.test(mobile)) {
      setError('Enter a valid 10-digit mobile number');
      return;
    }

    setLoading(true);
    try {
      const grams = parseWeight(product.weight);
      await saveGoldOrder({
        id: `pgold_${Date.now()}`,
        userId: user?.id || `guest_${mobile}`,
        userName: name.trim(),
        userMobile: mobile,
        designId: product.id || product.name.toLowerCase().replace(/\s+/g, '_'),
        designName: `${product.name} · ${product.purity} (Buy Now)`,
        weightGrams: grams || 0,
        amount: 0,
        status: 'pending',
        createdAt: new Date().toISOString().split('T')[0],
        investmentIds: [],
      });
      setDone(true);
    } catch (err: any) {
      setError(err?.message || 'Could not send request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const open = !!product && !!mode;
  const gramsLabel =
    typeof product?.weight === 'number' ? `${product.weight}g` : String(product?.weight || '');

  return (
    <AnimatePresence>
      {open && product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/50"
          onClick={handleClose}
        >
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            className="w-full max-w-lg max-h-[92vh] overflow-y-auto bg-[#FFFFFF] border border-[#E8D5A3]"
            onClick={e => e.stopPropagation()}
          >
            <div className="relative h-56 bg-[#EFE8DC]">
              <img
                src={product.image || '/jewellery/collection.jpg'}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={handleClose}
                className="absolute top-3 right-3 p-2 bg-[#FFFFFF] text-[#1C1917]"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-3 left-3 flex gap-2">
                <span className="px-3 py-1 bg-[#FFFFFF] text-[10px] tracking-[0.16em] uppercase">{product.purity}</span>
                <span className="px-3 py-1 bg-[#FFFFFF] text-[10px] tracking-[0.16em] uppercase">{product.category}</span>
              </div>
            </div>

            <div className="p-6 space-y-4">
              {done ? (
                <div className="text-center space-y-3 py-4">
                  <CheckCircle className="w-12 h-12 text-[#C9A227] mx-auto" />
                  <h3 className="font-[var(--font-heading)] text-2xl">Request Sent</h3>
                  <p className="text-sm text-[#6B645C]">
                    {product.name} · {gramsLabel} — our team will call you shortly with the live rate.
                  </p>
                  <button type="button" onClick={handleClose} className="jb-btn w-full">Done</button>
                </div>
              ) : mode === 'detail' && !confirmStep ? (
                <>
                  <div>
                    <p className="jb-kicker mb-2">Product details</p>
                    <h3 className="font-[var(--font-heading)] text-3xl">{product.name}</h3>
                    {product.desc && (
                      <p className="mt-2 text-sm text-[#6B645C] leading-relaxed">{product.desc}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="border border-[#E8D5A3] p-3">
                      <p className="text-[10px] uppercase tracking-[0.16em] text-[#6B645C]">Weight</p>
                      <p className="flex items-center gap-1.5 font-medium mt-1">
                        <Scale className="w-4 h-4" /> {gramsLabel}
                      </p>
                    </div>
                    <div className="border border-[#E8D5A3] p-3">
                      <p className="text-[10px] uppercase tracking-[0.16em] text-[#6B645C]">Purity</p>
                      <p className="flex items-center gap-1.5 font-medium mt-1">
                        <Gem className="w-4 h-4" /> {product.purity}
                      </p>
                    </div>
                    {product.making && (
                      <div className="border border-[#E8D5A3] p-3 col-span-2">
                        <p className="text-[10px] uppercase tracking-[0.16em] text-[#6B645C]">Making charges</p>
                        <p className="font-medium mt-1">{product.making}</p>
                      </div>
                    )}
                  </div>

                  <p className="text-xs text-[#6B645C]">
                    Price is confirmed on call at the manufacturer live rate.
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      onSwitchToBuy?.();
                      startBuyConfirm();
                    }}
                    className="jb-btn w-full"
                  >
                    <ShoppingCart className="w-4 h-4" /> Buy Now
                  </button>
                </>
              ) : (
                <>
                  <div>
                    <p className="jb-kicker mb-2">Confirm request</p>
                    <h3 className="font-[var(--font-heading)] text-2xl">{product.name}</h3>
                    <p className="text-sm text-[#6B645C] mt-1">
                      {gramsLabel} · {product.purity} — details will be shared with our team.
                    </p>
                  </div>

                  {error && (
                    <div className="p-3 bg-red-50 border border-red-200 text-sm text-red-700">{error}</div>
                  )}

                  <form onSubmit={submitBuy} className="space-y-3">
                    <div>
                      <label className="block text-sm text-[#6B645C] mb-1.5">Full Name *</label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8A837A]" />
                        <input
                          value={name}
                          onChange={e => setName(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 bg-white border border-[#E8D5A3]"
                          placeholder="Your name"
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm text-[#6B645C] mb-1.5">Mobile Number *</label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8A837A]" />
                        <span className="absolute left-10 top-1/2 -translate-y-1/2 text-sm text-[#8A837A]">+91</span>
                        <input
                          type="tel"
                          value={mobile}
                          onChange={e => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                          className="w-full pl-20 pr-4 py-3 bg-white border border-[#E8D5A3]"
                          placeholder="10-digit mobile"
                          required
                        />
                      </div>
                    </div>

                    <p className="text-xs text-[#6B645C]">
                      On confirm, this request is sent to our team. We will call you with the live rate.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-2 pt-1">
                      <button type="button" onClick={handleClose} className="jb-btn-outline flex-1">Cancel</button>
                      <button type="submit" disabled={loading} className="jb-btn flex-1 disabled:opacity-60">
                        {loading ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" /> Sending...
                          </>
                        ) : (
                          <>
                            <CheckCircle className="w-4 h-4" /> Confirm request
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
