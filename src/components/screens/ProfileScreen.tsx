import React, { useState } from 'react';
import { 
  User, ShieldCheck, HeartPulse, Edit3, Save, Phone, 
  Calendar, IdCard, Wallet, FileText, CheckCircle2, Lock, 
  RefreshCw, Building2, AlertCircle, X, LogOut 
} from 'lucide-react';
import { UserProfileData, MainTab } from '../../types';

interface ProfileScreenProps {
  userProfile: UserProfileData;
  onUpdateProfile: (updated: Partial<UserProfileData>) => void;
  onNavigateTab: (tab: MainTab) => void;
  onLogout?: () => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  userProfile,
  onUpdateProfile,
  onNavigateTab,
  onLogout,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [showSaveAlert, setShowSaveAlert] = useState(false);

  // Editable Form State
  const [fullName, setFullName] = useState(userProfile.fullName);
  const [mobile, setMobile] = useState(userProfile.mobile);
  const [birthDate, setBirthDate] = useState(userProfile.birthDate);
  const [gender, setGender] = useState(userProfile.gender);
  const [baseInsurance, setBaseInsurance] = useState(userProfile.baseInsurance);
  const [complementaryInsurance, setComplementaryInsurance] = useState(userProfile.complementaryInsurance);
  const [specialPatientStatus, setSpecialPatientStatus] = useState(userProfile.specialPatientStatus);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      fullName,
      mobile,
      birthDate,
      gender,
      baseInsurance,
      complementaryInsurance,
      specialPatientStatus,
    });
    setIsEditing(false);
    setShowSaveAlert(true);
    setTimeout(() => {
      setShowSaveAlert(false);
    }, 4000);
  };

  const handleCancel = () => {
    setFullName(userProfile.fullName);
    setMobile(userProfile.mobile);
    setBirthDate(userProfile.birthDate);
    setGender(userProfile.gender);
    setBaseInsurance(userProfile.baseInsurance);
    setComplementaryInsurance(userProfile.complementaryInsurance);
    setSpecialPatientStatus(userProfile.specialPatientStatus);
    setIsEditing(false);
  };

  return (
    <div id="profile-screen" className="space-y-4 text-right">
      {/* Header Banner & Avatar */}
      <div className="bg-gradient-to-r from-teal-800 to-[#0F766E] text-white p-4 rounded-2xl relative shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white shrink-0 shadow-inner">
              <User className="w-8 h-8 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-extrabold">{userProfile.fullName}</h2>
                <span className="bg-emerald-400/20 text-emerald-200 border border-emerald-400/30 text-[10px] px-2 py-0.5 rounded-full font-bold flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-emerald-300" />
                  احراز هویت شده
                </span>
              </div>
              <p className="text-xs text-teal-100/80 mt-1 font-mono">
                کد ملی: {userProfile.nationalId}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsEditing(!isEditing)}
            className="p-2 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/20 transition-all text-xs font-bold flex items-center gap-1 cursor-pointer shrink-0"
          >
            <Edit3 className="w-4 h-4" />
            <span className="hidden sm:inline">{isEditing ? 'انصراف' : 'ویرایش'}</span>
          </button>
        </div>
      </div>

      {/* Save Success Alert Banner */}
      {showSaveAlert && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3 rounded-xl text-xs font-bold flex items-center justify-between animate-fadeIn">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>اطلاعات پرونده کاربری با موفقیت به‌روزرسانی شد.</span>
          </div>
          <button onClick={() => setShowSaveAlert(false)} className="text-emerald-600 hover:text-emerald-900">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Profile Form / Read-only View */}
      <form onSubmit={handleSave} className="space-y-4">
        {/* SECTION 1: Personal & Identity Info */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-2xs space-y-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
            <h3 className="text-xs font-extrabold text-slate-800 flex items-center gap-1.5">
              <IdCard className="w-4 h-4 text-[#0F766E]" />
              مشخصات هویتی و پرسنلی
            </h3>
            <span className="text-[10px] text-slate-400">ثبت شده در ثبت احوال</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            {/* Full Name */}
            <div>
              <label className="text-[11px] font-bold text-slate-600 block mb-1">
                نام و نام خانوادگی
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:border-[#0F766E] focus:ring-1 focus:ring-[#0F766E] outline-none text-xs font-bold text-slate-800"
                />
              ) : (
                <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100 font-bold text-slate-800">
                  {userProfile.fullName}
                </div>
              )}
            </div>

            {/* National ID (Read Only always) */}
            <div>
              <label className="text-[11px] font-bold text-slate-600 block mb-1">
                کد ملی
              </label>
              <div className="p-2.5 bg-slate-100 rounded-xl border border-slate-200 font-mono font-bold text-slate-600 flex items-center justify-between">
                <span>{userProfile.nationalId}</span>
                <Lock className="w-3.5 h-3.5 text-slate-400" />
              </div>
            </div>

            {/* Mobile */}
            <div>
              <label className="text-[11px] font-bold text-slate-600 block mb-1">
                شماره تلفن همراه
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:border-[#0F766E] focus:ring-1 focus:ring-[#0F766E] outline-none text-xs font-bold font-mono dir-ltr text-right text-slate-800"
                />
              ) : (
                <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100 font-mono font-bold text-slate-800">
                  {userProfile.mobile}
                </div>
              )}
            </div>

            {/* Birth Date & Gender */}
            <div>
              <label className="text-[11px] font-bold text-slate-600 block mb-1">
                تاریخ تولد / جنسیت
              </label>
              {isEditing ? (
                <div className="grid grid-cols-2 gap-1.5">
                  <input
                    type="text"
                    value={birthDate}
                    onChange={(e) => setBirthDate(e.target.value)}
                    className="p-2.5 rounded-xl border border-slate-300 focus:border-[#0F766E] outline-none text-xs font-bold text-slate-800"
                  />
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className="p-2.5 rounded-xl border border-slate-300 focus:border-[#0F766E] outline-none text-xs font-bold text-slate-800"
                  >
                    <option value="مرد">مرد</option>
                    <option value="زن">زن</option>
                  </select>
                </div>
              ) : (
                <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100 font-bold text-slate-800">
                  {userProfile.birthDate} ({userProfile.gender})
                </div>
              )}
            </div>
          </div>
        </div>

        {/* SECTION 2: Insurance & Electronic Health Record */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-2xs space-y-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
            <h3 className="text-xs font-extrabold text-slate-800 flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-[#0F766E]" />
              پوشش بیمه‌ای و پرونده سپاس
            </h3>
            <span className="text-[10px] bg-teal-50 border border-teal-200 text-[#0F766E] px-2 py-0.5 rounded font-bold">
              آخرین بروزرسانی: {userProfile.verifiedAt}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            {/* Base Insurance */}
            <div>
              <label className="text-[11px] font-bold text-slate-600 block mb-1">
                بیمه پایه
              </label>
              {isEditing ? (
                <select
                  value={baseInsurance}
                  onChange={(e) => setBaseInsurance(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:border-[#0F766E] outline-none text-xs font-bold text-slate-800"
                >
                  <option value="بیمه تامین اجتماعی">بیمه تامین اجتماعی</option>
                  <option value="بیمه سلامت ایرانیان">بیمه سلامت ایرانیان</option>
                  <option value="بیمه خدمات درمانی نیروهای مسلح">بیمه خدمات درمانی نیروهای مسلح</option>
                  <option value="فاقد بیمه پایه">فاقد بیمه پایه (آزاد)</option>
                </select>
              ) : (
                <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100 font-bold text-slate-800">
                  {userProfile.baseInsurance}
                </div>
              )}
            </div>

            {/* Complementary Insurance */}
            <div>
              <label className="text-[11px] font-bold text-slate-600 block mb-1">
                بیمه تکمیلی
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={complementaryInsurance}
                  onChange={(e) => setComplementaryInsurance(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:border-[#0F766E] outline-none text-xs font-bold text-slate-800"
                />
              ) : (
                <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100 font-bold text-slate-800">
                  {userProfile.complementaryInsurance}
                </div>
              )}
            </div>
          </div>

          {/* Special Patient Status */}
          <div>
            <label className="text-[11px] font-bold text-slate-600 block mb-1">
              وضعیت پرونده بیماران خاص
            </label>
            {isEditing ? (
              <input
                type="text"
                value={specialPatientStatus}
                onChange={(e) => setSpecialPatientStatus(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-300 focus:border-[#0F766E] outline-none text-xs font-bold text-slate-800"
              />
            ) : (
              <div className="p-3 bg-teal-50/80 border border-teal-200 rounded-xl font-bold text-[#0F766E] flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs">
                  <HeartPulse className="w-4 h-4 text-[#0F766E]" />
                  {userProfile.specialPatientStatus}
                </span>
                <span className="text-[10px] bg-teal-200/80 text-teal-900 px-2 py-0.5 rounded font-bold">
                  تأییدیه دانشگاه علوم پزشکی
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Edit Action Buttons */}
        {isEditing && (
          <div className="flex items-center gap-2 pt-1">
            <button
              type="submit"
              className="flex-1 py-3 bg-[#0F766E] hover:bg-[#115E59] text-white font-bold rounded-xl shadow-md shadow-teal-700/20 flex items-center justify-center gap-1.5 text-xs cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>ذخیره تغییرات پروفایل</span>
            </button>
            <button
              type="button"
              onClick={handleCancel}
              className="px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs cursor-pointer"
            >
              انصراف
            </button>
          </div>
        )}
      </form>

      {/* SECTION 3: Quick Navigation Shortcuts */}
      <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-3.5 space-y-2">
        <h3 className="text-xs font-bold text-slate-700">دسترسی‌های سریع پرونده کاربری:</h3>
        
        <div className="grid grid-cols-2 gap-2 text-xs font-bold">
          <button
            type="button"
            onClick={() => onNavigateTab('wallet')}
            className="p-3 bg-white border border-slate-200 rounded-xl hover:bg-teal-50/50 hover:border-teal-300 transition-all flex items-center justify-between text-slate-800 cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <Wallet className="w-4 h-4 text-[#0F766E]" />
              مدیریت کیف پول
            </span>
            <span className="text-[10px] text-[#0F766E] font-mono">
              {userProfile.walletBalance.toLocaleString('fa-IR')}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigateTab('orders-history')}
            className="p-3 bg-white border border-slate-200 rounded-xl hover:bg-teal-50/50 hover:border-teal-300 transition-all flex items-center justify-between text-slate-800 cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#0F766E]" />
              سوابق نسخه‌های قبلی
            </span>
            <span className="text-[10px] text-slate-400">مشاهده</span>
          </button>
        </div>

        {/* Logout Button */}
        {onLogout && (
          <div className="pt-2 border-t border-slate-200/70 mt-2">
            <button
              type="button"
              onClick={onLogout}
              className="w-full py-2.5 px-3 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4 text-rose-600" />
              <span>خروج از حساب کاربری</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
