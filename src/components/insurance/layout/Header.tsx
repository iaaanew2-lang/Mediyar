import React from 'react';
import { 
  Bell, 
  Calendar, 
  CheckCircle2, 
  ChevronLeft,
  Building2
} from 'lucide-react';
import { ExpertUser, NotificationItem } from '../../../types/insurance';

interface HeaderProps {
  currentExpert: ExpertUser;
  organizations: string[];
  selectedOrganization: string;
  onOrganizationChange: (org: string) => void;
  notifications: NotificationItem[];
  onOpenNotifications: () => void;
  unreadNotificationCount: number;
  activeTab?: string;
}

export const Header: React.FC<HeaderProps> = ({
  currentExpert,
  notifications,
  onOpenNotifications,
  unreadNotificationCount,
  activeTab = 'dashboard'
}) => {
  const getBreadcrumb = () => {
    switch (activeTab) {
      case 'dashboard':
        return { parent: 'پرتال بیمه', current: 'داشبورد کارشناسی و آمار' };
      case 'claims':
        return { parent: 'کارتابل اسناد', current: 'درخواست‌های تایید پوشش بیمه‌ای' };
      case 'settlement':
        return { parent: 'تسویه‌حساب', current: 'گزارش مطالبات داروخانه‌ها و پایا' };
      case 'servers':
        return { parent: 'زیرساخت', current: 'پایش سلامت وب‌سرویس‌ها و سپاس' };
      case 'tickets':
        return { parent: 'پشتیبانی', current: 'تیکت‌های ارتباط با داروخانه‌ها' };
      case 'profile':
        return { parent: 'کاربران', current: 'مشخصات کارشناس ارزیاب' };
      default:
        return { parent: 'پرتال بیمه', current: 'داشبورد کارشناسی' };
    }
  };

  const breadcrumb = getBreadcrumb();

  return (
    <header id="main-header" className="h-16 bg-white border-b border-[#E2E8F0] sticky top-0 z-20 shadow-xs px-6 flex items-center justify-between dir-rtl font-['Vazirmatn']">
      
      {/* Right Side: Screen Title & Breadcrumb */}
      <div className="flex items-center gap-2 text-xs">
        <span className="text-slate-400 font-medium">{breadcrumb.parent}</span>
        <ChevronLeft className="w-3.5 h-3.5 text-slate-400" />
        <h1 className="font-bold text-slate-800 text-sm">{breadcrumb.current}</h1>
      </div>

      {/* Left Side: Organization Status, Live Date & Notifications */}
      <div className="flex items-center gap-3">
        {/* Organization / Online Status Badge */}
        <div id="system-status-badge" className="hidden sm:flex items-center gap-1.5 text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl text-xs font-semibold shadow-2xs">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="truncate">{currentExpert.organization}</span>
          <span className="text-emerald-300 mx-0.5">|</span>
          <span className="text-emerald-700 text-[11px] font-bold">برخط (سپاس)</span>
        </div>

        <div className="h-5 w-px bg-slate-200 hidden lg:block"></div>

        {/* Jalali Date & Time Display */}
        <div id="system-date-badge" className="hidden lg:flex items-center gap-1.5 text-slate-500 text-xs font-medium bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200">
          <Calendar className="w-3.5 h-3.5 text-teal-700" />
          <span>یکشنبه ۱۹ مرداد ۱۴۰۵ - ۱۰:۴۵</span>
        </div>

        <div className="h-5 w-px bg-slate-200"></div>

        {/* Notification Bell Button */}
        <button
          id="notifications-button"
          type="button"
          onClick={onOpenNotifications}
          className="relative p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors border border-slate-200 bg-white cursor-pointer shadow-2xs"
          title="اعلان‌ها و هشدارهای سیستم"
        >
          <Bell className="w-4 h-4" />
          {unreadNotificationCount > 0 && (
            <span id="unread-badge" className="absolute -top-1 -right-1 bg-rose-600 text-white text-[10px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center border-2 border-white shadow-2xs">
              {unreadNotificationCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
};
