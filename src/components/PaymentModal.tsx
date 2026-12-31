import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CreditCard, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { initiatePayment, formatAmount } from '../services/razorpayService';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  amount: number;
  description: string;
  guest?: { name: string; mobile: string };
  allowDemoPay?: boolean;
  /** Monthly Autopay for 24 months at this amount (default true) */
  autopay?: boolean;
  /** Called only for demo pay or rare non-redirect handler */
  onSuccess?: (response: any) => void;
  onFailure?: (error: any) => void;
}

export default function PaymentModal({
  isOpen,
  onClose,
  amount,
  description,
  guest,
  allowDemoPay = false,
  autopay = true,
  onSuccess,
  onFailure,
}: PaymentModalProps) {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'success' | 'failure'>('idle');

  const payer = user ? { name: user.name, mobile: user.mobile } : guest;

  const completeSuccess = (response: any) => {
    setPaymentStatus('success');
    setIsProcessing(false);
    showToast('success', `Payment of ${formatAmount(amount)} successful!`, 'Success');
    onSuccess?.(response);
    setTimeout(() => {
      onClose();
      setPaymentStatus('idle');
    }, 1000);
  };

  const handleDemoPay = () => {
    if (!payer) {
      showToast('error', 'Missing payer details', 'Error');
      return;
    }
    setIsProcessing(true);
    setTimeout(() => {
      completeSuccess({
        razorpay_payment_id: `demo_${Date.now()}`,
        demo: true,
      });
    }, 600);
  };

  const handlePayment = async () => {
    if (!payer) {
      showToast('error', 'Please login or complete signup details first', 'Error');
      return;
    }

    setIsProcessing(true);
    setPaymentStatus('idle');

    try {
      await initiatePayment({
        amount,
        description,
        autopay,
        userId: user?.id,
        prefill: {
          name: payer.name,
          contact: payer.mobile,
        },
        onSuccess: response => {
          completeSuccess(response);
        },
        onFailure: (error: any) => {
          setIsProcessing(false);
          if (error?.code === 'dismissed') {
            showToast('info', 'Payment cancelled', 'Cancelled');
            return;
          }
          setPaymentStatus('failure');
          showToast(
            'error',
            error?.message || error?.description || 'Payment failed',
            'Error'
          );
          onFailure?.(error);
        },
      });
      setIsProcessing(false);
    } catch (error: any) {
      setPaymentStatus('failure');
      setIsProcessing(false);
      showToast(
        'error',
        error?.message || 'Failed to start payment. Check Razorpay keys on Vercel.',
        'Error'
      );
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-[#FFFFFF] max-w-md w-full p-6 border border-[#E8D5A3] shadow-2xl"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-[var(--font-heading)] text-[#1C1917]">Payment</h3>
              <button
                onClick={onClose}
                className="p-2 hover:bg-[#FFF8EE] transition-colors"
                disabled={isProcessing}
              >
                <X className="w-5 h-5 text-[#1C1917]" />
              </button>
            </div>

            {paymentStatus === 'success' && (
              <div className="text-center py-8">
                <CheckCircle className="w-16 h-16 text-[#C9A227] mx-auto mb-3" />
                <h4 className="text-xl font-[var(--font-heading)] text-[#1C1917]">Payment successful</h4>
              </div>
            )}

            {paymentStatus === 'failure' && (
              <div className="text-center py-6">
                <AlertCircle className="w-16 h-16 text-red-600 mx-auto mb-3" />
                <h4 className="text-xl font-[var(--font-heading)] text-[#1C1917] mb-2">Payment failed</h4>
                <button
                  onClick={() => setPaymentStatus('idle')}
                  className="px-6 py-2 border border-[#E8D5A3] text-[#1C1917] text-sm"
                >
                  Try Again
                </button>
              </div>
            )}

            {paymentStatus === 'idle' && (
              <>
                <div className="bg-[#FFF8EE] p-4 mb-6 border border-[#E8D5A3]">
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-[#6B645C]">
                      {autopay ? 'Monthly Autopay' : 'Amount'}
                    </span>
                    <span className="text-2xl font-[var(--font-heading)] text-[#1C1917]">
                      {formatAmount(amount)}
                    </span>
                  </div>
                  <p className="text-xs text-[#6B645C]">{description}</p>
                  {autopay && (
                    <p className="text-xs text-[#6B645C] mt-2">
                      Same amount every month for 24 months via UPI Autopay. Approve once — then
                      auto-debit on the same date.
                    </p>
                  )}
                </div>

                <p className="text-xs text-[#6B645C] mb-4 text-center">
                  {autopay
                    ? 'Razorpay opens UPI Autopay mandate. Window closes when first payment is confirmed.'
                    : 'Pay on Razorpay / UPI. Window closes automatically when payment is confirmed.'}
                </p>

                <button
                  type="button"
                  onClick={() => void handlePayment()}
                  disabled={isProcessing || amount < 1}
                  className="w-full py-4 bg-[#1C1917] text-white font-semibold disabled:opacity-50 flex items-center justify-center gap-2 hover:bg-[#C9A227]"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Opening Razorpay…
                    </>
                  ) : (
                    <>
                      <CreditCard className="w-5 h-5" />
                      {autopay
                        ? `Start Autopay ${formatAmount(amount)}/mo`
                        : `Pay ${formatAmount(amount)}`}
                    </>
                  )}
                </button>

                {allowDemoPay && (
                  <button
                    type="button"
                    onClick={handleDemoPay}
                    disabled={isProcessing}
                    className="w-full mt-3 py-3 text-sm text-[#1C1917] border border-[#E8D5A3]"
                  >
                    Simulate payment (demo)
                  </button>
                )}
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
