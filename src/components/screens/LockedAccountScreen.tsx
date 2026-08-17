import React, { useState, useEffect } from 'react';
import { Lock, ShieldAlert, PhoneCall, RefreshCw, AlertTriangle } from 'lucide-react';

interface LockedAccountScreenProps {
  onResetLockout: () => void;
  onContactSupport?: () => void;
}

export const LockedAccountScreen: React.FC<LockedAccountScreenProps> = ({
  onResetLockout,
  onContactSupport,
}) => {
  const [secondsLeft, setSecondsLeft] = useState<number>(15 * 60); // 15 minutes lockout

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  const formatLockoutTimer = (totalSecs: number): string => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div id="locked-account-screen" className="flex flex-col justify-between h-full space-y-5 text-center">
      {/* Lock Banner Icon */}
      <div className="pt-2">
        <div className="mx-auto w-16 h-16 rounded-2xl bg-red-100 border-2 border-red-200 flex items-center justify-center text-red-600 shadow-md animate-bounce">
          <Lock className="w-8 h-8 text-red-600" />
        </div>

        <h2 className="text-xl font-extrabold text-slate-800 mt-4">
          حساب موقتاً مسدود شد
        </h2>
        <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto leading-relaxed">
          به دلیل ۵ بار تلاش ناموفق در ورود کد تأیید، دسترسی شما جهت حفظ امنیت به مدت ۱۵ دقیقه مسدود گردید.
        </p>
      </div>

      {/* Ticking 15-Minute Countdown Box */}
      <div className="bg-red-50 border border-red-200 rounded-2xl p-4 my-2 shadow-sm">
        <div className="flex items-center justify-center gap-2 text-red-700 mb-1 font-bold text-xs">
          <AlertTriangle className="w-4 h-4 text-red-600" />
          <span>زمان باقیمانده تا رفع انسداد:</span>
        </div>
        <div className="font-mono text-3xl font-extrabold text-red-700 tracking-wider my-1">
          {formatLockoutTimer(secondsLeft)}
        </div>
        <p className="text-[11px] text-red-600/80">
          پس از اتمام زمان می‌توانید مجدداً اقدام به دریافت کد نمایید.
        </p>
      </div>

      {/* Support Action Button */}
      <div className="space-y-3">
        <button
          type="button"
          onClick={onContactSupport || (() => alert('شماره مرکز پشتیبانی: ۰۲۱-۸۸۸۸۰۰۰۰'))}
          className="w-full py-3 px-4 bg-slate-800 hover:bg-slate-900 text-white font-bold rounded-xl shadow-md transition-colors flex items-center justify-center gap-2 text-xs cursor-pointer"
        >
          <PhoneCall className="w-4 h-4 text-teal-400" />
          <span>تماس با پشتیبانی مدیار (۰۲۱-۸۸۸۸۰۰۰۰)</span>
        </button>

        {/* Reset Lockout for Testing */}
        <button
          type="button"
          onClick={onResetLockout}
          className="w-full py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-xl border border-slate-300 transition-colors flex items-center justify-center gap-2 text-xs cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5 text-[#0F766E]" />
          <span>ریست قفل (سناریوی تست و بررسی)</span>
        </button>
      </div>

      <div className="text-center pt-1 border-t border-slate-100">
        <p className="text-[11px] text-slate-400 flex items-center justify-center gap-1">
          <ShieldAlert className="w-3.5 h-3.5 text-slate-400" />
          <span>حفاظت از داده‌های دارویی بیمار طبق قوانین سپاس و سازمان غذا و دارو</span>
        </p>
      </div>
    </div>
  );
};
