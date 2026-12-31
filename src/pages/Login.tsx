import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';
import BrandLogo from '../components/BrandLogo';
import { motion } from 'framer-motion';
import { Crown, Phone, Lock, AlertCircle, CheckCircle, Loader2 } from 'lucide-react';
import {
  sendOTP,
  verifyOTP,
  clearDemoOTP,
  isAdminMobile,
  ADMIN_OTP,
} from '../services/otpService';
import { fetchMemberByMobile } from '../services/memberDb';
import {
  otpInputProps,
  readOtpFromClipboard,
  useSmsOtpAutofill,
} from '../hooks/useSmsOtpAutofill';

export default function Login() {
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  /** Remount OTP input so browser/clipboard can't stick old value */
  const [otpFieldKey, setOtpFieldKey] = useState(0);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [sendingOTP, setSendingOTP] = useState(false);
  const { login } = useAuth();
  const { translate } = useLanguage();
  const { showToast } = useToast();
  const navigate = useNavigate();

  useSmsOtpAutofill(otpSent && !loading, code => setOtp(code));

  const ensureRegisteredMember = async (phone: string) => {
    if (isAdminMobile(phone)) return true;
    const member = await fetchMemberByMobile(phone);
    return Boolean(member);
  };

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!/^[6-9]\d{9}$/.test(mobile)) {
      setError('Please enter a valid 10-digit mobile number');
      return;
    }

    setSendingOTP(true);

    try {
      // Never send OTP for numbers that are not in the members DB
      try {
        const exists = await ensureRegisteredMember(mobile);
        if (!exists) {
          setError(
            'This number is not registered. Please Join Now (register + pay), then login.'
          );
          return;
        }
      } catch (lookupErr: any) {
        const msg = lookupErr?.message || '';
        if (/failed to fetch|networkerror|fetch/i.test(msg)) {
          setError(
            'Could not reach the server. Check your connection and try again.'
          );
        } else if (msg.includes('Could not find the table') || lookupErr?.code === 'PGRST205') {
          setError('Database tables missing. Contact support.');
        } else {
          setError(msg || 'Could not verify membership. Please try again.');
        }
        return;
      }

      await sendOTP(mobile);
      showToast('success', `OTP sent to +91 ${mobile}`, 'OTP Sent');
      setOtp('');
      setOtpFieldKey(k => k + 1);
      setOtpSent(true);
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

      if (isAdminMobile(mobile)) {
        verified = otp === ADMIN_OTP;
      } else {
        try {
          await verifyOTP(mobile, otp);
          verified = true;
        } catch {
          verified = false;
        }
      }

      if (!verified) {
        setError('Invalid OTP. Please try again.');
        setLoading(false);
        return;
      }

      clearDemoOTP(mobile);

      const result = await login(mobile);
      if (result.success) {
        showToast('success', 'Login successful!', 'Welcome');
        const saved = localStorage.getItem('jwellbox_current_user');
        const role = saved ? (JSON.parse(saved).role as string) : 'member';
        if (role === 'admin') navigate('/admin');
        else if (role === 'individual') navigate('/individual-dashboard');
        else navigate('/dashboard');
      } else {
        setError(
          result.message ||
            'OTP verified, but membership not found. Use Join Now to continue.'
        );
      }
    } catch (err: any) {
      setError(err?.message || 'Verification failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = async () => {
    setOtp('');
    setOtpFieldKey(k => k + 1);
    setError('');
    try {
      const exists = await ensureRegisteredMember(mobile);
      if (!exists) {
        setError(
          'This number is not registered. Please Join Now (register + pay), then login.'
        );
        setOtpSent(false);
        return;
      }
      await sendOTP(mobile);
      showToast('success', 'OTP resent successfully', 'OTP Resent');
    } catch {
      setError('Something went wrong');
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF8EE] grid lg:grid-cols-2">
      <div className="relative hidden lg:block min-h-screen">
        <img src="/jewellery/necklace.jpg" alt="Gold necklace" className="jb-jewel absolute inset-0 h-full w-full object-cover" />
        <span className="jb-sparkle" aria-hidden />
        <div className="absolute inset-0 bg-gradient-to-t from-[#16110A]/88 via-[#16110A]/28 to-[#FFF4C8]/10" />
        <div className="absolute bottom-12 left-12 right-12 text-[#FFF8EE]">
          <p className="jb-kicker mb-3 text-[#F0C75E]">Members</p>
          <p className="font-[var(--font-heading)] text-5xl leading-tight">Sign in to your gold account.</p>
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
          <h1 className="text-4xl font-[var(--font-heading)] text-[#1C1917]">{translate('login.welcomeBack')}</h1>
          <p className="text-[#6B645C] mt-1">Sign in with OTP. No password needed.</p>
        </div>

        <div className="bg-[#FFFFFF] border border-[#E8D5A3] p-8 lg:p-10">
          {error && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-4 p-3 bg-red-50 border border-red-200 flex items-start gap-2">
              <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-600">{error}</p>
            </motion.div>
          )}

          {!otpSent ? (
            <form onSubmit={handleSendOTP} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-[#1C1917] mb-1.5">{translate('login.mobileNumber')}</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8A837A]" />
                  <span className="absolute left-10 top-1/2 -translate-y-1/2 text-sm text-[#6B645C]">+91</span>
                  <input
                    type="tel"
                    value={mobile}
                    onChange={e => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    placeholder={translate('login.enterMobile')}
                    className="w-full pl-20 pr-4 py-3 border border-[#E8D5A3] bg-white text-[#1C1917] focus:border-[#C9A227]"
                    required
                    disabled={sendingOTP}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={sendingOTP || mobile.length !== 10}
                className="w-full py-3 bg-[#1C1917] text-white font-semibold hover:bg-[#C9A227] transition-all disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {sendingOTP ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Sending OTP...
                  </>
                ) : (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    Send OTP
                  </>
                )}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOTP} className="space-y-5" autoComplete="one-time-code">
              <div className="p-4 bg-[#FFF8EE] border border-[#E8D5A3]">
                <p className="text-sm text-[#1C1917] flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  OTP sent to +91 {mobile}
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#1C1917] mb-1.5">Enter OTP</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8A837A]" />
                  <input
                    key={otpFieldKey}
                    {...otpInputProps}
                    value={otp}
                    onChange={e => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    placeholder="Enter 6-digit OTP"
                    className="w-full pl-10 pr-4 py-3 border border-[#E8D5A3] bg-white text-[#1C1917] focus:border-[#C9A227] text-center text-2xl font-mono tracking-widest"
                    required
                    autoFocus
                    disabled={loading}
                  />
                </div>
                <p className="text-xs text-[#6B645C] mt-2">
                  OTP expires in 5 minutes. Copy the code from SMS, then tap Paste OTP.
                </p>
                <button
                  type="button"
                  onClick={async () => {
                    const code = await readOtpFromClipboard();
                    if (code) setOtp(code);
                    else showToast('info', 'Copy the OTP from SMS first, then tap Paste OTP', 'Paste OTP');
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
                    <CheckCircle className="w-5 h-5" />
                    Verify & Login
                  </>
                )}
              </button>

              <div className="text-center">
                <button type="button" onClick={handleResendOTP} disabled={loading} className="text-sm text-[#C9A227] hover:text-[#A07812] font-medium">
                  Didn't receive OTP? Resend
                </button>
              </div>

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => { setOtpSent(false); setOtp(''); setError(''); }}
                  className="text-sm text-[#6B645C] hover:text-[#1C1917]"
                >
                  ← Change mobile number
                </button>
              </div>
            </form>
          )}

          <div className="mt-6 text-center space-y-2">
            <p className="text-sm text-[#6B645C]">
              {translate('login.dontHaveAccount')}{' '}
              <Link to="/register" className="text-[#C9A227] font-medium hover:text-[#A07812]">{translate('common.joinNow')}</Link>
            </p>
            {(error.toLowerCase().includes('browser') ||
              error.toLowerCase().includes('join now') ||
              error.toLowerCase().includes('not found') ||
              error.toLowerCase().includes('sign up') ||
              error.toLowerCase().includes('register')) && (
              <Link
                to="/register"
                className="inline-flex items-center justify-center w-full py-3 border border-[#1C1917] text-[#1C1917] text-sm font-semibold"
              >
                Join Now — become a member (₹1,000+)
              </Link>
            )}
          </div>

          <div className="mt-6 p-4 bg-[#FFF8EE] border border-[#E8D5A3]">
            <p className="text-xs text-[#6B645C]">
              Don't have an account? <Link to="/register" className="font-semibold underline text-[#1C1917]">Join Now</Link> — complete OTP and payment to become a member.
            </p>
          </div>
        </div>
      </motion.div>
      </div>
    </div>
  );
}
