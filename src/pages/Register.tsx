import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Crown, User, Phone, Tag, AlertCircle, CheckCircle, Loader2, CreditCard, ArrowRight, ArrowLeft } from 'lucide-react';
import { sendOTP, verifyOTP, clearDemoOTP, isAdminMobile } from '../services/otpService';
import { addInvestment } from '../services/investmentService';
import { getMembershipByMobileAsync } from '../services/userStore';
import { BUSINESS_RULES } from '../data/businessRules';
import { clearPendingPayment, savePendingPayment } from '../services/paymentPending';
import PaymentModal from '../components/PaymentModal';
import BrandLogo from '../components/BrandLogo';
import {
  otpInputProps,
  readOtpFromClipboard,
  useSmsOtpAutofill,
} from '../hooks/useSmsOtpAutofill';

export default function Register() {
  const { referralCode } = useParams();
  const [step, setStep] = useState<'details' | 'otp' | 'payment' | 'success'>('details');
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    referralCode: referralCode || '',
    investmentAmount: String(BUSINESS_RULES.defaultJoinInvestment),
  });
  const [otp, setOtp] = useState('');
  const [otpFieldKey, setOtpFieldKey] = useState(0);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [sendingOTP, setSendingOTP] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const { register, login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  useSmsOtpAutofill(step === 'otp' && !loading, code => setOtp(code));

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!formData.name.trim()) {
      setError('Please enter your name');
      return;
    }
    if (!/^[6-9]\d{9}$/.test(formData.mobile)) {
      setError('Please enter a valid 10-digit mobile number');
      return;
    }
    if (isAdminMobile(formData.mobile)) {
      setError('This is the admin number — use Login with OTP.');
      return;
    }
    if (
      !formData.investmentAmount ||
      Number(formData.investmentAmount) < BUSINESS_RULES.minJoinInvestment
    ) {
      setError(`First installment must be at least ₹${BUSINESS_RULES.minJoinInvestment}`);
      return;
    }

    setSendingOTP(true);

    try {
      const existing = await getMembershipByMobileAsync(formData.mobile);
      if (existing) {
        const label =
          existing.role === 'leader' || existing.isLeader
            ? 'Leader'
            : existing.role === 'admin'
              ? 'Admin'
              : existing.role === 'individual'
                ? 'Buyer'
                : 'Member';
        setError(`This number is already registered as ${label}. Please use Login with OTP.`);
        setSendingOTP(false);
        return;
      }

      await sendOTP(formData.mobile);
      showToast('success', `OTP sent to +91 ${formData.mobile}`, 'OTP Sent');
      setOtp('');
      setOtpFieldKey(k => k + 1);
      setStep('otp');
    } catch {
      setError('Something went wrong');
    } finally {
      setSendingOTP(false);
    }
  };

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      let verified = false;
      try {
        await verifyOTP(formData.mobile, otp);
        verified = true;
      } catch {
        verified = false;
      }

      if (!verified) {
        setError('Invalid OTP. Please try again.');
        setLoading(false);
        return;
      }

      clearDemoOTP(formData.mobile);
      showToast('success', 'OTP verified successfully!', 'Verified');
      setStep('payment');
    } catch {
      setError('Verification failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handlePaymentSuccess = async (response?: any) => {
    // Payment required — without pay, user is NOT a member
    clearPendingPayment();
    setLoading(true);
    setError('');
    try {
      const result = await register({
        name: formData.name,
        mobile: formData.mobile,
        referralCode: formData.referralCode,
        role: 'member',
      });

      if (result.success && result.user) {
        await addInvestment(
          result.user.id,
          Number(formData.investmentAmount),
          response?.razorpay_payment_id,
          formData.mobile
        );
        await login(formData.mobile);
        setStep('success');
        window.location.assign('/dashboard');
        return;
      }

      // Paid but number already exists → login and open dashboard
      if (/already registered/i.test(result.message || '')) {
        const logged = await login(formData.mobile);
        if (logged.success) {
          window.location.assign('/dashboard');
          return;
        }
      }
      setError(result.message || 'Registration failed');
    } catch (e: any) {
      setError(e?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = async () => {
    setOtp('');
    setOtpFieldKey(k => k + 1);
    setError('');
    try {
      await sendOTP(formData.mobile);
      showToast('success', 'OTP resent successfully', 'OTP Resent');
    } catch {
      setError('Something went wrong');
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF8EE] grid lg:grid-cols-2">
      <div className="relative hidden lg:block min-h-screen">
        <img src="/jewellery/collection.jpg" alt="Gold jewellery collection" className="jb-jewel absolute inset-0 h-full w-full object-cover" />
        <span className="jb-sparkle" aria-hidden />
        <div className="absolute inset-0 bg-gradient-to-t from-[#16110A]/88 via-[#16110A]/28 to-[#FFF4C8]/10" />
        <div className="absolute bottom-12 left-12 right-12 text-[#FFF8EE]">
          <p className="jb-kicker mb-3 text-[#F0C75E]">Join the club</p>
          <p className="font-[var(--font-heading)] text-5xl leading-tight">Begin with certified gold.</p>
        </div>
      </div>
      <div className="flex items-center justify-center p-4 pt-36 sm:pt-40 pb-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center justify-center gap-3 mb-6 relative z-0">
            <BrandLogo size={58} className="drop-shadow-[0_0_14px_rgba(240,199,94,0.5)]" />
          </Link>
          <h1 className="text-3xl font-[var(--font-heading)] text-[#1C1917]">Join Jewellbox Club</h1>
          <p className="text-[#6B645C] mt-1">Register with OTP. No password needed.</p>
          
          {/* Progress Indicator */}
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
              step === 'details' ? 'bg-[#1C1917] text-white' : 'bg-[#C9A227] text-white'
            }`}>
              {step === 'details' ? '1' : <CheckCircle className="w-5 h-5" />}
            </div>
            <div className="w-8 h-1 bg-[#E8D5A3]">
              <div className={`h-full rounded transition-all ${
                step === 'otp' || step === 'payment' || step === 'success' ? 'bg-[#C9A227] w-full' : 'w-0'
              }`} />
            </div>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
              step === 'otp' ? 'bg-[#1C1917] text-white' : step === 'payment' || step === 'success' ? 'bg-[#C9A227] text-white' : 'bg-[#E8D5A3] text-[#6B645C]'
            }`}>
              {step === 'otp' ? '2' : step === 'payment' || step === 'success' ? <CheckCircle className="w-5 h-5" /> : '2'}
            </div>
            <div className="w-8 h-1 bg-[#E8D5A3]">
              <div className={`h-full rounded transition-all ${
                step === 'payment' || step === 'success' ? 'bg-[#C9A227] w-full' : 'w-0'
              }`} />
            </div>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
              step === 'payment' ? 'bg-[#1C1917] text-white' : step === 'success' ? 'bg-[#C9A227] text-white' : 'bg-[#E8D5A3] text-[#6B645C]'
            }`}>
              {step === 'payment' ? '3' : step === 'success' ? <CheckCircle className="w-5 h-5" /> : '3'}
            </div>
          </div>
        </div>

        <div className="bg-[#FFFFFF] border border-[#E8D5A3] p-8">
          {error && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-4 p-3 bg-red-50 border border-red-200 flex items-start gap-2">
              <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-600">{error}</p>
            </motion.div>
          )}

          <AnimatePresence mode="wait">
            {step === 'details' && (
              <motion.form
                key="details"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                onSubmit={handleSendOTP}
                className="space-y-4"
              >
                <div>
                  <label className="block text-sm font-medium text-[#1C1917] mb-1.5">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8A837A]" />
                    <input
                      type="text"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Enter your full name"
                      className="w-full pl-10 pr-4 py-3 border border-[#E8D5A3] bg-white text-[#1C1917] focus:border-[#C9A227]"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#1C1917] mb-1.5">Mobile Number</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8A837A]" />
                    <span className="absolute left-10 top-1/2 -translate-y-1/2 text-sm text-[#6B645C]">+91</span>
                    <input
                      type="tel"
                      value={formData.mobile}
                      onChange={e => setFormData({ ...formData, mobile: e.target.value.replace(/\D/g, '').slice(0, 10) })}
                      placeholder="9876543210"
                      className="w-full pl-20 pr-4 py-3 border border-[#E8D5A3] bg-white text-[#1C1917] focus:border-[#C9A227]"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#1C1917] mb-1.5">Referral Code (Optional)</label>
                  <div className="relative">
                    <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8A837A]" />
                    <input
                      type="text"
                      value={formData.referralCode}
                      onChange={e => setFormData({ ...formData, referralCode: e.target.value.toUpperCase() })}
                      placeholder="Enter referral code"
                      className="w-full pl-10 pr-4 py-3 border border-[#E8D5A3] bg-white text-[#1C1917] focus:border-[#C9A227] uppercase"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#1C1917] mb-1.5">First Investment Amount (₹) *</label>
                  <div className="relative">
                    <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8A837A]" />
                    <input
                      type="number"
                      value={formData.investmentAmount}
                      onChange={e => setFormData({ ...formData, investmentAmount: e.target.value })}
                      placeholder={`Minimum ₹${BUSINESS_RULES.minJoinInvestment}`}
                      min={BUSINESS_RULES.minJoinInvestment}
                      className="w-full pl-10 pr-4 py-3 border border-[#E8D5A3] bg-white text-[#1C1917] focus:border-[#C9A227]"
                      required
                    />
                  </div>
                  <p className="text-xs text-[#6B645C] mt-1">
                    Minimum ₹{BUSINESS_RULES.minJoinInvestment}, maximum ₹{BUSINESS_RULES.maxJoinInvestment} for Autopay. Locked for 12 months for gold purchase.
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={sendingOTP}
                  className="w-full py-3 bg-[#1C1917] text-white font-semibold hover:bg-[#C9A227] transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {sendingOTP ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Sending OTP...
                    </>
                  ) : (
                    <>
                      Continue
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </motion.form>
            )}

            {step === 'otp' && (
              <motion.form
                key="otp"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                onSubmit={handleVerifyOTP}
                className="space-y-4"
                autoComplete="one-time-code"
              >
                <div className="p-4 bg-[#FFF8EE] border border-[#E8D5A3]">
                  <p className="text-sm text-[#1C1917] flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    OTP sent to +91 {formData.mobile}
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#1C1917] mb-1.5">Enter OTP</label>
                  <input
                    key={otpFieldKey}
                    {...otpInputProps}
                    value={otp}
                    onChange={e => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    placeholder="Enter 6-digit OTP"
                    className="w-full px-4 py-3 border border-[#E8D5A3] bg-white text-[#1C1917] focus:border-[#C9A227] text-center text-2xl font-mono tracking-widest"
                    required
                    autoFocus
                    disabled={loading}
                  />
                  <p className="text-xs text-[#6B645C] mt-2">
                    Tip: copy the OTP from SMS, then tap Paste OTP.
                  </p>
                  <button
                    type="button"
                    onClick={async () => {
                      const code = await readOtpFromClipboard();
                      if (code) setOtp(code);
                      else showToast('info', 'Copy the OTP from SMS first', 'Paste OTP');
                    }}
                    className="mt-2 w-full py-2.5 border border-[#E8D5A3] text-[#1C1917] text-sm font-semibold hover:border-[#1C1917]"
                  >
                    Paste OTP from SMS
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={loading || otp.length !== 6}
                  className="w-full py-3 bg-[#1C1917] text-white font-semibold hover:bg-[#C9A227] transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    <>
                      Verify OTP
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>

                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => {
                      setStep('details');
                      setOtp('');
                      setError('');
                    }}
                    className="text-sm text-[#6B645C] hover:text-[#1C1917] flex items-center gap-1"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={handleResendOTP}
                    disabled={loading}
                    className="text-sm text-[#C9A227] hover:text-[#A07812] font-medium"
                  >
                    Resend OTP
                  </button>
                </div>
              </motion.form>
            )}

            {step === 'payment' && (
              <motion.div
                key="payment"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-4"
              >
                <div className="p-4 bg-[#FFF8EE] border border-[#E8D5A3]">
                  <p className="text-sm text-[#1C1917] font-semibold mb-2">Complete Your Registration</p>
                  <p className="text-xs text-[#6B645C]">
                    Pay your first investment of <strong>₹{Number(formData.investmentAmount).toLocaleString()}</strong> to complete registration.
                    This amount will be locked for 12 months and can be used to purchase gold.
                  </p>
                </div>

                <div className="p-4 bg-[#FFF8EE] border border-[#E8D5A3] space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-[#6B645C]">Name:</span>
                    <span className="font-medium">{formData.name}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[#6B645C]">Mobile:</span>
                    <span className="font-medium">+91 {formData.mobile}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[#6B645C]">Investment Amount:</span>
                    <span className="font-bold text-[#C9A227]">₹{Number(formData.investmentAmount).toLocaleString()}</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    savePendingPayment({
                      kind: 'register',
                      name: formData.name,
                      mobile: formData.mobile,
                      referralCode: formData.referralCode,
                      amount: Number(formData.investmentAmount) || 0,
                    });
                    setShowPayment(true);
                  }}
                  className="w-full py-3 bg-[#1C1917] text-white font-semibold hover:bg-[#C9A227] transition-all flex items-center justify-center gap-2"
                >
                  <CreditCard className="w-5 h-5" />
                  Pay ₹{Number(formData.investmentAmount).toLocaleString()}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setStep('otp');
                    setError('');
                  }}
                  className="w-full text-sm text-[#6B645C] hover:text-[#1C1917] flex items-center justify-center gap-1"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </button>
              </motion.div>
            )}

            {step === 'success' && (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', delay: 0.2 }}
                  className="w-20 h-20 bg-[#1C1917] rounded-full flex items-center justify-center mx-auto mb-4"
                >
                  <CheckCircle className="w-10 h-10 text-white" />
                </motion.div>
                <h3 className="text-2xl font-[var(--font-heading)] text-[#1C1917] mb-2">Registration successful</h3>
                <p className="text-sm text-[#6B645C] mb-4">
                  Welcome to Jewellbox Club. Your investment is locked for 12 months.
                </p>
                <p className="text-xs text-[#6B645C]">
                  Opening your dashboard...
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-6 text-center">
            <p className="text-sm text-[#6B645C]">
              Already a member?{' '}
              <Link to="/login" className="text-[#C9A227] font-medium hover:text-[#A07812]">Sign In</Link>
            </p>
          </div>
        </div>
      </motion.div>

      {/* Payment Modal */}
      <PaymentModal
        isOpen={showPayment}
        onClose={() => setShowPayment(false)}
        amount={Number(formData.investmentAmount)}
        description="First Investment - Jewellbox Club Membership"
        guest={{ name: formData.name, mobile: formData.mobile }}
        onSuccess={(response) => {
          setShowPayment(false);
          handlePaymentSuccess(response);
        }}
        onFailure={() => {
          setError('Payment failed. You are not a member until payment succeeds.');
        }}
      />
      </div>
    </div>
  );
}
