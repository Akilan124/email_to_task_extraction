import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authApi } from '../api/taskApi';
import { saveUser, setSetupComplete } from '../utils/storage';

const STEPS = { FORM: 'form', OTP: 'otp' };

export default function Setup() {
  const navigate = useNavigate();
  const [step, setStep] = useState(STEPS.FORM);
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [otp, setOtp] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [otpMessage, setOtpMessage] = useState('');

  const validateForm = () => {
    const errs = {};
    if (!email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = 'Enter a valid email';
    if (!whatsapp.trim()) errs.whatsapp = 'WhatsApp number is required';
    else if (!/^\+?[\d\s-]{7,15}$/.test(whatsapp)) errs.whatsapp = 'Enter a valid phone number';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setLoading(true);
    setErrors({});
    try {
      const res = await authApi.sendOtp(whatsapp.trim());
      setOtpMessage(res.message || 'OTP sent to your email');
      setStep(STEPS.OTP);
    } catch (err) {
      setErrors({ general: err.message || 'Failed to send OTP. Try again.' });
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (!otp.trim() || otp.length < 6) {
      setErrors({ otp: 'Enter the 6-digit OTP' });
      return;
    }
    setLoading(true);
    setErrors({});
    try {
      await authApi.verifyOtp(whatsapp.trim(), otp.trim());
      saveUser({ email: email.trim(), phone: whatsapp.trim() });
      setSetupComplete(true);
      navigate('/');
    } catch (err) {
      setErrors({ otp: err.message || 'Invalid OTP. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setLoading(true);
    setErrors({});
    try {
      const res = await authApi.sendOtp(whatsapp.trim());
      setOtpMessage(res.message || 'New OTP sent');
    } catch (err) {
      setErrors({ general: err.message || 'Failed to resend OTP' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md animate-slide-up">
        {/* Brand */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-primary-600 flex items-center justify-center mx-auto mb-4 shadow-glow-lg">
            <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 0 1 4.5 0m0 0v5.714a2.25 2.25 0 0 0 .659 1.591L19 14.5M14.25 3.104c.251.023.501.05.75.082M19 14.5l-1.47 4.41a2.25 2.25 0 0 1-2.133 1.59H8.603a2.25 2.25 0 0 1-2.134-1.59L5 14.5m14 0H5" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">Welcome to AI Task Manager</h1>
          <p className="text-gray-400 text-sm">
            {step === STEPS.FORM
              ? 'Set up your account to get started with intelligent task management.'
              : `We've sent a verification code to ${email}`}
          </p>
        </div>

        {/* Form card */}
        <div className="bg-card border border-card-border rounded-2xl p-6 shadow-2xl">
          {/* General error */}
          {errors.general && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-lg px-4 py-3 mb-5 animate-fade-in">
              {errors.general}
            </div>
          )}

          {/* ─── Step 1: Email & WhatsApp ─── */}
          {step === STEPS.FORM && (
            <form onSubmit={handleSendOtp} className="space-y-5" id="setup-form">
              {/* Email */}
              <div>
                <label htmlFor="setup-email" className="block text-sm font-medium text-gray-300 mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <svg className="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round"
                        d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                    </svg>
                  </div>
                  <input
                    id="setup-email"
                    type="email"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); if (errors.email) setErrors((p) => ({ ...p, email: '' })); }}
                    placeholder="you@example.com"
                    className={`input-field pl-11 ${errors.email ? 'border-red-500 focus:ring-red-500' : ''}`}
                  />
                </div>
                {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
              </div>

              {/* WhatsApp */}
              <div>
                <label htmlFor="setup-whatsapp" className="block text-sm font-medium text-gray-300 mb-1.5">
                  WhatsApp Number
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <svg className="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round"
                        d="M10.5 1.5H8.25A2.25 2.25 0 0 0 6 3.75v16.5a2.25 2.25 0 0 0 2.25 2.25h7.5A2.25 2.25 0 0 0 18 20.25V3.75a2.25 2.25 0 0 0-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
                    </svg>
                  </div>
                  <input
                    id="setup-whatsapp"
                    type="tel"
                    value={whatsapp}
                    onChange={(e) => { setWhatsapp(e.target.value); if (errors.whatsapp) setErrors((p) => ({ ...p, whatsapp: '' })); }}
                    placeholder="+91 98765 43210"
                    className={`input-field pl-11 ${errors.whatsapp ? 'border-red-500 focus:ring-red-500' : ''}`}
                  />
                </div>
                {errors.whatsapp && <p className="text-red-400 text-xs mt-1">{errors.whatsapp}</p>}
              </div>

              <button type="submit" disabled={loading} className="btn-primary w-full text-center flex items-center justify-center gap-2" id="setup-send-otp">
                {loading && <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
                {loading ? 'Sending OTP…' : 'Send Verification Code'}
              </button>
            </form>
          )}

          {/* ─── Step 2: OTP Verification ─── */}
          {step === STEPS.OTP && (
            <form onSubmit={handleVerifyOtp} className="space-y-5 animate-fade-in" id="otp-form">
              {/* Success message */}
              {otpMessage && (
                <div className="bg-primary-500/10 border border-primary-500/20 text-primary-300 text-sm rounded-lg px-4 py-3 flex items-center gap-2">
                  <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                  </svg>
                  {otpMessage}
                </div>
              )}

              {/* OTP input */}
              <div>
                <label htmlFor="setup-otp" className="block text-sm font-medium text-gray-300 mb-1.5">
                  Verification Code
                </label>
                <input
                  id="setup-otp"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => { setOtp(e.target.value.replace(/\D/g, '')); if (errors.otp) setErrors((p) => ({ ...p, otp: '' })); }}
                  placeholder="Enter 6-digit code"
                  className={`input-field text-center text-2xl tracking-[0.5em] font-mono ${errors.otp ? 'border-red-500 focus:ring-red-500' : ''}`}
                  autoFocus
                />
                {errors.otp && <p className="text-red-400 text-xs mt-1">{errors.otp}</p>}
              </div>

              <button type="submit" disabled={loading} className="btn-primary w-full text-center flex items-center justify-center gap-2" id="setup-verify-otp">
                {loading && <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
                {loading ? 'Verifying…' : 'Verify & Continue'}
              </button>

              <div className="flex items-center justify-between text-sm">
                <button
                  type="button"
                  onClick={() => { setStep(STEPS.FORM); setOtp(''); setErrors({}); }}
                  className="text-gray-400 hover:text-white transition-colors"
                  id="setup-back"
                >
                  ← Change email
                </button>
                <button
                  type="button"
                  onClick={handleResend}
                  disabled={loading}
                  className="text-primary-400 hover:text-primary-300 transition-colors disabled:opacity-50"
                  id="setup-resend"
                >
                  Resend code
                </button>
              </div>
            </form>
          )}
        </div>

        <p className="text-center text-gray-600 text-xs mt-6">
          Your information is stored locally and used for task notifications.
        </p>
      </div>
    </div>
  );
}
