import React, { useState } from 'react';
import { 
  ShieldCheck, 
  KeyRound, 
  Building2, 
  UserCheck, 
  AlertCircle, 
  CheckCircle2, 
  Lock,
  ArrowLeft
} from 'lucide-react';
import { ExpertUser } from '../../../types/insurance';
import { INITIAL_EXPERTS, ORGANIZATIONS } from '../../../data/insuranceMockData';

interface AuthLoginProps {
  onLoginSuccess: (expert: ExpertUser, org: string) => void;
}

export const AuthLogin: React.FC<AuthLoginProps> = ({ onLoginSuccess }) => {
  const [expertCode, setExpertCode] = useState('EXP-90421');
  const [password, setPassword] = useState('••••••••');
  const [selectedOrg, setSelectedOrg] = useState(ORGANIZATIONS[0]);
  const [rememberDevice, setRememberDevice] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      const foundExpert = INITIAL_EXPERTS.find(
        (exp) => exp.expertCode.toLowerCase() === expertCode.trim().toLowerCase()
      ) || INITIAL_EXPERTS[0];

      onLoginSuccess(foundExpert, selectedOrg);
    }, 600);
  };

  const handleQuickDemoSelect = (expert: ExpertUser) => {
    setExpertCode(expert.expertCode);
    setPassword('demoPass123');
    setSelectedOrg(expert.organization);
    setErrorMsg('');
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess(expert, expert.organization);
    }, 400);
  };

  return (
    <div id="login-container" className="min-h-screen bg-slate-900 flex items-center justify-center p-4 dir-rtl font-['Vazirmatn']">
      <div id="login-wrapper" className="max-w-4xl w-full bg-white rounded-2xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12 border border-slate-200">
        
        {/* Left Side (Dark Teal Hero Banner) */}
        <div id="login-hero-side" className="md:col-span-5 bg-gradient-to-br from-slate-900 via-teal-950 to-slate-950 p-8 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="absolute -left-10 -top-10 w-40 h-40 bg-teal-500/10 rounded-full blur-2xl pointer-events-none"></div>
          
          <div>
            <div id="brand-header" className="flex items-center gap-3 mb-8">
              <div id="brand-logo-box" className="p-3 bg-teal-600 rounded-xl shadow-lg shadow-teal-900/50">
                <ShieldCheck className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-extrabold tracking-tight text-white">مدیار</h1>
                <p className="text-xs text-teal-400 font-medium">سامانه یکپارچه ارزیابی و تسویه بیمه‌ای</p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold leading-snug text-slate-100">
                درگاه تخصصی کارشناسان ارزیابی و ارزیابان مالی بیمه
              </h2>
              <p className="text-xs text-slate-300 leading-relaxed">
                سامانه هوشمند بررسی و تایید اسناد دارویی با محاسبات شفاف سهم بیمه پایه، بیمه تکمیلی و مابه‌التفاوت برندهای دارویی.
              </p>
            </div>
          </div>

          <div id="login-security-notice" className="mt-8 pt-6 border-t border-slate-800">
            <div className="flex items-start gap-2.5 text-amber-300 bg-amber-950/40 border border-amber-800/50 p-3 rounded-xl text-xs leading-relaxed">
              <AlertCircle className="w-4 h-4 shrink-0 text-amber-400 mt-0.5" />
              <span>
                <strong>توجه امنیتی:</strong> حساب‌های کاربری صرفاً توسط ادمین ارشد سیستم و مدیریت سازمان‌های بیمه‌گر تخصیص داده می‌شوند. امکان ثبت‌نام عمومی وجود ندارد.
              </span>
            </div>
          </div>
        </div>

        {/* Right Side (Login Form) */}
        <div id="login-form-side" className="md:col-span-7 p-8 lg:p-10 flex flex-col justify-between bg-slate-50/50">
          <div>
            <div className="mb-6">
              <h3 id="form-title" className="text-xl font-bold text-slate-900 mb-1">
                ورود به پنل ارزیابی اسناد بیمه
              </h3>
              <p className="text-xs text-slate-500">
                اطلاعات کاربری اعطا شده توسط ادمین سیستم را وارد نمایید.
              </p>
            </div>

            {errorMsg && (
              <div id="login-error-alert" className="mb-4 p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              {/* Expert ID/Code */}
              <div>
                <label id="lbl-expert-code" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  شناسه / کد کارشناسی
                </label>
                <div className="relative">
                  <UserCheck className="w-4 h-4 text-slate-400 absolute right-3 top-3" />
                  <input
                    id="input-expert-code"
                    type="text"
                    required
                    value={expertCode}
                    onChange={(e) => setExpertCode(e.target.value)}
                    placeholder="مثال: EXP-90421"
                    className="w-full pr-10 pl-3 py-2.5 bg-white border border-slate-300 rounded-xl text-xs font-semibold text-slate-800 focus:outline-hidden focus:border-teal-600 focus:ring-1 focus:ring-teal-600 transition-all"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label id="lbl-password" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  کلمه عبور
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute right-3 top-3" />
                  <input
                    id="input-password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pr-10 pl-3 py-2.5 bg-white border border-slate-300 rounded-xl text-xs font-semibold text-slate-800 focus:outline-hidden focus:border-teal-600 focus:ring-1 focus:ring-teal-600 transition-all"
                  />
                </div>
              </div>

              {/* Organization Selection */}
              <div>
                <label id="lbl-organization" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  سازمان بیمه‌گر / نهاد ارزیابی
                </label>
                <div className="relative">
                  <Building2 className="w-4 h-4 text-slate-400 absolute right-3 top-3 pointer-events-none" />
                  <select
                    id="select-organization"
                    value={selectedOrg}
                    onChange={(e) => setSelectedOrg(e.target.value)}
                    className="w-full pr-10 pl-3 py-2.5 bg-white border border-slate-300 rounded-xl text-xs font-semibold text-slate-800 focus:outline-hidden focus:border-teal-600 focus:ring-1 focus:ring-teal-600 transition-all appearance-none cursor-pointer"
                  >
                    {ORGANIZATIONS.map((org) => (
                      <option key={org} value={org}>
                        {org}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Remember Device */}
              <div className="flex items-center justify-between pt-1">
                <label id="lbl-remember" className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
                  <input
                    id="chk-remember"
                    type="checkbox"
                    checked={rememberDevice}
                    onChange={(e) => setRememberDevice(e.target.checked)}
                    className="w-4 h-4 rounded-sm text-teal-600 border-slate-300 focus:ring-teal-500"
                  />
                  <span>به‌خاطرسپاری این دستگاه و ورود امن</span>
                </label>
              </div>

              {/* Submit Button */}
              <button
                id="btn-login-submit"
                type="submit"
                disabled={isLoading}
                className="w-full py-3 bg-teal-700 hover:bg-teal-800 text-white rounded-xl font-bold text-xs shadow-md shadow-teal-900/20 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50 mt-2"
              >
                {isLoading ? (
                  <span>در حال اعتبارسنجی و ورود...</span>
                ) : (
                  <>
                    <span>ورود به کارتابل ارزیابی</span>
                    <ArrowLeft className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Quick Demo Login Selectors */}
          <div id="quick-demo-section" className="mt-8 pt-5 border-t border-slate-200">
            <div className="text-[11px] font-semibold text-slate-500 mb-2 flex items-center justify-between">
              <span>ورود سریع آزمایشی (Demo Experts):</span>
              <span className="text-[10px] text-teal-700 font-bold bg-teal-50 px-2 py-0.5 rounded-sm">ویژه تست سیستم</span>
            </div>
            <div className="grid grid-cols-1 gap-2">
              {INITIAL_EXPERTS.map((exp) => (
                <button
                  key={exp.id}
                  id={`btn-demo-${exp.id}`}
                  onClick={() => handleQuickDemoSelect(exp)}
                  type="button"
                  className="text-right p-2.5 rounded-xl border border-slate-200 bg-white hover:bg-teal-50 hover:border-teal-300 transition-all flex items-center justify-between group text-xs cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <UserCheck className="w-4 h-4 text-teal-600 group-hover:scale-110 transition-transform" />
                    <div>
                      <div className="font-bold text-slate-800">{exp.fullName}</div>
                      <div className="text-[10px] text-slate-500">{exp.organization} ({exp.expertCode})</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-teal-700 bg-slate-100 group-hover:bg-teal-600 group-hover:text-white px-2 py-1 rounded-md transition-colors">
                    انتخاب
                  </span>
                </button>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
