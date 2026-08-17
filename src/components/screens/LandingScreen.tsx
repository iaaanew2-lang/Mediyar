import React from 'react';
import { Cross, FileText, Sliders, ShieldCheck, Truck, ArrowLeft, UserCheck, LogIn, UserPlus } from 'lucide-react';

interface LandingScreenProps {
  onLogin: () => void;
  onRegister: () => void;
  hasActiveSession: boolean;
  onContinueSession: () => void;
}

export const LandingScreen: React.FC<LandingScreenProps> = ({
  onLogin,
  onRegister,
  hasActiveSession,
  onContinueSession,
}) => {
  const features = [
    { id: 1, title: 'دسترسی آسان به نسخه‌ها', icon: FileText },
    { id: 2, title: 'انتخاب آزاد برند دارو', icon: Sliders },
    { id: 3, title: 'داروی مطمئن و بررسی‌شده', icon: ShieldCheck },
    { id: 4, title: 'پرداخت ایمن، تحویل درب منزل', icon: Truck },
  ];

  return (
    <div id="landing-screen" className="flex flex-col justify-between h-full space-y-6">
      {/* Brand Header (Mobile & PWA shell view) */}
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-50 to-teal-100/80 border border-teal-200 text-[#0F766E] mb-3 shadow-sm ring-4 ring-teal-50/50">
          <Cross className="w-9 h-9 text-[#0F766E]" />
        </div>
        <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight font-['Vazirmatn']">
          مدیار
        </h2>
        <p className="text-sm font-bold text-[#0F766E] mt-1 font-['Vazirmatn']">
          سلامتی، ساده و بی‌دغدغه
        </p>
        <p className="text-xs text-slate-500 mt-1.5 max-w-xs mx-auto leading-relaxed font-['Vazirmatn']">
          پلتفرم جامع آنلاین استعلام، ثبت نسخه و تحویل سریع دارو
        </p>
      </div>

      {/* Active Session Check Banner (Compact & Subtle for Demo/Testing) */}
      {hasActiveSession && (
        <div className="bg-slate-50 hover:bg-teal-50/50 border border-slate-200/80 hover:border-teal-200 rounded-lg p-2 flex items-center justify-between text-[11px] text-slate-700 transition-colors shadow-2xs">
          <div className="flex items-center gap-1.5 min-w-0">
            <div className="w-5 h-5 rounded bg-teal-100/70 text-[#0F766E] flex items-center justify-center shrink-0">
              <UserCheck className="w-3 h-3 text-[#0F766E]" />
            </div>
            <div className="truncate">
              <span className="text-slate-500 text-[10px]">سشن فعال: </span>
              <span className="font-semibold text-slate-800 text-[11px]">علی حسینی</span>
            </div>
          </div>
          <button
            type="button"
            onClick={onContinueSession}
            className="px-2 py-1 bg-[#0F766E] hover:bg-[#115E59] text-white rounded text-[10px] font-semibold transition-colors flex items-center gap-0.5 shadow-2xs shrink-0 cursor-pointer"
          >
            <span>ورود سریع</span>
            <ArrowLeft className="w-3 h-3" />
          </button>
        </div>
      )}

      {/* Features List (For Mobile View context) */}
      <div className="space-y-2 py-2">
        <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
          مزایای سامانه مدیار:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {features.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.id}
                className="flex items-center gap-2.5 p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-700 text-xs font-medium"
              >
                <div className="w-7 h-7 rounded-md bg-teal-100/70 text-[#0F766E] flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <span className="leading-tight">{feat.title}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Action Buttons */}
      <div className="space-y-3 pt-2 border-t border-slate-100">
        <button
          id="btn-landing-login"
          type="button"
          onClick={onLogin}
          className="w-full py-3.5 px-4 bg-[#0F766E] hover:bg-[#115E59] text-white font-bold rounded-xl shadow-md transition-all duration-200 flex items-center justify-center gap-2 group cursor-pointer"
        >
          <LogIn className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
          <span>ورود به حساب کاربری</span>
        </button>

        <button
          id="btn-landing-register"
          type="button"
          onClick={onRegister}
          className="w-full py-3.5 px-4 bg-white hover:bg-teal-50/50 text-[#0F766E] font-bold rounded-xl border-2 border-[#0F766E]/20 hover:border-[#0F766E] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
        >
          <UserPlus className="w-5 h-5" />
          <span>ثبت‌نام بیمار جدید</span>
        </button>
      </div>
    </div>
  );
};
