import React from 'react';
import { 
  UserCheck, 
  ShieldCheck, 
  Building2, 
  Mail, 
  Award, 
  Clock, 
  Lock, 
  CheckCircle2, 
  FileText,
  Activity
} from 'lucide-react';
import { ExpertUser } from '../../../types/insurance';
import { formatRial, formatToman, toFarsiDigits } from '../../../lib/insuranceFormatters';

interface ExpertProfileViewProps {
  currentExpert: ExpertUser;
}

export const ExpertProfileView: React.FC<ExpertProfileViewProps> = ({ currentExpert }) => {
  return (
    <div id="expert-profile-wrapper" className="space-y-6 dir-rtl font-['Vazirmatn']">
      
      {/* Header Banner */}
      <div className="bg-white p-6 rounded-xl border border-[#E2E8F0] shadow-xs flex flex-col md:flex-row items-center gap-6">
        <div className="w-16 h-16 rounded-xl bg-[#0F766E] text-white flex items-center justify-center text-xl font-bold shrink-0">
          {currentExpert.fullName.split(' ')[0][0]}
          {currentExpert.fullName.split(' ')[1]?.[0] || ''}
        </div>

        <div className="space-y-1 text-center md:text-right flex-1">
          <div className="flex items-center justify-center md:justify-start gap-2">
            <h1 className="text-lg font-bold text-[#1E293B]">{currentExpert.fullName}</h1>
            <span className="bg-[#F1F5F9] text-[#64748B] border border-[#E2E8F0] px-2.5 py-0.5 rounded-md text-xs font-semibold">
              {currentExpert.expertCode}
            </span>
          </div>
          <p className="text-xs text-[#0F766E] font-medium">{currentExpert.title}</p>
          <p className="text-xs text-[#64748B] flex items-center justify-center md:justify-start gap-1.5 pt-1">
            <Building2 className="w-3.5 h-3.5 text-[#0F766E]" />
            <span>{currentExpert.organization}</span>
          </p>
        </div>

        <div className="bg-[#F8FAFC] border border-[#E2E8F0] p-4 rounded-xl text-center shrink-0">
          <div className="text-[11px] text-[#64748B]">اعتبار امضای دیجیتال بیمه‌ای</div>
          <div className="text-xs font-bold text-emerald-700 mt-1 flex items-center gap-1">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>فعال و معتبر تا ۱۴۰۶/۰۵/۰۱</span>
          </div>
        </div>
      </div>

      {/* Grid Details */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Card 1: Expert Info */}
        <div className="bg-white p-5 rounded-xl border border-[#E2E8F0] shadow-xs space-y-4">
          <h3 className="font-bold text-[#1E293B] text-sm flex items-center gap-2 pb-2 border-b border-[#E2E8F0]">
            <UserCheck className="w-4 h-4 text-[#0F766E]" />
            <span>اطلاعات پروانه‌ای و سازمانی</span>
          </h3>

          <div className="space-y-3 text-xs">
            <div>
              <span className="text-[#64748B] block text-[10px]">کد نظام کارشناسی / کد پروانه:</span>
              <span className="font-mono font-bold text-slate-800 text-sm">{currentExpert.expertCode}</span>
            </div>

            <div>
              <span className="text-[#64748B] block text-[10px]">سازمان بیمه‌گر متبوع:</span>
              <span className="font-bold text-slate-800">{currentExpert.organization}</span>
            </div>

            <div>
              <span className="text-[#64748B] block text-[10px]">پست سازمانی:</span>
              <span className="font-semibold text-slate-800">{currentExpert.title}</span>
            </div>

            <div>
              <span className="text-[#64748B] block text-[10px]">پست الکترونیک رسمی:</span>
              <span className="font-mono text-slate-800">{currentExpert.email}</span>
            </div>
          </div>
        </div>

        {/* Card 2: Performance Metrics */}
        <div className="bg-white p-5 rounded-xl border border-[#E2E8F0] shadow-xs space-y-4">
          <h3 className="font-bold text-[#1E293B] text-sm flex items-center gap-2 pb-2 border-b border-[#E2E8F0]">
            <Activity className="w-4 h-4 text-[#0F766E]" />
            <span>کارکرد و عملکرد ارزیابی</span>
          </h3>

          <div className="space-y-4 text-xs">
            <div className="p-3 bg-[#F8FAFC] rounded-lg border border-[#E2E8F0] flex items-center justify-between">
              <span className="text-[#64748B] font-medium">پرونده‌های بررسی‌شده امروز:</span>
              <span className="font-mono font-bold text-[#0F766E] text-base">{toFarsiDigits(currentExpert.reviewedTodayCount)} پرونده</span>
            </div>

            <div className="p-3 bg-[#F8FAFC] rounded-lg border border-[#E2E8F0] flex items-center justify-between">
              <span className="text-[#64748B] font-medium">مبلغ کل تاییدشده ماه:</span>
              <span className="font-mono font-bold text-slate-900 text-xs">{formatToman(currentExpert.approvedAmountMonth)}</span>
            </div>

            <div className="p-3 bg-[#F8FAFC] rounded-lg border border-[#E2E8F0] flex items-center justify-between">
              <span className="text-[#64748B] font-medium">میانگین زمان بررسی هر نسخه:</span>
              <span className="font-mono font-bold text-slate-800">۱.۸ دقیقه</span>
            </div>
          </div>
        </div>

        {/* Card 3: Security & Session Settings */}
        <div className="bg-white p-5 rounded-xl border border-[#E2E8F0] shadow-xs space-y-4">
          <h3 className="font-bold text-[#1E293B] text-sm flex items-center gap-2 pb-2 border-b border-[#E2E8F0]">
            <Lock className="w-4 h-4 text-[#0F766E]" />
            <span>تنظیمات امنیت و نشست‌های فعال</span>
          </h3>

          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between p-2 bg-emerald-50 text-emerald-900 rounded-lg text-xs font-bold border border-emerald-200">
              <span>تایید دو مرحله‌ای (2FA):</span>
              <span className="bg-emerald-600 text-white px-2 py-0.5 rounded-md text-[10px]">فعال</span>
            </div>

            <div className="space-y-1 pt-1">
              <span className="text-[#64748B] font-medium block">نشست فعال در سامانه:</span>
              <div className="text-[11px] text-slate-600 bg-[#F8FAFC] p-2 rounded-lg border border-[#E2E8F0] font-mono">
                Cloud Run / IP: 188.136.21.90 (تهران - ایران)
              </div>
            </div>

            <div className="text-[10px] text-[#64748B] pt-2 border-t border-[#E2E8F0]">
              حساب کاربری توسط ادمین ارشد تخصیص یافته است. جهت تغییر رمز عبور با پشتیبانی سیستم تماس بگیرید.
            </div>
          </div>
        </div>

      </div>


    </div>
  );
};
