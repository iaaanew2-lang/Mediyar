import React, { useState } from 'react';
import {
  Building2,
  ShieldCheck,
  Snowflake,
  Clock,
  CreditCard,
  CheckCircle,
  FileText,
  MessageSquare,
  Save,
  Lock,
  KeyRound
} from 'lucide-react';
import { PharmacyProfile } from '@/src/types/pharmacy';

interface PharmacyProfileModuleProps {
  profile: PharmacyProfile;
  onUpdateProfile: (updated: PharmacyProfile) => void;
}

export const PharmacyProfileModule: React.FC<PharmacyProfileModuleProps> = ({
  profile,
  onUpdateProfile
}) => {
  const [form, setForm] = useState<PharmacyProfile>({ ...profile });
  const [isSaved, setIsSaved] = useState(false);

  // Password change state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState(false);
  const [passwordError, setPasswordError] = useState('');

  // Ticket Modal state
  const [showTicketModal, setShowTicketModal] = useState(false);
  const [ticketSubject, setTicketSubject] = useState('مغایرت پرداختی سهم بیمه تکمیلی');
  const [ticketMessage, setTicketMessage] = useState('');
  const [ticketSubmitted, setTicketSubmitted] = useState(false);

  const handleContractToggle = (contractId: string) => {
    const updatedContracts = form.activeContracts.map((c) =>
      c.id === contractId ? { ...c, isActive: !c.isActive } : c
    );
    setForm({ ...form, activeContracts: updatedContracts });
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile(form);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const handlePasswordChange = () => {
    setPasswordError('');
    setPasswordSuccess(false);

    if (!currentPassword.trim()) {
      setPasswordError('لطفاً رمز عبور فعلی را وارد نمایید.');
      return;
    }
    if (!newPassword || newPassword.length < 8) {
      setPasswordError('رمز عبور جدید باید حداقل شامل ۸ کاراکتر باشد.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError('رمز عبور جدید با تکرار آن مطابقت ندارد.');
      return;
    }

    // Success
    setPasswordSuccess(true);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setTimeout(() => setPasswordSuccess(false), 4000);
  };

  const handleSendTicket = (e: React.FormEvent) => {
    e.preventDefault();
    setTicketSubmitted(true);
    setTimeout(() => {
      setTicketSubmitted(false);
      setShowTicketModal(false);
      setTicketMessage('');
      alert('تیکت پشتیبانی با شماره پیگیری TCK-8812 ثبت شد و به کارشناسان مربوطه ارجاع داده شد.');
    }, 1000);
  };

  return (
    <div className="space-y-6 dir-rtl text-right font-['Vazirmatn',sans-serif]">
      
      {/* Top Banner */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-[#0F766E]" />
              <span>پروفایل و پیکربندی داروخانه</span>
            </h2>
            <span className="px-2.5 py-0.5 bg-emerald-50 text-emerald-800 rounded-full font-bold text-xs border border-emerald-200">
              پروانه رسمی فعال
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            مشخصات پروانه تاسیس، مجوزهای قانونی، ساعات کاری، تجهیزات زنجیره سرد و حساب تسویه پایا.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowTicketModal(true)}
          className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-2xs transition-colors flex items-center gap-2 shrink-0 cursor-pointer"
        >
          <MessageSquare className="w-4 h-4 text-teal-400" />
          <span>ثبت تیکت پشتیبانی مالی / فنی</span>
        </button>
      </div>

      <form onSubmit={handleSaveProfile} className="space-y-6">
        
        {/* 1. READ-ONLY OFFICIAL SECTION: Pharmacy Name, Establishment License, Medical Council ID, Pharmacist Name, and Address */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#0F766E]" />
              <span>اطلاعات رسمی و پروانه قانونی (غیرقابل ویرایش)</span>
            </h3>
            <span className="text-[11px] text-slate-500 flex items-center gap-1 font-medium">
              <Lock className="w-3.5 h-3.5 text-slate-400" />
              تأییدشده توسط سازمان غذا و دارو
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            {/* Pharmacy Name */}
            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">
                نام رسمی داروخانه
              </label>
              <input
                type="text"
                value={form.nameFa}
                disabled
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 cursor-not-allowed"
              />
            </div>

            {/* Establishment License */}
            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">
                شماره پروانه تاسیس
              </label>
              <input
                type="text"
                value={form.licenseNumber}
                disabled
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono font-bold text-slate-700 dir-ltr text-right cursor-not-allowed"
              />
            </div>

            {/* Medical Council ID */}
            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">
                کد نظام پزشکی مسئول فنی
              </label>
              <input
                type="text"
                value={form.medicalCouncilCode}
                disabled
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono font-bold text-slate-700 dir-ltr text-right cursor-not-allowed"
              />
            </div>

            {/* Pharmacist Name */}
            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">
                نام مسئول فنی / موسس
              </label>
              <input
                type="text"
                value={form.managerName}
                disabled
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 cursor-not-allowed"
              />
            </div>
          </div>

          {/* Read-only Address */}
          <div className="pt-1">
            <label className="block text-[11px] font-bold text-slate-600 mb-1">
              نشانی دقیق داروخانه و حوزه جغرافیایی
            </label>
            <input
              type="text"
              value={form.addressFa}
              disabled
              className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 cursor-not-allowed"
            />
          </div>
        </div>

        {/* 2. EDITABLE OPERATIONAL SECTION: Operating Hours, Night-shift toggle, Cold-chain equipment flag, and IBAN confirmation */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-6 space-y-5">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#0F766E]" />
              <span>پیکربندی عملیاتی و تجهیزات داروخانه</span>
            </h3>
          </div>

          {/* Operating Hours & Toggles */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">
                ساعات کاری و پذیرش نسخه
              </label>
              <input
                type="text"
                value={form.operatingHours}
                onChange={(e) => setForm({ ...form, operatingHours: e.target.value })}
                placeholder="مثال: ۸:۰۰ الی ۲۳:۰۰ یا ۲۴ ساعته"
                className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-[#0F766E]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">
                تلفن تماس بخش پذیرش آنلاین
              </label>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs font-bold text-slate-900 dir-ltr text-right focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-[#0F766E]"
              />
            </div>
          </div>

          {/* Night Shift & Cold-Chain Equipment Flags */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <label className="flex items-start gap-3 p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 cursor-pointer transition-all">
              <input
                type="checkbox"
                checked={form.isNightShift}
                onChange={(e) => setForm({ ...form, isNightShift: e.target.checked })}
                className="mt-0.5 rounded border-slate-300 text-[#0F766E] w-4 h-4"
              />
              <div>
                <span className="font-bold text-xs text-slate-900 block">
                  داروخانه شبانه‌روزی (پذیرش شیفت شب)
                </span>
                <span className="text-[11px] text-slate-500 block mt-0.5">
                  امکان دریافت و پاسخ به نسخه‌های اورژانسی در ساعات غیراداری و شبانه.
                </span>
              </div>
            </label>

            <label className="flex items-start gap-3 p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 cursor-pointer transition-all">
              <input
                type="checkbox"
                checked={form.hasColdChainCapability}
                onChange={(e) =>
                  setForm({ ...form, hasColdChainCapability: e.target.checked })
                }
                className="mt-0.5 rounded border-slate-300 text-[#0F766E] w-4 h-4"
              />
              <div>
                <span className="font-bold text-xs text-slate-900 flex items-center gap-1.5">
                  <Snowflake className="w-3.5 h-3.5 text-sky-600" />
                  تجهیزات فعال زنجیره سرد (یخچال ۲ تا ۸ درجه سانتی‌گراد)
                </span>
                <span className="text-[11px] text-slate-500 block mt-0.5">
                  دارای دیتالاگر دما، کیسه ژل یخ و عایق مناسب جهت ارسال داروهای حسّاس به حرارت.
                </span>
              </div>
            </label>
          </div>

          {/* IBAN Confirmation & Settlement Account */}
          <div className="pt-2">
            <h4 className="text-xs font-bold text-slate-900 mb-3 flex items-center gap-1.5">
              <CreditCard className="w-4 h-4 text-[#0F766E]" />
              <span>تأییدیه شماره شبا (IBAN) جهت تسویه‌حساب‌های بانکی پایا</span>
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="md:col-span-2">
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  شماره شبا (IBAN)
                </label>
                <input
                  type="text"
                  value={form.iban}
                  onChange={(e) => setForm({ ...form, iban: e.target.value })}
                  placeholder="IR..."
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs font-mono font-bold text-slate-900 dir-ltr text-right focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-[#0F766E]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  نام بانک عامل
                </label>
                <input
                  type="text"
                  value={form.bankName}
                  onChange={(e) => setForm({ ...form, bankName: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-[#0F766E]"
                />
              </div>
            </div>
          </div>

          {/* Insurance Contracts Management */}
          <div className="pt-2">
            <h4 className="text-xs font-bold text-slate-900 mb-2 flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-[#0F766E]" />
              <span>وضعیت قراردادهای برخط بیمه‌های پایه و تکمیلی</span>
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {form.activeContracts.map((contract) => (
                <div
                  key={contract.id}
                  className={`p-3 rounded-xl border flex items-center justify-between transition-all ${
                    contract.isActive
                      ? 'bg-teal-50/40 border-teal-200 text-slate-900'
                      : 'bg-slate-50 border-slate-200 text-slate-500'
                  }`}
                >
                  <div>
                    <span className="font-bold text-xs block">{contract.nameFa}</span>
                    <span className="text-[10px] text-slate-400 font-mono block mt-0.5">
                      کد شناسایی قرارداد: {contract.contractCode}
                    </span>
                  </div>

                  <label className="flex items-center gap-2 cursor-pointer shrink-0">
                    <input
                      type="checkbox"
                      checked={contract.isActive}
                      onChange={() => handleContractToggle(contract.id)}
                      className="rounded border-slate-300 text-[#0F766E] w-4 h-4"
                    />
                    <span className="text-xs font-bold">
                      {contract.isActive ? 'پذیرش فعال' : 'غیرفعال'}
                    </span>
                  </label>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 3. SECURITY & PASSWORD CHANGE (ماژول امنیت و تغییر رمز عبور) */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
              <KeyRound className="w-4 h-4 text-[#0F766E]" />
              <span>امنیت و تغییر رمز عبور (Security & Credentials)</span>
            </h3>
            <span className="text-[11px] text-slate-500 font-medium">
              الزام حداقل ۸ کاراکتر شامل حروف و اعداد
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">
                رمز عبور فعلی
              </label>
              <input
                type="password"
                placeholder="••••••••"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-[#0F766E]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">
                رمز عبور جدید
              </label>
              <input
                type="password"
                placeholder="••••••••"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-[#0F766E]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">
                تکرار رمز عبور جدید
              </label>
              <input
                type="password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-[#0F766E]"
              />
            </div>
          </div>

          {passwordError && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-xs font-bold flex items-center gap-2">
              <span>{passwordError}</span>
            </div>
          )}

          {passwordSuccess && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-bold flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>رمز عبور مسئول فنی با موفقیت به‌روزرسانی شد.</span>
            </div>
          )}

          <div className="flex justify-end pt-1">
            <button
              type="button"
              onClick={handlePasswordChange}
              className="px-5 py-2.5 bg-[#0F766E] hover:bg-teal-800 text-white font-bold text-xs rounded-xl shadow-2xs transition-all flex items-center gap-2 cursor-pointer"
            >
              <KeyRound className="w-4 h-4" />
              <span>به‌روزرسانی رمز عبور</span>
            </button>
          </div>
        </div>

        {/* Save Changes CTA Button */}
        <div className="flex items-center justify-between pt-2">
          {isSaved && (
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3.5 py-2 rounded-xl border border-emerald-200 flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-emerald-600" />
              تغییرات با موفقیت ذخیره شد
            </span>
          )}

          <button
            type="submit"
            className="px-6 py-2.5 bg-[#0F766E] hover:bg-teal-800 text-white font-bold text-xs rounded-xl shadow-2xs transition-all flex items-center gap-2 mr-auto cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>ذخیره تغییرات</span>
          </button>
        </div>

      </form>

      {/* Support Ticket Modal */}
      {showTicketModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-slate-200 p-6 space-y-4">
            <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-[#0F766E]" />
              <span>ثبت تیکت به پشتیبانی مرکزی</span>
            </h3>

            <form onSubmit={handleSendTicket} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  موضوع تیکت
                </label>
                <select
                  value={ticketSubject}
                  onChange={(e) => setTicketSubject(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold"
                >
                  <option value="مغایرت پرداختی سهم بیمه تکمیلی">مغایرت پرداختی سهم بیمه تکمیلی</option>
                  <option value="استعلام کد نظام پزشکی">استعلام کد نظام پزشکی و لایسنس</option>
                  <option value="خطای سیستم تحویل پیک">خطای سیستم تحویل پیک و کد امنیتی</option>
                  <option value="درخواست تغییر شماره شبا">درخواست تغییر شماره شبا</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  شرح درخواست / مسئله
                </label>
                <textarea
                  rows={4}
                  required
                  value={ticketMessage}
                  onChange={(e) => setTicketMessage(e.target.value)}
                  placeholder="لطفاً شماره نسخه و توضیحات دقیق را وارد فرمایید..."
                  className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-xs"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowTicketModal(false)}
                  className="px-4 py-2 text-xs text-slate-600 font-semibold"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  disabled={ticketSubmitted}
                  className="px-5 py-2 bg-[#0F766E] text-white font-bold text-xs rounded-xl shadow-xs"
                >
                  {ticketSubmitted ? 'در حال ارسال...' : 'ارسال تیکت'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
