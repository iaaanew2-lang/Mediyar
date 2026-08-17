import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, KeyRound, Timer, RefreshCw, AlertCircle, ShieldAlert, CheckCircle2 } from 'lucide-react';

interface OtpVerificationScreenProps {
  mobileNumber: string;
  onBack: () => void;
  onSuccess: () => void;
  onLockout: () => void;
  otpAttempts: number;
  onSetOtpAttempts: (count: number) => void;
}

export const OtpVerificationScreen: React.FC<OtpVerificationScreenProps> = ({
  mobileNumber,
  onBack,
  onSuccess,
  onLockout,
  otpAttempts,
  onSetOtpAttempts,
}) => {
  const [otp, setOtp] = useState<string[]>(['', '', '', '', '', '']);
  const [timeLeft, setTimeLeft] = useState<number>(120); // 120 seconds countdown
  const [hasError, setHasError] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Ticking countdown timer
  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  // Focus first input on mount
  useEffect(() => {
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);

  const formatTimer = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleInputChange = (index: number, value: string) => {
    if (hasError) setHasError(false);

    // Keep only numbers
    const cleanValue = value.replace(/\D/g, '');
    if (!cleanValue) {
      const newOtp = [...otp];
      newOtp[index] = '';
      setOtp(newOtp);
      return;
    }

    // Handle paste of 6 digits
    if (cleanValue.length === 6) {
      const digits = cleanValue.split('');
      setOtp(digits);
      inputRefs.current[5]?.focus();
      return;
    }

    // Single digit input
    const singleDigit = cleanValue.charAt(cleanValue.length - 1);
    const newOtp = [...otp];
    newOtp[index] = singleDigit;
    setOtp(newOtp);

    // Auto-focus next input to the right (Left to Right)
    if (singleDigit && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      if (!otp[index] && index > 0) {
        // Current is empty, focus previous on left and clear it
        const newOtp = [...otp];
        newOtp[index - 1] = '';
        setOtp(newOtp);
        inputRefs.current[index - 1]?.focus();
      } else {
        const newOtp = [...otp];
        newOtp[index] = '';
        setOtp(newOtp);
      }
    } else if (e.key === 'ArrowRight' && index < 5) {
      e.preventDefault();
      inputRefs.current[index + 1]?.focus();
    } else if (e.key === 'ArrowLeft' && index > 0) {
      e.preventDefault();
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (pastedData.length > 0) {
      const newOtp = [...otp];
      for (let i = 0; i < 6; i++) {
        newOtp[i] = pastedData[i] || '';
      }
      setOtp(newOtp);
      const targetIndex = Math.min(pastedData.length, 5);
      inputRefs.current[targetIndex]?.focus();
    }
  };

  const handleResend = () => {
    if (timeLeft > 0) return;
    setTimeLeft(120);
    setOtp(['', '', '', '', '', '']);
    setHasError(false);
    inputRefs.current[0]?.focus();
  };

  const verifyOtp = (code: string) => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      // Demo validation: '123456' is the correct code or any full code except '000000' / wrong attempts
      if (code === '000000' || code === '111111' || code === '999999') {
        const nextAttempts = otpAttempts + 1;
        onSetOtpAttempts(nextAttempts);

        if (nextAttempts >= 5) {
          onLockout();
        } else {
          setHasError(true);
          const remaining = 5 - nextAttempts;
          setErrorMessage(`کد اشتباه است - ${remaining} تلاش باقیمانده`);
        }
      } else {
        // Success -> Fetching screen
        onSuccess();
      }
    }, 800);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const fullCode = otp.join('');
    if (fullCode.length < 6) {
      setHasError(true);
      setErrorMessage('لطفاً کد ۶ رقمی را کامل وارد نمایید.');
      return;
    }
    verifyOtp(fullCode);
  };

  const triggerWrongAttempt = () => {
    const nextAttempts = otpAttempts + 1;
    onSetOtpAttempts(nextAttempts);
    if (nextAttempts >= 5) {
      onLockout();
    } else {
      setHasError(true);
      const remaining = 5 - nextAttempts;
      setErrorMessage(`کد اشتباه است - ${remaining} تلاش باقیمانده`);
    }
  };

  return (
    <div id="otp-verification-screen" className="flex flex-col justify-between h-full space-y-4">
      {/* Top Header */}
      <div>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-[#0F766E] mb-3 transition-colors font-medium cursor-pointer"
        >
          <ArrowRight className="w-4 h-4" />
          <span>تغییر شماره همراه</span>
        </button>

        <div className="flex items-center gap-3 mb-1">
          <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center text-[#0F766E]">
            <KeyRound className="w-5 h-5 text-[#0F766E]" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800">تأیید شماره همراه</h2>
            <p className="text-xs text-slate-500">
              کد ۶ رقمی ارسال‌شده به شماره <span className="font-bold text-slate-800 dir-ltr inline-block">{mobileNumber || '۰۹۱۲۳۴۵۶۷۸۹'}</span> را وارد کنید
            </p>
          </div>
        </div>
      </div>

      {/* WRONG OTP ERROR BANNER */}
      {hasError && (
        <div 
          id="otp-error-banner"
          className="bg-red-50 border border-red-200 rounded-xl p-3 flex items-center gap-2 text-red-800 text-xs shadow-sm animate-in fade-in duration-200"
        >
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
          <span className="font-bold">{errorMessage}</span>
        </div>
      )}

      {/* 6 OTP DIGIT INPUTS (Left to Right: کادر اول از چپ پر می‌شود) */}
      <form onSubmit={handleSubmit} className="space-y-5">
        <div dir="ltr" className="flex items-center justify-between gap-1.5 sm:gap-2" onPaste={handlePaste}>
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => { inputRefs.current[index] = el; }}
              type="text"
              inputMode="numeric"
              dir="ltr"
              maxLength={1}
              value={digit}
              onChange={(e) => handleInputChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              className={`w-10 h-12 sm:w-12 sm:h-14 text-center text-lg sm:text-xl font-bold rounded-xl border transition-all outline-none font-mono ${
                hasError
                  ? 'border-red-500 bg-red-50/20 text-red-900 focus:ring-2 focus:ring-red-200'
                  : digit
                  ? 'border-[#0F766E] bg-teal-50/30 text-slate-900 focus:ring-2 focus:ring-teal-200'
                  : 'border-slate-300 bg-white text-slate-800 focus:border-[#0F766E] focus:ring-2 focus:ring-teal-100'
              }`}
            />
          ))}
        </div>

        {/* Timer and Resend Row */}
        <div className="flex items-center justify-between text-xs pt-1">
          <div className="flex items-center gap-1.5 text-slate-600 bg-slate-100 px-2.5 py-1.5 rounded-lg border border-slate-200 font-mono">
            <Timer className="w-4 h-4 text-[#0F766E]" />
            <span className="font-bold text-slate-800">{formatTimer(timeLeft)}</span>
          </div>

          <button
            type="button"
            onClick={handleResend}
            disabled={timeLeft > 0}
            className={`flex items-center gap-1 font-bold transition-colors ${
              timeLeft > 0
                ? 'text-slate-400 cursor-not-allowed'
                : 'text-[#0F766E] hover:underline cursor-pointer'
            }`}
          >
            <RefreshCw className={`w-3.5 h-3.5 ${timeLeft === 0 ? 'animate-spin' : ''}`} />
            <span>ارسال مجدد کد</span>
          </button>
        </div>

        {/* CTA Button */}
        <button
          id="btn-otp-submit"
          type="submit"
          disabled={isLoading || otp.join('').length < 6}
          className="w-full py-3.5 px-4 bg-[#0F766E] hover:bg-[#115E59] text-white font-bold rounded-xl shadow-md transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
        >
          {isLoading ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              <CheckCircle2 className="w-5 h-5" />
              <span>تأیید و ادامه</span>
            </>
          )}
        </button>
      </form>

      <div className="text-center pt-1">
        <p className="text-[11px] text-slate-400">
          کد تأیید برای حفظ امنیت اطلاعات پزشکی شما ارسال شده است.
        </p>
      </div>
    </div>
  );
};
