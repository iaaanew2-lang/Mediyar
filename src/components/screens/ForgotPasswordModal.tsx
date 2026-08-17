import React, { useState } from 'react';
import { KeyRound, ArrowRight, CheckCircle2, IdCard, Smartphone, X } from 'lucide-react';

interface ForgotPasswordModalProps {
  onClose: () => void;
  onSendResetCode: (nationalId: string, mobile: string) => void;
}

export const ForgotPasswordModal: React.FC<ForgotPasswordModalProps> = ({
  onClose,
  onSendResetCode,
}) => {
  const [nationalId, setNationalId] = useState<string>('0012345678');
  const [mobile, setMobile] = useState<string>('09123456789');
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      onSendResetCode(nationalId, mobile);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 relative text-right space-y-4">
        <button
          onClick={onClose}
          className="absolute top-4 left-4 text-slate-400 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center text-[#0F766E]">
            <KeyRound className="w-5 h-5 text-[#0F766E]" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-800">بازیابی رمز عبور</h3>
            <p className="text-xs text-slate-500">کد ملی و شماره همراه ثبت‌شده را وارد کنید</p>
          </div>
        </div>

        {!isSubmitted ? (
          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1.5">
                <IdCard className="w-4 h-4 text-[#0F766E]" />
                <span>کد ملی</span>
              </label>
              <input
                type="text"
                maxLength={10}
                value={nationalId}
                onChange={(e) => setNationalId(e.target.value.replace(/\D/g, ''))}
                placeholder="۰۰۱۲۳۴۵۶۷۸"
                dir="ltr"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:border-[#0F766E]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1.5">
                <Smartphone className="w-4 h-4 text-[#0F766E]" />
                <span>شماره همراه</span>
              </label>
              <input
                type="text"
                maxLength={11}
                value={mobile}
                onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
                placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                dir="ltr"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:border-[#0F766E]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#0F766E] hover:bg-[#115E59] text-white font-bold rounded-xl shadow-md transition-colors text-xs flex items-center justify-center gap-2 cursor-pointer mt-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>ارسال کد بازیابی به شماره همراه</span>
            </button>
          </form>
        ) : (
          <div className="text-center py-4 space-y-2">
            <div className="w-8 h-8 border-2 border-[#0F766E] border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-xs font-bold text-slate-800">در حال انتقال به احراز هویت پیامکی...</p>
          </div>
        )}
      </div>
    </div>
  );
};
