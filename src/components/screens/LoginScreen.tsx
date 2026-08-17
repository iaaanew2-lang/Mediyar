import React, { useState } from 'react';
import { ArrowRight, LogIn, Lock, IdCard, AlertCircle, Eye, EyeOff, KeyRound } from 'lucide-react';

interface LoginScreenProps {
  onBack: () => void;
  onSuccess: () => void;
  onGoToRegister: () => void;
  onForgotPassword: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({
  onBack,
  onSuccess,
  onGoToRegister,
  onForgotPassword,
}) => {
  const [nationalId, setNationalId] = useState<string>('0012345678');
  const [password, setPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [hasError, setHasError] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setHasError(false);

    // Basic format check
    if (!nationalId || nationalId.trim().length !== 10) {
      setHasError(true);
      setErrorMessage('کد ملی باید ۱۰ رقم باشد.');
      return;
    }

    if (!password || password.length < 4) {
      setHasError(true);
      setErrorMessage('رمز عبور یا کد ملی اشتباه است.');
      return;
    }

    // Demo validation
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      if (password === 'wrong' || password === '123') {
        setHasError(true);
        setErrorMessage('رمز عبور یا کد ملی اشتباه است.');
      } else {
        // Successful login goes directly to Dashboard or Fetching
        onSuccess();
      }
    }, 800);
  };

  return (
    <div id="login-screen" className="flex flex-col justify-between h-full space-y-5">
      {/* Top Header */}
      <div>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-[#0F766E] mb-4 transition-colors font-medium cursor-pointer"
        >
          <ArrowRight className="w-4 h-4" />
          <span>بازگشت به صفحه اصلی</span>
        </button>

        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center text-[#0F766E]">
            <LogIn className="w-5 h-5 text-[#0F766E]" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800">ورود به حساب بیمار</h2>
            <p className="text-xs text-slate-500">برای ورود، کد ملی و رمز عبور خود را وارد کنید</p>
          </div>
        </div>
      </div>

      {/* Inline Error State */}
      {hasError && (
        <div 
          id="login-error-banner"
          className="bg-red-50 border border-red-200 rounded-xl p-3 flex items-start gap-2 text-red-700 text-xs shadow-sm animate-in fade-in duration-200"
        >
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
          <div className="font-medium">{errorMessage}</div>
        </div>
      )}

      {/* Login Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* National ID Field */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
            <IdCard className="w-4 h-4 text-[#0F766E]" />
            <span>کد ملی (۱۰ رقم)</span>
          </label>
          <div className="relative">
            <input
              id="input-login-national-id"
              type="text"
              maxLength={10}
              value={nationalId}
              onChange={(e) => {
                setNationalId(e.target.value.replace(/\D/g, ''));
                if (hasError) setHasError(false);
              }}
              placeholder="مثلاً ۰۰۱۲۳۴۵۶۷۸"
              dir="ltr"
              className={`w-full px-3.5 py-3 rounded-xl border text-sm font-medium transition-all text-left outline-none ${
                hasError
                  ? 'border-red-500 bg-red-50/20 text-red-900 focus:ring-2 focus:ring-red-200'
                  : 'border-slate-300 bg-white text-slate-800 focus:border-[#0F766E] focus:ring-2 focus:ring-teal-100'
              }`}
            />
          </div>
        </div>

        {/* Password Field */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <Lock className="w-4 h-4 text-[#0F766E]" />
              <span>رمز عبور</span>
            </label>
            <button
              type="button"
              onClick={onForgotPassword}
              className="text-xs text-[#0F766E] hover:underline font-medium cursor-pointer"
            >
              فراموشی رمز عبور؟
            </button>
          </div>
          <div className="relative">
            <input
              id="input-login-password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (hasError) setHasError(false);
              }}
              placeholder="رمز عبور خود را وارد کنید"
              dir="ltr"
              className={`w-full px-3.5 py-3 rounded-xl border text-sm font-medium transition-all text-left outline-none pl-10 ${
                hasError
                  ? 'border-red-500 bg-red-50/20 text-red-900 focus:ring-2 focus:ring-red-200'
                  : 'border-slate-300 bg-white text-slate-800 focus:border-[#0F766E] focus:ring-2 focus:ring-teal-100'
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Action Button */}
        <button
          id="btn-login-submit"
          type="submit"
          disabled={isLoading}
          className="w-full py-3.5 px-4 bg-[#0F766E] hover:bg-[#115E59] text-white font-bold rounded-xl shadow-md transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 mt-2"
        >
          {isLoading ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              <LogIn className="w-5 h-5" />
              <span>ورود به حساب</span>
            </>
          )}
        </button>
      </form>

      {/* Quick Demo Helper */}
      <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200 text-[11px] text-slate-500 space-y-1">
        <div className="font-semibold text-slate-700 flex items-center gap-1">
          <KeyRound className="w-3.5 h-3.5 text-[#0F766E]" />
          <span>راهنمای تست ورود:</span>
        </div>
        <p>کد ملی: <code className="bg-white px-1 py-0.5 rounded border">0012345678</code> | هر رمزی غیر از <code className="bg-white px-1 py-0.5 rounded border">wrong</code> معتبر است.</p>
        <button
          type="button"
          onClick={() => {
            setPassword('wrong');
            setHasError(true);
            setErrorMessage('رمز عبور یا کد ملی اشتباه است');
          }}
          className="text-red-600 hover:underline font-bold text-[11px] cursor-pointer"
        >
          [تست تحریک خطا]
        </button>
      </div>

      {/* Bottom Link to Register */}
      <div className="pt-3 border-t border-slate-100 text-center">
        <p className="text-xs text-slate-600">
          حساب کاربری ندارید؟{' '}
          <button
            type="button"
            onClick={onGoToRegister}
            className="text-[#0F766E] font-bold hover:underline cursor-pointer"
          >
            ثبت‌نام کنید
          </button>
        </p>
      </div>
    </div>
  );
};
