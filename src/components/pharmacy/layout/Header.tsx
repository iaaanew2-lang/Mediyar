import React from 'react';
import {
  Bell,
  Calendar,
  AlertTriangle,
  ChevronLeft
} from 'lucide-react';
import { PharmacyProfile, SystemNotification } from '@/src/types/pharmacy';

interface HeaderProps {
  isPharmacyOpen: boolean;
  setIsPharmacyOpen: (open: boolean) => void;
  profile: PharmacyProfile;
  notifications: SystemNotification[];
  onOpenNotifications: () => void;
  activeTab?: string;
}

export const Header: React.FC<HeaderProps> = ({
  isPharmacyOpen,
  setIsPharmacyOpen,
  profile,
  notifications,
  onOpenNotifications,
  activeTab = 'dashboard'
}) => {
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const getBreadcrumb = () => {
    switch (activeTab) {
      case 'dashboard':
        return { parent: 'پنل داروخانه', current: 'داشبورد عملیات' };
      case 'new-requests':
        return { parent: 'نسخه‌های دریافتی', current: 'درخواست‌های ورودی جهت قیمت‌گذاری' };
      case 'fulfillment':
        return { parent: 'زنجیره تحویل', current: 'آماده‌سازی و تحویل به سفیر' };
      case 'finance':
        return { parent: 'گزارش‌های مالی و تسویه', current: 'ریز تراکنش‌ها و مطالبات بیمه' };
      case 'profile':
        return { parent: 'تنظیمات داروخانه', current: 'مشخصات پروانه و اطلاعات مسئول فنی' };
      default:
        return { parent: 'پنل داروخانه', current: 'داشبورد عملیات' };
    }
  };

  const breadcrumb = getBreadcrumb();

  return (
    <header className="h-16 bg-white border-b border-[#E2E8F0] fixed top-0 right-64 left-0 z-20 px-6 flex items-center justify-between shadow-xs dir-rtl font-['Vazirmatn',sans-serif]">
      
      {/* Right Area: Screen Title & Breadcrumb */}
      <div className="flex items-center gap-2 text-xs">
        <span className="text-slate-400 font-medium">{breadcrumb.parent}</span>
        <ChevronLeft className="w-3.5 h-3.5 text-slate-400" />
        <h1 className="font-bold text-slate-800 text-sm">{breadcrumb.current}</h1>
      </div>

      {/* Left Area: Pharmacy Open/Close Switch + Live Date & Time + Notifications */}
      <div className="flex items-center gap-3">
        {/* Toggle Pharmacy Open/Closed Switch */}
        <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 shadow-2xs">
          <button
            type="button"
            onClick={() => setIsPharmacyOpen(true)}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              isPharmacyOpen
                ? 'bg-emerald-600 text-white shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${isPharmacyOpen ? 'bg-emerald-200 animate-pulse' : 'bg-slate-400'}`}></span>
            <span>داروخانه باز است</span>
          </button>

          <button
            type="button"
            onClick={() => setIsPharmacyOpen(false)}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              !isPharmacyOpen
                ? 'bg-rose-600 text-white shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${!isPharmacyOpen ? 'bg-rose-200' : 'bg-slate-400'}`}></span>
            <span>بسته</span>
          </button>
        </div>

        {!isPharmacyOpen && (
          <div className="hidden lg:flex items-center gap-1 px-2.5 py-1 bg-amber-50 text-amber-900 rounded-lg border border-amber-200 text-xs font-semibold">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
            <span>پذیرش نسخه متوقف</span>
          </div>
        )}

        <div className="h-5 w-px bg-slate-200 hidden md:block"></div>

        {/* Live Persian Date & Time */}
        <div className="hidden md:flex items-center gap-1.5 text-xs text-slate-500 font-medium bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl">
          <Calendar className="w-3.5 h-3.5 text-teal-700" />
          <span>یکشنبه ۱۹ مرداد ۱۴۰۵ - ۱۰:۴۵</span>
        </div>

        <div className="h-5 w-px bg-slate-200"></div>

        {/* Notification Bell */}
        <button
          type="button"
          onClick={onOpenNotifications}
          className="relative p-2 text-slate-600 hover:text-teal-800 hover:bg-slate-100 rounded-xl transition-colors border border-slate-200 bg-white cursor-pointer shadow-2xs"
          title="اعلان‌های سیستم"
        >
          <Bell className="w-4 h-4" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-600 text-white text-[10px] font-extrabold rounded-full flex items-center justify-center border-2 border-white shadow-2xs">
              {unreadCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
};
