import React from 'react';
import {
  LayoutDashboard,
  FileText,
  PackageCheck,
  Receipt,
  Building2,
  ShieldCheck,
  LogOut,
  UserCheck
} from 'lucide-react';
import { PharmacyProfile } from '@/src/types/pharmacy';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  profile: PharmacyProfile;
  pendingRequestsCount: number;
  preparingCount: number;
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  profile,
  pendingRequestsCount,
  preparingCount,
  onLogout
}) => {
  const navItems = [
    {
      id: 'dashboard',
      label: 'داشبورد اصلی',
      icon: LayoutDashboard,
      badge: null,
    },
    {
      id: 'new-requests',
      label: 'درخواست‌های ورودی',
      icon: FileText,
      badge: pendingRequestsCount > 0 ? pendingRequestsCount : null,
      badgeColor: 'bg-amber-400 text-teal-950',
    },
    {
      id: 'fulfillment',
      label: 'آماده‌سازی و تحویل',
      icon: PackageCheck,
      badge: preparingCount > 0 ? preparingCount : null,
      badgeColor: 'bg-teal-300 text-teal-950',
    },
    {
      id: 'finance',
      label: 'گزارش‌های مالی و تسویه',
      icon: Receipt,
      badge: null,
    },
    {
      id: 'profile',
      label: 'پروفایل داروخانه',
      icon: Building2,
      badge: null,
    },
  ];

  return (
    <aside className="w-64 bg-[#0F766E] text-white flex flex-col h-screen fixed right-0 top-0 z-30 border-l border-teal-800/80 shadow-lg select-none dir-rtl font-['Vazirmatn',sans-serif]">
      
      {/* Top Branding Section */}
      <div className="p-4 border-b border-teal-800/80 space-y-3 shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-teal-800/90 border border-teal-500/40 flex items-center justify-center text-teal-200 shadow-inner shrink-0">
            <ShieldCheck className="w-5 h-5 text-teal-200" />
          </div>
          <div className="min-w-0">
            <h1 className="font-extrabold text-white text-base tracking-tight leading-none">
              مدیار
            </h1>
            <p className="text-[11px] text-teal-200/90 font-medium mt-0.5">
              پنل اختصاصی داروخانه
            </p>
          </div>
        </div>

        {/* Active Pharmacy Badge */}
        <div className="bg-teal-900/60 border border-teal-600/30 px-3 py-2 rounded-xl text-xs font-semibold text-teal-100 flex items-center justify-between shadow-2xs">
          <span className="truncate">{profile.nameFa || 'داروخانه شبانه‌روزی دکتر صادقی'}</span>
          <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0 shadow-2xs"></span>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 px-3 space-y-1 overflow-y-auto py-4">
        <div className="text-[10px] font-semibold text-teal-300/60 px-3 pb-2 uppercase tracking-wider">
          منوی عملیاتی داروخانه
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all group cursor-pointer relative ${
                isActive
                  ? 'bg-white text-[#0F766E] shadow-sm font-extrabold'
                  : 'text-teal-100/80 hover:bg-teal-800/50 hover:text-white'
              }`}
            >
              {/* Active Indicator Bar on Right side */}
              {isActive && (
                <span className="absolute right-0 top-2 bottom-2 w-1 bg-[#0D9488] rounded-l-full" />
              )}
              <div className="flex items-center gap-2.5">
                <Icon
                  className={`w-4 h-4 transition-colors ${
                    isActive ? 'text-[#0F766E]' : 'text-teal-300/80 group-hover:text-white'
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </div>
              {item.badge !== null && item.badge !== undefined && (
                <span
                  className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold ${
                    isActive
                      ? 'bg-teal-100 text-[#0F766E]'
                      : item.badgeColor || 'bg-teal-900 text-teal-100 border border-teal-700/60'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom Profile Pill */}
      <div className="p-3 border-t border-teal-800/80 bg-teal-950/40 shrink-0">
        <div className="flex items-center justify-between bg-teal-900/70 p-2.5 rounded-xl border border-teal-700/50 shadow-2xs">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-teal-800 text-teal-100 flex items-center justify-center shrink-0 border border-teal-600/40">
              <UserCheck className="w-4 h-4 text-teal-200" />
            </div>
            <div className="min-w-0 text-right">
              <div className="text-xs font-bold text-white truncate">
                {profile.managerName || 'دکتر محمدحسین صادقی'}
              </div>
              <div className="text-[10px] text-teal-300/80 truncate">
                مسئول فنی: {profile.licenseNumber || 'P-984210'}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onLogout}
            title="خروج از حساب کاربری داروخانه"
            className="p-1.5 rounded-lg text-teal-300 hover:text-white hover:bg-rose-600/80 transition-colors shrink-0 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
};
