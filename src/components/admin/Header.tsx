import React from 'react';
import { Search, Radio, Bell, Shield, UserCheck, Calendar, ChevronLeft, CheckCircle2 } from 'lucide-react';
import { AuthenticatedUser, SupportNavTab, AdminNavTab } from '../../types/fsd';

interface HeaderProps {
  currentUser: AuthenticatedUser;
  activeSupportTab: SupportNavTab;
  activeAdminTab: AdminNavTab;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onOpenEventDrawer: () => void;
  emittedEventsCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentUser,
  activeSupportTab,
  activeAdminTab,
  searchQuery,
  setSearchQuery,
  onOpenEventDrawer,
  emittedEventsCount
}) => {
  const isSupport = currentUser.role === 'SUPPORT_AGENT';

  const getBreadcrumb = () => {
    if (isSupport) {
      switch (activeSupportTab) {
        case 'SUPPORT_DASHBOARD':
          return { parent: 'مرکز پشتیبانی', current: 'داشبورد عملیات زنده' };
        case 'EXCEPTIONS_CANCELLATIONS':
          return { parent: 'استثنائات', current: 'لغو سفارش و عودت وجه' };
        case 'RETURNS_DISPUTES':
          return { parent: 'مرجوعی', current: 'رسیدگی به شکایات و استرداد ۳ ساعته' };
        case 'UNIFIED_TICKETS':
          return { parent: 'پشتیبانی', current: 'مرکز تیکتینگ یکپارچه' };
        default:
          return { parent: 'مرکز پشتیبانی', current: 'داشبورد عملیات' };
      }
    } else {
      switch (activeAdminTab) {
        case 'ADMIN_PIPELINE':
          return { parent: 'مرکز مدیریت', current: 'نمای کلان و پایش جریان' };
        case 'PHARMACY_VERIFICATION':
          return { parent: 'داروخانه‌ها', current: 'احراز صلاحیت و تأیید پروانه' };
        case 'INSURANCE_EXPERTS':
          return { parent: 'کارشناسان', current: 'مدیریت حساب‌های سازمانی بیمه' };
        case 'INSURANCE_HEALTH':
          return { parent: 'زیرساخت', current: 'پایش سلامت و اتصال سرورهای بیمه' };
        case 'SYSTEM_CONFIG':
          return { parent: 'تنظیمات', current: 'تنظیمات و پارامترهای کلان' };
        case 'GLOBAL_AUDIT_TRAIL':
          return { parent: 'ممیزی', current: 'ردپای سراسری رویدادها' };
        default:
          return { parent: 'مرکز مدیریت', current: 'نمای کلان' };
      }
    }
  };

  const breadcrumb = getBreadcrumb();

  return (
    <header className="h-16 bg-white border-b border-[#E2E8F0] px-6 flex items-center justify-between shrink-0 z-10 dir-rtl font-['Vazirmatn',sans-serif]">
      {/* Right: Screen Title & Breadcrumb */}
      <div className="flex items-center gap-2 text-xs">
        <span className="text-slate-400 font-medium">{breadcrumb.parent}</span>
        <ChevronLeft className="w-3.5 h-3.5 text-slate-400" />
        <h1 className="font-bold text-slate-800 text-sm">{breadcrumb.current}</h1>
      </div>

      {/* Left: Server Live Status Widget + Search + Live Events + Date/Time + Notifications */}
      <div className="flex items-center gap-3">
        {/* Search Bar */}
        <div className="relative w-52 lg:w-64">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="جستجوی سفارش، کد نسخه..."
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-3 pr-9 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600 transition-all font-sans"
          />
          <Search className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-2.5 pointer-events-none" />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute left-2.5 top-2 text-[10px] text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              پاک‌کردن
            </button>
          )}
        </div>

        {/* Server Status Live Widget */}
        <div className="hidden xl:flex items-center gap-1.5 text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl text-xs font-semibold shadow-2xs">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>پایش زنده سرورها: پایدار</span>
        </div>

        {/* Live Event Stream Button */}
        <button
          type="button"
          onClick={onOpenEventDrawer}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 text-xs font-bold transition-colors cursor-pointer shadow-2xs"
          title="مشاهده جریان رویدادهای زنده مدیار"
        >
          <Radio className="w-3.5 h-3.5 text-teal-600 animate-pulse" />
          <span className="hidden sm:inline">رویدادها</span>
          <span className="text-[10px] font-mono px-1.5 py-0.2 rounded-md bg-teal-200 text-teal-900 font-bold">
            {emittedEventsCount}
          </span>
        </button>

        <div className="h-5 w-px bg-slate-200 hidden lg:block"></div>

        {/* Live Persian Date & Time */}
        <div className="hidden lg:flex items-center gap-1.5 text-xs text-slate-500 font-medium bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl">
          <Calendar className="w-3.5 h-3.5 text-teal-700" />
          <span>یکشنبه ۱۹ مرداد ۱۴۰۵ - ۱۰:۴۵</span>
        </div>

        <div className="h-5 w-px bg-slate-200"></div>

        {/* Notification Bell */}
        <div className="w-8 h-8 rounded-xl border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 cursor-pointer relative shadow-2xs bg-white">
          <Bell className="w-4 h-4" />
          <span className="w-2 h-2 rounded-full bg-rose-500 absolute top-1.5 right-1.5 ring-2 ring-white" />
        </div>
      </div>
    </header>
  );
};
