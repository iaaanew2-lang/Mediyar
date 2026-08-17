import React, { useState } from 'react';
import {
  ShieldCheck,
  Building2,
  Lock,
  FileCheck,
  Upload,
  CheckCircle,
  Clock,
  ArrowRight,
  User,
  CreditCard,
  Phone,
  MapPin,
  Sparkles,
  Info
} from 'lucide-react';
import { PharmacyProfile } from '@/src/types/pharmacy';

interface AuthModuleProps {
  onLoginSuccess: (profile: PharmacyProfile) => void;
  currentProfile: PharmacyProfile;
}

export const AuthModule: React.FC<AuthModuleProps> = ({
  onLoginSuccess,
  currentProfile
}) => {
  const [mode, setMode] = useState<'LOGIN' | 'REGISTER'>('LOGIN');
  const [licenseCode, setLicenseCode] = useState('P-984210');
  const [password, setPassword] = useState('••••••••');
  const [rememberMe, setRememberMe] = useState(true);

  // Registration Form State
  const [regForm, setRegForm] = useState({
    nameFa: 'داروخانه نمونه دکتر احمدی',
    licenseNumber: 'P-112049',
    managerName: 'دکتر علیرضا احمدی',
    nationalId: '۰۰۱۲۳۴۵۶۷۸',
    medicalCouncilCode: 'م-۵۵۹۱۲',
    addressFa: 'تهران، خیابان شریعتی، بالاتر از پل رومی، پلاک ۴۰۲',
    phone: '۰۲۱-۲۲۰۰۳۳۴۴',
    operatingHours: '۰۸:۰۰ الی ۲۲:۰۰',
    iban: 'IR88017000000009988776655',
    bankName: 'بانک صادرات - شعبه شریعتی',
    hasColdChain: true,
  });

  const [establishmentLicenseFile, setEstablishmentLicenseFile] = useState<string | null>('license_scan_p112049.pdf');
  const [medicalCardFile, setMedicalCardFile] = useState<string | null>('medical_card_55912.jpg');
  const [isSubmittedForApproval, setIsSubmittedForApproval] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    onLoginSuccess(currentProfile);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittedForApproval(true);
  };

  const handleDemoRegistrationApproval = () => {
    const newProfile: PharmacyProfile = {
      id: 'PHARM-' + Math.floor(1000 + Math.random() * 9000),
      nameFa: regForm.nameFa,
      licenseNumber: regForm.licenseNumber,
      managerName: regForm.managerName,
      nationalId: regForm.nationalId,
      medicalCouncilCode: regForm.medicalCouncilCode,
      addressFa: regForm.addressFa,
      city: 'تهران',
      zone: 'منطقه ۱',
      phone: regForm.phone,
      operatingHours: regForm.operatingHours,
      isNightShift: false,
      hasColdChainCapability: regForm.hasColdChain,
      iban: regForm.iban,
      bankName: regForm.bankName,
      isApprovedByAdmin: true,
      activeContracts: [
        { id: '1', nameFa: 'بیمه خدمات درمانی / سلامت همگانی', isActive: true, contractCode: 'CN-NEW-1' },
        { id: '2', nameFa: 'بیمه تامین اجتماعی', isActive: true, contractCode: 'CN-NEW-2' },
      ]
    };
    onLoginSuccess(newProfile);
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6 text-right dir-rtl">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-700/50 flex flex-col md:flex-row">
        
        {/* Right Hero Branding Area */}
        <div className="w-full md:w-5/12 bg-teal-800 text-white p-8 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-teal-700/40 rounded-full blur-2xl"></div>
          
          <div className="relative z-10 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 shadow-md">
                <ShieldCheck className="w-7 h-7 text-teal-200" />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight">مدیار (Mediar)</h1>
                <p className="text-xs text-teal-200 mt-0.5 font-medium">پنل تخصصی داروخانه‌های طرف قرارداد</p>
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-teal-700/60">
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-teal-100">سامانه هوشمند نسخه و تحویل سریع دارویی</h3>
                <p className="text-xs text-teal-200/90 leading-relaxed">
                  اتصال مستقیم به سامانه الکترونیک بیمه‌ها، اعلام موجودی آنلاین، فرآیند EDR، و تسویه حساب‌های شفاف مالی.
                </p>
              </div>

              <div className="bg-teal-900/60 border border-teal-600/50 rounded-xl p-3.5 space-y-2 text-xs">
                <div className="flex items-center gap-2 text-teal-100 font-semibold">
                  <CheckCircle className="w-4 h-4 text-emerald-300" />
                  <span>استاندارد هوشمند نسخه و تحویل</span>
                </div>
                <p className="text-teal-200/80 text-[11px] leading-relaxed">
                  محافظت کامل از حریم خصوصی بیمار، پشتیبانی از زنجیره سرد و کنترل کیفیت انقضای داروها.
                </p>
              </div>
            </div>
          </div>

          <div className="relative z-10 pt-6 border-t border-teal-700/60 text-[11px] text-teal-300/80">
            پشتیبانی تخصصی داروخانه‌ها: ۰۲۱-۹۱۰۰۸۸۰۰ (داخلی ۲)
          </div>
        </div>

        {/* Left Interactive Form Area */}
        <div className="w-full md:w-7/12 p-8 bg-white flex flex-col justify-center">
          
          {/* Header Controls */}
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                {mode === 'LOGIN' ? 'ورود به پنل داروخانه' : 'ثبت‌نام داروخانه جدید'}
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                {mode === 'LOGIN'
                  ? 'شناسه پروانه و کلمه عبور خود را وارد کنید'
                  : 'اطلاعات پروانه تاسیس و مسئول فنی را تکمیل نمایید'}
              </p>
            </div>

            {mode === 'REGISTER' && (
              <button
                type="button"
                onClick={() => {
                  setMode('LOGIN');
                  setIsSubmittedForApproval(false);
                }}
                className="text-xs font-bold text-teal-700 hover:text-teal-900 bg-teal-50 px-3 py-1.5 rounded-lg border border-teal-200 transition-colors"
              >
                ورود به حساب موجود
              </button>
            )}
          </div>

          {/* LOGIN FORM */}
          {mode === 'LOGIN' && (
            <div className="space-y-4">
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    کد / شماره پروانه تاسیس داروخانه
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={licenseCode}
                      onChange={(e) => setLicenseCode(e.target.value)}
                      required
                      className="w-full pl-3 pr-10 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-800 focus:bg-white focus:border-teal-600 focus:outline-hidden transition-all dir-ltr text-right"
                      placeholder="P-984210"
                    />
                    <Building2 className="w-4 h-4 text-slate-400 absolute right-3.5 top-3" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    کلمه عبور
                  </label>
                  <div className="relative">
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="w-full pl-3 pr-10 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-800 focus:bg-white focus:border-teal-600 focus:outline-hidden transition-all dir-ltr text-right"
                    />
                    <Lock className="w-4 h-4 text-slate-400 absolute right-3.5 top-3" />
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs pt-1">
                  <label className="flex items-center gap-2 cursor-pointer text-slate-600">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="rounded border-slate-300 text-teal-700 focus:ring-teal-600"
                    />
                    <span>به‌خاطرسپاری این دستگاه</span>
                  </label>

                  <a href="#forgot" onClick={(e) => { e.preventDefault(); alert('بازیابی رمز عبور به شماره همراه مسئول فنی ارسال خواهد شد.'); }} className="text-teal-700 hover:underline">
                    فراموشی کلمه عبور؟
                  </a>
                </div>

                <button
                  type="submit"
                  className="w-full mt-2 py-3 bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <span>ورود به سامانه</span>
                  <ArrowRight className="w-4 h-4 rotate-180" />
                </button>

                <div className="p-3 bg-slate-100 rounded-xl border border-slate-200 text-[11px] text-slate-600 space-y-1 mt-3">
                  <div className="font-semibold text-slate-800 flex items-center gap-1">
                    <Info className="w-3.5 h-3.5 text-teal-700" />
                    <span>حساب‌های پیش‌فرض تست:</span>
                  </div>
                  <p>داروخانه نمونه ۱: کد پروانه P-984210 (دکتر صادقی)</p>
                </div>
              </form>

              {/* REGISTER PROMPT BELOW LOGIN */}
              <div className="mt-6 pt-5 border-t border-slate-200 space-y-2.5">
                <p className="text-xs text-slate-600 font-medium text-center">
                  اگر حساب ندارید ثبت‌نام کنید
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setMode('REGISTER');
                    setIsSubmittedForApproval(false);
                  }}
                  className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-teal-800 font-bold text-xs rounded-xl border border-slate-300 transition-all flex items-center justify-center gap-2 shadow-2xs"
                >
                  <Building2 className="w-4 h-4 text-teal-700" />
                  <span>ثبت‌نام داروخانه جدید</span>
                </button>
              </div>
            </div>
          )}

          {/* REGISTER FORM */}
          {mode === 'REGISTER' && (
            <div>
              {!isSubmittedForApproval ? (
                <form onSubmit={handleRegisterSubmit} className="space-y-3 max-h-[480px] overflow-y-auto pr-1">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                        نام داروخانه
                      </label>
                      <input
                        type="text"
                        value={regForm.nameFa}
                        onChange={(e) => setRegForm({ ...regForm, nameFa: e.target.value })}
                        required
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                        شماره پروانه تاسیس
                      </label>
                      <input
                        type="text"
                        value={regForm.licenseNumber}
                        onChange={(e) => setRegForm({ ...regForm, licenseNumber: e.target.value })}
                        required
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs dir-ltr text-right"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                        نام مسئول فنی / موسس
                      </label>
                      <input
                        type="text"
                        value={regForm.managerName}
                        onChange={(e) => setRegForm({ ...regForm, managerName: e.target.value })}
                        required
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                        کد نظام پزشکی
                      </label>
                      <input
                        type="text"
                        value={regForm.medicalCouncilCode}
                        onChange={(e) => setRegForm({ ...regForm, medicalCouncilCode: e.target.value })}
                        required
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs dir-ltr text-right"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                        کد ملی مسئول فنی
                      </label>
                      <input
                        type="text"
                        value={regForm.nationalId}
                        onChange={(e) => setRegForm({ ...regForm, nationalId: e.target.value })}
                        required
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs dir-ltr text-right"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                        تلفن داروخانه
                      </label>
                      <input
                        type="text"
                        value={regForm.phone}
                        onChange={(e) => setRegForm({ ...regForm, phone: e.target.value })}
                        required
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs dir-ltr text-right"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                      آدرس دقیق داروخانه
                    </label>
                    <input
                      type="text"
                      value={regForm.addressFa}
                      onChange={(e) => setRegForm({ ...regForm, addressFa: e.target.value })}
                      required
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                        شماره شبا (واریز تسویه‌ها)
                      </label>
                      <input
                        type="text"
                        value={regForm.iban}
                        onChange={(e) => setRegForm({ ...regForm, iban: e.target.value })}
                        required
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs dir-ltr text-right font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                        ساعات کاری
                      </label>
                      <input
                        type="text"
                        value={regForm.operatingHours}
                        onChange={(e) => setRegForm({ ...regForm, operatingHours: e.target.value })}
                        required
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs"
                      />
                    </div>
                  </div>

                  {/* Document Upload Area */}
                  <div className="pt-2 border-t border-slate-200 space-y-2">
                    <span className="text-[11px] font-bold text-slate-800 block">
                      بارگذاری مدارک و مجوزها:
                    </span>
                    
                    <div className="grid grid-cols-2 gap-2">
                      <div className="p-2.5 bg-slate-50 border border-dashed border-slate-300 rounded-lg text-center cursor-pointer hover:border-teal-600 transition-colors">
                        <Upload className="w-4 h-4 text-slate-400 mx-auto mb-1" />
                        <span className="text-[10px] text-slate-600 block">تصویر پروانه تاسیس</span>
                        {establishmentLicenseFile && (
                          <span className="text-[9px] text-emerald-700 font-bold block mt-1">تأیید بارگذاری</span>
                        )}
                      </div>

                      <div className="p-2.5 bg-slate-50 border border-dashed border-slate-300 rounded-lg text-center cursor-pointer hover:border-teal-600 transition-colors">
                        <Upload className="w-4 h-4 text-slate-400 mx-auto mb-1" />
                        <span className="text-[10px] text-slate-600 block">تصویر کارت نظام پزشکی</span>
                        {medicalCardFile && (
                          <span className="text-[9px] text-emerald-700 font-bold block mt-1">تأیید بارگذاری</span>
                        )}
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs rounded-xl shadow-xs transition-all mt-3"
                  >
                    ثبت‌نام و ارسال برای بررسی ادمین
                  </button>
                </form>
              ) : (
                /* Admin Approval Pending Card Status */
                <div className="space-y-4 py-2">
                  <div className="p-4 bg-amber-50 border border-amber-300 rounded-2xl text-amber-900 space-y-3">
                    <div className="flex items-center gap-2 font-bold text-sm text-amber-900">
                      <Clock className="w-5 h-5 text-amber-600 animate-spin" />
                      <span>در انتظار تأیید مدارک توسط ادمین سیستم</span>
                    </div>
                    <p className="text-xs text-amber-800 leading-relaxed">
                      اطلاعات داروخانه <strong className="font-bold">{regForm.nameFa}</strong> و شماره پروانه <strong className="font-bold">{regForm.licenseNumber}</strong> با موفقیت در سامانه ثبت گردید. مدارک بارگذاری‌شده توسط کارشناسان سازمان غذا و دارو و پشتیبانی سامانه مدیار در حال استعلام است.
                    </p>

                    <div className="bg-white/80 p-3 rounded-xl border border-amber-200 text-xs space-y-2">
                      <div className="flex justify-between text-[11px]">
                        <span>بررسی پروانه تاسیس:</span>
                        <span className="text-emerald-700 font-bold">تأیید شد</span>
                      </div>
                      <div className="flex justify-between text-[11px]">
                        <span>استعلام کد نظام پزشکی:</span>
                        <span className="text-emerald-700 font-bold">تأیید شد</span>
                      </div>
                      <div className="flex justify-between text-[11px]">
                        <span>تأیید نهایی قرارداد بیمه‌ها:</span>
                        <span className="text-amber-700 font-bold">در حال انجام...</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 pt-2">
                    <button
                      onClick={handleDemoRegistrationApproval}
                      className="w-full py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
                    >
                      <CheckCircle className="w-4 h-4" />
                      <span>ورود موقت تست (تأیید فوری ادمین دمو)</span>
                    </button>

                    <button
                      onClick={() => setIsSubmittedForApproval(false)}
                      className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium text-xs rounded-xl transition-all"
                    >
                      ویرایش اطلاعات ثبت‌نامی
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
