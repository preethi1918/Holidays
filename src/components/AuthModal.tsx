import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Lock, Mail, User, Phone, Globe, Check, AlertCircle, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { api } from '../services/api';
import { UserProfile } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  initialMode: 'login' | 'register';
  onClose: () => void;
  onSuccess: (user: UserProfile, message: string) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  initialMode,
  onClose,
  onSuccess,
}) => {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('India');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [agreeTerms, setAgreeTerms] = useState(false);

  React.useEffect(() => {
    setMode(initialMode);
    setError(null);
  }, [initialMode, isOpen]);

  // Password strength calculation
  const calculatePasswordStrength = (pass: string) => {
    let score = 0;
    if (pass.length >= 8) score += 1;
    if (/[A-Z]/.test(pass)) score += 1;
    if (/[0-9]/.test(pass)) score += 1;
    if (/[^A-Za-z0-9]/.test(pass)) score += 1;
    return score;
  };

  const passStrength = calculatePasswordStrength(password);
  const strengthLabels = ['Weak', 'Fair', 'Good', 'Strong'];
  const strengthColors = ['bg-red-500', 'bg-amber-500', 'bg-blue-500', 'bg-emerald-500'];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (mode === 'login') {
      if (!email.trim() || !password.trim()) {
        setError('Please enter both email and password.');
        return;
      }
      setLoading(true);
      try {
        const user = await api.signIn(email, password);
        onSuccess(user, 'Welcome back! You have successfully signed in.');
        onClose();
      } catch (err: any) {
        setError(err.message || 'Invalid credentials. Please check and try again.');
      } finally {
        setLoading(false);
      }
    } else {
      // Registration validation
      if (!fullName.trim()) {
        setError('Please enter your full legal name.');
        return;
      }
      if (!email.trim() || !email.includes('@')) {
        setError('Please enter a valid email address.');
        return;
      }
      if (password.length < 8) {
        setError('Password must be at least 8 characters long.');
        return;
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match. Please re-enter.');
        return;
      }
      if (!agreeTerms) {
        setError('You must accept the Terms of Service & Privacy Policy to continue.');
        return;
      }

      setLoading(true);
      try {
        const res = await api.signUp({
          fullName,
          email,
          phone,
          country,
          password
        });
        if (res.needsEmailConfirmation) {
          onSuccess(res.user, 'Account created! Please check your email inbox to verify your account.');
        } else {
          onSuccess(res.user, 'Account created! Welcome to Friendly Holidays.');
        }
        onClose();
      } catch (err: any) {
        setError(err.message || 'Registration failed. Please try again.');
      } finally {
        setLoading(false);
      }
    }
  };

  const handleForgotPassword = async () => {
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter your email address above first.');
      return;
    }
    try {
      await api.resetPassword(email);
      setError(null);
      alert(`Password reset instructions have been sent to ${email}`);
    } catch (err: any) {
      setError(err.message || 'Could not send password reset email.');
    }
  };

  const handleGoogleSignIn = () => {
    setLoading(true);
    setTimeout(() => {
      const mockGoogleUser: UserProfile = {
        id: 'usr-google',
        fullName: 'Preethi Ravi',
        email: email || 'preethiravi981@gmail.com',
        phone: '+91 98450 12345',
        country: 'India',
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
        preferences: ['Luxury Stays', 'Scenic & Nature', 'Cultural & Historic']
      };
      setLoading(false);
      onSuccess(mockGoogleUser, 'Successfully signed in with Google!');
      onClose();
    }, 600);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="auth-modal-backdrop" className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-neutral-950/50 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            id="auth-modal-card"
            className="relative w-full max-w-md bg-white rounded-md shadow-2xl border border-slate-200 overflow-hidden z-10"
          >
            {/* Header Tabs */}
            <div className="flex border-b border-slate-200 bg-[#2874F0] p-1.5 gap-1">
              <button
                type="button"
                id="tab-btn-login"
                onClick={() => {
                  setMode('login');
                  setError(null);
                }}
                className={`flex-1 py-2.5 rounded-sm text-sm font-bold transition-all cursor-pointer ${
                  mode === 'login' ? 'bg-white text-[#2874F0] shadow-xs' : 'text-blue-100 hover:text-white'
                }`}
              >
                Login
              </button>
              <button
                type="button"
                id="tab-btn-register"
                onClick={() => {
                  setMode('register');
                  setError(null);
                }}
                className={`flex-1 py-2.5 rounded-sm text-sm font-bold transition-all cursor-pointer ${
                  mode === 'register' ? 'bg-white text-[#2874F0] shadow-xs' : 'text-blue-100 hover:text-white'
                }`}
              >
                Create Account
              </button>
            </div>

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              className="absolute top-3.5 right-3.5 p-1.5 rounded-sm text-white/80 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Form Content */}
            <div className="p-6 md:p-8">
              <div className="mb-6">
                <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">
                  {mode === 'login' ? 'Welcome back to Friendly Holidays' : 'Join Friendly Holidays'}
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  {mode === 'login'
                    ? 'Access your saved holiday packages, bookings, and member offers.'
                    : 'Create an account for instant booking confirmations and exclusive deals.'}
                </p>
              </div>

              {/* Error Message */}
              {error && (
                <div id="auth-error-banner" className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2 animate-in fade-in">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === 'register' && (
                  <div>
                    <label className="block text-xs font-bold text-neutral-700 mb-1">Full Legal Name</label>
                    <div className="relative">
                      <User className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Preethi Ravi"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#2874F0] focus:ring-2 focus:ring-[#2874F0]/15 text-sm font-medium text-neutral-900 transition-all outline-hidden"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">Email Address</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#2874F0] focus:ring-2 focus:ring-[#2874F0]/15 text-sm font-medium text-neutral-900 transition-all outline-hidden"
                    />
                  </div>
                </div>

                {mode === 'register' && (
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-neutral-700 mb-1">Phone Number</label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98450..."
                          className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 focus:border-[#2874F0] focus:ring-2 focus:ring-[#2874F0]/15 text-xs font-medium text-neutral-900 transition-all outline-hidden"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-neutral-700 mb-1">Country / Region</label>
                      <div className="relative">
                        <Globe className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <select
                          value={country}
                          onChange={(e) => setCountry(e.target.value)}
                          className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 focus:border-[#2874F0] focus:ring-2 focus:ring-[#2874F0]/15 text-xs font-medium text-neutral-900 transition-all outline-hidden bg-white"
                        >
                          <option value="India">India</option>
                          <option value="United States">United States</option>
                          <option value="United Arab Emirates">UAE</option>
                          <option value="United Kingdom">United Kingdom</option>
                          <option value="Singapore">Singapore</option>
                          <option value="Australia">Australia</option>
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-bold text-neutral-700">Password</label>
                    {mode === 'login' && (
                      <button
                        type="button"
                        onClick={handleForgotPassword}
                        className="text-xs text-[#2874F0] hover:underline font-semibold cursor-pointer"
                      >
                        Forgot Password?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 focus:border-[#2874F0] focus:ring-2 focus:ring-[#2874F0]/15 text-sm font-medium text-neutral-900 transition-all outline-hidden"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>

                  {/* Password Strength Indicator (Register only) */}
                  {mode === 'register' && password && (
                    <div className="mt-2">
                      <div className="flex items-center justify-between text-[11px] mb-1">
                        <span className="text-neutral-500">Strength:</span>
                        <span className="font-bold text-neutral-800">
                          {strengthLabels[passStrength - 1] || 'Weak'}
                        </span>
                      </div>
                      <div className="grid grid-cols-4 gap-1.5 h-1.5 rounded-full overflow-hidden bg-neutral-100">
                        {[1, 2, 3, 4].map((level) => (
                          <div
                            key={level}
                            className={`h-full transition-all ${
                              passStrength >= level ? strengthColors[passStrength - 1] : 'bg-neutral-200'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {mode === 'register' && (
                  <div>
                    <label className="block text-xs font-bold text-neutral-700 mb-1">Confirm Password</label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#2874F0] focus:ring-2 focus:ring-[#2874F0]/15 text-sm font-medium text-neutral-900 transition-all outline-hidden"
                      />
                    </div>
                  </div>
                )}

                {/* Checkboxes */}
                {mode === 'login' ? (
                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="checkbox"
                      id="remember-me"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-4 h-4 rounded-xs accent-[#2874F0] border-slate-300"
                    />
                    <label htmlFor="remember-me" className="text-xs text-slate-600 select-none">
                      Remember this browser for 30 days
                    </label>
                  </div>
                ) : (
                  <div className="flex items-start gap-2 pt-1">
                    <input
                      type="checkbox"
                      id="terms-privacy"
                      checked={agreeTerms}
                      onChange={(e) => setAgreeTerms(e.target.checked)}
                      className="w-4 h-4 rounded-xs accent-[#2874F0] border-slate-300 mt-0.5"
                    />
                    <label htmlFor="terms-privacy" className="text-xs text-slate-600 leading-relaxed select-none">
                      I agree to the{' '}
                      <span className="text-[#2874F0] font-semibold underline cursor-pointer">Terms of Service</span> and{' '}
                      <span className="text-[#2874F0] font-semibold underline cursor-pointer">Privacy Policy</span>.
                    </label>
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  id="auth-submit-btn"
                  className="w-full py-3 rounded-sm bg-[#FFE500] hover:bg-[#f5dc00] text-slate-900 font-extrabold text-sm transition-all shadow-sm active:scale-98 disabled:opacity-50 flex items-center justify-center gap-2 mt-4 cursor-pointer"
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-slate-900 border-t-transparent rounded-full animate-spin" />
                  ) : mode === 'login' ? (
                    'Login to Friendly Holidays'
                  ) : (
                    'Create Account'
                  )}
                </button>
              </form>

              {/* Social Login Separator */}
              <div className="relative my-6 text-center">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-neutral-100" />
                </div>
                <span className="relative bg-white px-3 text-[11px] font-semibold text-neutral-400 uppercase tracking-wider">
                  Or continue with
                </span>
              </div>

              {/* Google Sign In */}
              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={loading}
                id="google-signin-btn"
                className="w-full py-2.5 rounded-xl border border-neutral-200 hover:bg-neutral-50 text-neutral-700 text-xs font-bold transition-all flex items-center justify-center gap-2.5"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.98 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                  />
                </svg>
                <span>Sign In with Google</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
