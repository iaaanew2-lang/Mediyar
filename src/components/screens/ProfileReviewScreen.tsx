import React from 'react';
import { CheckCircle2, User, IdCard, Calendar, Users, Shield, HeartPulse, ArrowLeft, Lock, ShieldCheck, Phone } from 'lucide-react';
import { UserProfileData } from '../../types';

interface ProfileReviewScreenProps {
  userProfile: UserProfileData;
  onEnterDashboard: () => void;
}

export const ProfileReviewScreen: React.FC<ProfileReviewScreenProps> = ({
  userProfile,
  onEnterDashboard,
}) => {
  return (
    <div id="profile-review-screen" className="flex flex-col justify-between h-full space-y-6">
      {/* Success Badge Header */}
      <div className="flex flex-col items-center text-center">
        <div className="w-16 h-16 bg-teal-50 rounded-2xl border border-teal-200/80 flex items-center justify-center mb-3 text-[#0F766E] shadow-xs">
          <CheckCircle2 className="w-9 h-9 text-[#0F766E]" />
        </div>
        <h2 className="text-xl font-extrabold text-slate-900 mb-1">
          احراز هویت و تأیید پرونده بیمار
        </h2>
        <p className="text-slate-500 text-xs leading-relaxed max-w-xs">
          اطلاعات هویتی و بیمه‌ای شما از سامانه استعلام وزارت بهداشت و سپاس دریافت گردید.
        </p>
      </div>

      {/* Read-Only Profile Card Group */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-2xs space-y-3">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
          <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
            <User className="w-4 h-4 text-[#0F766E]" />
            مشخصات عمومی پرونده پزشکی
          </span>
          <span className="text-[10px] bg-teal-100 text-teal-800 px-2 py-0.5 rounded-full font-bold flex items-center gap-0.5">
            <ShieldCheck className="w-3 h-3 text-[#0F766E]" />
            استعلام آنلاین
          </span>
        </div>

        {/* 2-column info grid */}
        <div className="grid grid-cols-2 gap-2.5">
          <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100/80">
            <span className="text-[10px] text-slate-400 font-bold block mb-0.5">نام و نام خانوادگی</span>
            <span className="text-xs font-bold text-slate-800">{userProfile.fullName}</span>
          </div>

          <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100/80">
            <span className="text-[10px] text-slate-400 font-bold block mb-0.5">کد ملی (۱۰ رقمی)</span>
            <span className="text-xs font-bold text-slate-800 font-mono dir-ltr text-right">{userProfile.nationalId}</span>
          </div>

          <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100/80">
            <span className="text-[10px] text-slate-400 font-bold block mb-0.5">شماره همراه</span>
            <span className="text-xs font-bold text-slate-800 font-mono dir-ltr text-right">{userProfile.mobile}</span>
          </div>

          <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100/80">
            <span className="text-[10px] text-slate-400 font-bold block mb-0.5">تاریخ تولد / جنسیت</span>
            <span className="text-xs font-bold text-slate-800">{userProfile.birthDate} ({userProfile.gender})</span>
          </div>
        </div>

        {/* Insurance details */}
        <div className="p-3 bg-slate-50 rounded-xl border border-slate-100/80 space-y-1">
          <span className="text-[10px] text-slate-400 font-bold block">پوشش بیمه‌ای استعلام‌شده</span>
          <div className="flex justify-between items-center pt-0.5">
            <span className="text-xs font-bold text-slate-800">
              {userProfile.baseInsurance}
            </span>
            <span className="text-[10px] bg-teal-50 border border-teal-200 text-[#0F766E] px-2 py-0.5 rounded font-bold">
              {userProfile.complementaryInsurance}
            </span>
          </div>
        </div>

        {/* Special patient status */}
        <div className="p-3 bg-teal-50/70 border border-teal-200 rounded-xl space-y-1">
          <span className="text-[10px] text-[#0F766E] font-extrabold flex items-center gap-1">
            <HeartPulse className="w-3.5 h-3.5" />
            وضعیت پرونده بیماران خاص
          </span>
          <span className="text-xs font-bold text-[#0F766E] block">
            {userProfile.specialPatientStatus}
          </span>
        </div>
      </div>

      {/* Primary CTA */}
      <div className="space-y-2 pt-1">
        <button
          id="btn-enter-dashboard"
          type="button"
          onClick={onEnterDashboard}
          className="w-full bg-[#0F766E] hover:bg-[#115E59] text-white font-bold py-3.5 rounded-xl shadow-lg shadow-teal-700/20 flex items-center justify-center gap-2 transition-all cursor-pointer text-sm"
        >
          <span>ورود به داشبورد برنامه</span>
          <ArrowLeft className="w-5 h-5" />
        </button>

        <div className="flex justify-center gap-6 text-[11px] text-slate-400 font-medium pt-2 border-t border-slate-100">
          <span className="flex items-center gap-1">
            <Lock className="w-3 h-3 text-slate-400" />
            اتصال امن به سپاس
          </span>
          <span className="flex items-center gap-1">
            <Shield className="w-3 h-3 text-slate-400" />
            اطلاعات محرمانه پرونده
          </span>
        </div>
      </div>
    </div>
  );
};

