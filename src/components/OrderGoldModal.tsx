import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Phone, User, Scale, Loader2, CheckCircle } from 'lucide-react';
import { saveGoldOrder } from '../services/investmentService';

interface OrderGoldModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CARAT_OPTIONS = ['24K', '22K', '21K', '20K', '18K', '16K', '14K', '12K', '10K', '9K'] as const;
type CaratOption = (typeof CARAT_OPTIONS)[number];

export default function OrderGoldModal({ isOpen, onClose }: OrderGoldModalProps) {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [carat, setCarat] = useState<CaratOption>('22K');
  const [grams, setGrams] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const reset = () => {
    setName('');
    setMobile('');
    setCarat('22K');
    setGrams('');
    setError('');
    setLoading(false);
    setDone(false);
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Please enter your name');
      return;
    }
    if (!/^[6-9]\d{9}$/.test(mobile)) {
      setError('Enter a valid 10-digit mobile number');
      return;
    }
    const weight = Number(grams);
    if (!weight || weight <= 0) {
      setError('Enter gold weight in grams');
      return;
    }

    setLoading(true);
    try {
      await saveGoldOrder({
        id: `pgold_${Date.now()}`,
        userId: `guest_${mobile}`,
        userName: name.trim(),
        userMobile: mobile,
        designId: carat.toLowerCase(),
        designName: `${carat} Gold (Direct Order)`,
        weightGrams: weight,
        amount: 0,
        status: 'pending',
        createdAt: new Date().toISOString().split('T')[0],
        investmentIds: [],
      });
      setDone(true);
    } catch (err: any) {
      setError(err?.message || 'Could not place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/50"
          onClick={handleClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="w-full max-w-md bg-[#FFFFFF] border border-[#E8D5A3] overflow-hidden"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-5 border-b border-[#E8D5A3]">
              <div>
                <p className="jb-kicker mb-1">Direct order</p>
                <h3 className="font-[var(--font-heading)] text-2xl">Order Gold</h3>
              </div>
              <button type="button" onClick={handleClose} className="p-2" aria-label="Close">
                <X className="w-5 h-5" />
              </button>
            </div>

            {done ? (
              <div className="p-8 text-center space-y-4">
                <CheckCircle className="w-12 h-12 text-[#C9A227] mx-auto" />
                <h4 className="font-[var(--font-heading)] text-2xl">Order Received</h4>
                <p className="text-sm text-[#6B645C]">
                  Our team will call you shortly with the live rate for {carat} · {grams}g.
                </p>
                <button type="button" onClick={handleClose} className="jb-btn w-full">Done</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-5 space-y-4">
                {error && (
                  <div className="p-3 bg-red-50 border border-red-200 text-sm text-red-700">{error}</div>
                )}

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

                <div>
                  <label className="block text-sm text-[#6B645C] mb-1.5">Carat *</label>
                  <select
                    value={carat}
                    onChange={e => setCarat(e.target.value as CaratOption)}
                    className="w-full px-4 py-3 bg-white border border-[#E8D5A3]"
                  >
                    {CARAT_OPTIONS.map(option => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-[#6B645C] mb-1.5">Weight (grams) *</label>
                  <div className="relative">
                    <Scale className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8A837A]" />
                    <input
                      type="number"
                      min={0.1}
                      step={0.1}
                      value={grams}
                      onChange={e => setGrams(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-white border border-[#E8D5A3]"
                      placeholder="e.g. 10"
                      required
                    />
                  </div>
                </div>

                <p className="text-xs text-[#6B645C]">
                  Live manufacturer rate will be confirmed on call.
                </p>

                <button type="submit" disabled={loading} className="jb-btn w-full disabled:opacity-60">
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    'Place Gold Order'
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
