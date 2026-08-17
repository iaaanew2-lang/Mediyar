import React, { useState, useEffect } from 'react';
import { ArrowRight, UserPlus, IdCard, Smartphone, AlertCircle, ShieldAlert, LogIn, CheckCircle2 } from 'lucide-react';
import { RegisterErrorType } from '../../types';

interface RegisterStep1ScreenProps {
  onBack: () => void;
  onSuccess: (nationalId: string, mobile: string) => void;
  onGoToLogin: () => void;
  initialError?: RegisterErrorType;
}

export const RegisterStep1Screen: React.FC<RegisterStep1ScreenProps> = ({
  onBack,
  onSuccess,
  onGoToLogin,
  initialError = 'none',
}) => {
  const [nationalId, setNationalId] = useState<string>('0012345678');
  const [mobile, setMobile] = useState<string>('09123456789');
  const [errorType, setErrorType] = useState<RegisterErrorType>(initialError);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    setErrorType(initialError);
  }, [initialError]);

  const validateInputs = (): boolean => {
    // Basic checks
    if (!nationalId || nationalId.length !== 10) {
      setErrorType('format');
      return false;
    }
    if (!mobile || mobile.length !== 11 || !mobile.startsWith('09')) {
      setErrorType('format');
      return false;
    }

    // Demo triggers based on input values
    if (nationalId === '0000000000' || mobile === '09000000000') {
      setErrorType('format');
      return false;
    }
    if (nationalId === '1111111111' || mobile === '09111111111') {
      setErrorType('mismatch');
      return false;
    }
    if (nationalId === '2222222222' || mobile === '09222222222') {
      setErrorType('duplicate');
      return false;
    }

    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (errorType !== 'none') {
      setErrorType('none');
    }

    if (!validateInputs()) {
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onSuccess(nationalId, mobile);
    }, 700);
  };

  return (
    <div id="register-step1-screen" className="flex flex-col justify-between h-full space-y-4">
      {/* Top Header */}
      <div>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-[#0F766E] mb-3 transition-colors font-medium cursor-pointer"
        >
          <ArrowRight className="w-4 h-4" />
          <span>بازگشت به صفحه قبلی</span>
        </button>

        <div className="flex items-center gap-3 mb-1">
          <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center text-[#0F766E]">
            <UserPlus className="w-5 h-5 text-[#0F766E]" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800">مرحله ۱: ورود اطلاعات اولیه</h2>
            <p className="text-xs text-slate-500">کد ملی و شماره موبایل بیمار را وارد نمایید</p>
          </div>
        </div>
      </div>

      {/* ERROR SCENARIOS DISPLAY */}
      {errorType === 'format' && (
        <div 
          id="error-format-banner"
          className="bg-red-50 border border-red-200 rounded-xl p-3 flex items-start gap-2.5 text-red-800 text-xs shadow-sm animate-in fade-in duration-200"
        >
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">خطای اعتبارسنجی اطلاعات</p>
            <p className="text-[11px] text-red-700 mt-0.5">
              فرمت کد ملی یا شماره موبایل نادرست است. (کد ملی ۱۰ رقم و شماره همراه ۱۱ رقم با 09)
            </p>
          </div>
        </div>
      )}

      {errorType === 'mismatch' && (
        <div 
          id="error-mismatch-banner"
          className="bg-amber-50 border border-amber-300 rounded-xl p-3 flex items-start gap-2.5 text-amber-900 text-xs shadow-sm animate-in fade-in duration-200"
        >
          <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">عدم تطابق مالکیت سیم‌کارت</p>
            <p className="text-[11px] text-amber-800 mt-0.5">
              شماره واردشده با کد ملی تطابق ندارد. سیم‌کارت باید به نام دارنده کد ملی باشد.
            </p>
          </div>
        </div>
      )}

      {errorType === 'duplicate' && (
        <div 
          id="error-duplicate-banner"
          className="bg-purple-50 border border-purple-200 rounded-xl p-3 flex items-start justify-between gap-2 text-purple-900 text-xs shadow-sm animate-in fade-in duration-200"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">حساب کاربری قبلاً وجود دارد</p>
              <p className="text-[11px] text-purple-800 mt-0.5">
                این کد ملی قبلاً ثبت شده است — وارد شوید
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onGoToLogin}
            className="px-2.5 py-1 bg-purple-700 hover:bg-purple-800 text-white rounded-lg font-bold text-[11px] transition-colors shrink-0 flex items-center gap-1 cursor-pointer"
          >
            <LogIn className="w-3.5 h-3.5" />
            <span>صفحه ورود</span>
          </button>
        </div>
      )}

      {/* Main Registration Form */}
      <form onSubmit={handleSubmit} className="space-y-3.5">
        {/* National ID Field */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1.5">
            <IdCard className="w-4 h-4 text-[#0F766E]" />
            <span>کد ملی بیمار (۱۰ رقم)</span>
          </label>
          <input
            id="input-register-national-id"
            type="text"
            maxLength={10}
            value={nationalId}
            onChange={(e) => {
              setNationalId(e.target.value.replace(/\D/g, ''));
              if (errorType !== 'none') setErrorType('none');
            }}
            placeholder="مثلاً ۰۰۱۲۳۴۵۶۷۸"
            dir="ltr"
            className={`w-full px-3.5 py-2.5 rounded-xl border text-sm font-medium transition-all text-left outline-none ${
              errorType !== 'none'
                ? 'border-red-400 bg-red-50/20 text-slate-900 focus:ring-2 focus:ring-red-200'
                : 'border-slate-300 bg-white text-slate-800 focus:border-[#0F766E] focus:ring-2 focus:ring-teal-100'
            }`}
          />
        </div>

        {/* Mobile Number Field */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1.5">
            <Smartphone className="w-4 h-4 text-[#0F766E]" />
            <span>شماره همراه (۱۱ رقم با 09)</span>
          </label>
          <input
            id="input-register-mobile"
            type="text"
            maxLength={11}
            value={mobile}
            onChange={(e) => {
              setMobile(e.target.value.replace(/\D/g, ''));
              if (errorType !== 'none') setErrorType('none');
            }}
            placeholder="۰۹۱۲۳۴۵۶۷۸۹"
            dir="ltr"
            className={`w-full px-3.5 py-2.5 rounded-xl border text-sm font-medium transition-all text-left outline-none ${
              errorType !== 'none'
                ? 'border-red-400 bg-red-50/20 text-slate-900 focus:ring-2 focus:ring-red-200'
                : 'border-slate-300 bg-white text-slate-800 focus:border-[#0F766E] focus:ring-2 focus:ring-teal-100'
            }`}
          />
        </div>

        {/* CTA Button */}
        <button
          id="btn-register-submit"
          type="submit"
          disabled={isLoading}
          className="w-full py-3.5 px-4 bg-[#0F766E] hover:bg-[#115E59] text-white font-bold rounded-xl shadow-md transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 mt-2"
        >
          {isLoading ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              <CheckCircle2 className="w-5 h-5" />
              <span>ارسال کد تأیید (OTP)</span>
            </>
          )}
        </button>
      </form>

      {/* Footer link to Login */}
      <div className="pt-2 border-t border-slate-100 text-center">
        <p className="text-xs text-slate-600">
          قبلاً ثبت‌نام کرده‌اید؟{' '}
          <button
            type="button"
            onClick={onGoToLogin}
            className="text-[#0F766E] font-bold hover:underline cursor-pointer"
          >
            ورود به حساب
          </button>
        </p>
      </div>
    </div>
  );
};
