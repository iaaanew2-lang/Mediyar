import React from 'react';
import { 
  LayoutDashboard, 
  FileText, 
  Receipt, 
  LifeBuoy, 
  UserCheck, 
  ShieldCheck,
  Building2,
  Activity,
  LogOut
} from 'lucide-react';
import { ExpertUser } from '../../../types/insurance';

export type ActiveTab = 'dashboard' | 'claims' | 'settlement' | 'servers' | 'tickets' | 'profile';

interface SidebarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  currentExpert: ExpertUser;
  pendingCount: number;
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  currentExpert,
  pendingCount,
  onLogout,
}) => {
  const menuItems = [
    {
      id: 'dashboard' as ActiveTab,
      label: 'داشبورد بیمه',
      icon: LayoutDashboard,
      badge: null,
    },
    {
      id: 'claims' as ActiveTab,
      label: 'درخواست‌های بیمه‌ای',
      icon: FileText,
      badge: pendingCount > 0 ? pendingCount : null,
      badgeColor: 'bg-amber-400 text-teal-950',
    },
    {
      id: 'settlement' as ActiveTab,
      label: 'گزارش تسویه‌حساب',
      icon: Receipt,
      badge: null,
    },
    {
      id: 'servers' as ActiveTab,
      label: 'سلامت گیت‌وی‌ها',
      icon: Activity,
      badge: null,
    },
    {
      id: 'tickets' as ActiveTab,
      label: 'تیکت‌های پشتیبانی',
      icon: LifeBuoy,
      badge: null,
    },
    {
      id: 'profile' as ActiveTab,
      label: 'پروفایل کارشناس',
      icon: UserCheck,
      badge: null,
    },
  ];

  return (
    <aside 
      id="sidebar-container" 
      className="w-64 bg-[#0F766E] text-white flex flex-col h-screen fixed top-0 right-0 z-30 shadow-lg border-l border-teal-800/80 select-none dir-rtl font-['Vazirmatn']"
    >
      {/* Platform Branding Header */}
      <div id="sidebar-header" className="p-4 border-b border-teal-800/80 space-y-3 shrink-0">
        <div className="flex items-center gap-2.5">
          <div id="logo-badge" className="w-9 h-9 rounded-xl bg-teal-800/90 border border-teal-500/40 flex items-center justify-center text-teal-200 shadow-inner shrink-0">
            <ShieldCheck className="w-5 h-5 text-teal-200" />
          </div>
          <div className="min-w-0">
            <h1 id="platform-title" className="text-base font-extrabold tracking-tight text-white leading-none">
              مدیار
            </h1>
            <p id="platform-subtitle" className="text-[11px] text-teal-200/90 font-medium mt-0.5">
              پرتال کارشناسی بیمه
            </p>
          </div>
        </div>

        {/* Organization Badge Card */}
        <div id="org-badge-card" className="p-2.5 bg-teal-900/60 rounded-xl border border-teal-600/30 flex items-center justify-between shadow-2xs">
          <div className="flex items-center gap-2 min-w-0">
            <Building2 className="w-4 h-4 text-teal-200 shrink-0" />
            <span className="text-xs font-semibold text-teal-100 truncate">
              {currentExpert.organization}
            </span>
          </div>
          <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0 shadow-2xs"></span>
        </div>
      </div>

      {/* Navigation Links */}
      <nav id="sidebar-nav" className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        <div className="text-[10px] font-semibold text-teal-300/60 px-3 pb-2 uppercase tracking-wider">
          منوی اصلی ارزیابی
        </div>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              id={`nav-item-${item.id}`}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all duration-150 cursor-pointer relative group ${
                isActive
                  ? 'bg-white text-[#0F766E] shadow-sm font-extrabold'
                  : 'text-teal-100/80 hover:bg-teal-800/50 hover:text-white'
              }`}
            >
              {/* Active Indicator Bar on right */}
              {isActive && (
                <span className="absolute right-0 top-2 bottom-2 w-1 bg-[#0D9488] rounded-l-full" />
              )}
              <div className="flex items-center gap-2.5">
                <Icon className={`w-4 h-4 transition-colors ${isActive ? 'text-[#0F766E]' : 'text-teal-300/80 group-hover:text-white'}`} />
                <span className="truncate">{item.label}</span>
              </div>
              {item.badge !== null && (
                <span
                  className={`px-2 py-0.5 text-[10px] font-extrabold rounded-md ${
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

      {/* Expert Profile Footer Summary */}
      <div id="sidebar-user-footer" className="p-3 border-t border-teal-800/80 bg-teal-950/40 shrink-0">
        <div id="expert-info-card" className="flex items-center justify-between bg-teal-900/70 p-2.5 rounded-xl border border-teal-700/50 shadow-2xs">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-teal-800 text-teal-100 flex items-center justify-center text-xs font-bold shrink-0 border border-teal-600/40">
              {currentExpert.fullName.split(' ')[0]?.[0]}
              {currentExpert.fullName.split(' ')[1]?.[0] || ''}
            </div>
            <div className="min-w-0 text-right">
              <p id="expert-fullname" className="text-xs font-bold text-white truncate">
                {currentExpert.fullName}
              </p>
              <p id="expert-code" className="text-[10px] text-teal-300/80 truncate">
                {currentExpert.title.split(' ')[0]} {currentExpert.expertCode}
              </p>
            </div>
          </div>
          <button
            id="logout-button"
            onClick={onLogout}
            title="خروج از حساب کاربری"
            className="p-1.5 rounded-lg text-teal-300 hover:text-white hover:bg-rose-600/80 transition-colors shrink-0 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
};
