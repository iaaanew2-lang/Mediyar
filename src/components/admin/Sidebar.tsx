import React from 'react';
import {
  Activity,
  AlertTriangle,
  RotateCcw,
  MessageSquare,
  GitMerge,
  Building2,
  Users,
  Server,
  Sliders,
  History,
  ShieldCheck,
  UserCheck,
  LogOut,
  ChevronLeft,
  Stethoscope,
  RefreshCw
} from 'lucide-react';
import {
  AuthenticatedUser,
  SupportNavTab,
  AdminNavTab,
  Order,
  PharmacyVerification,
  SupportTicket
} from '../../types/fsd';

interface SidebarProps {
  currentUser: AuthenticatedUser;
  activeSupportTab: SupportNavTab;
  setActiveSupportTab: (tab: SupportNavTab) => void;
  activeAdminTab: AdminNavTab;
  setActiveAdminTab: (tab: AdminNavTab) => void;
  orders: Order[];
  pharmacies: PharmacyVerification[];
  tickets: SupportTicket[];
  emittedEventsCount: number;
  onLogout: () => void;
  onSwitchRole: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentUser,
  activeSupportTab,
  setActiveSupportTab,
  activeAdminTab,
  setActiveAdminTab,
  orders,
  pharmacies,
  tickets,
  emittedEventsCount,
  onLogout,
  onSwitchRole
}) => {
  const isSupport = currentUser.role === 'SUPPORT_AGENT';

  // Badges calculations
  const pendingCancellationsCount = orders.filter((o) => o.state === 'CANCELLATION_REQUESTED').length;
  const activeDisputesCount = orders.filter((o) => o.state === 'DISPUTED').length;
  const openTicketsCount = tickets.filter((t) => t.status === 'OPEN').length;
  const pendingPharmaciesCount = pharmacies.filter((p) => p.status === 'PENDING_VERIFICATION').length;

  return (
    <aside className="w-64 bg-[#0F766E] text-white flex flex-col h-screen fixed right-0 top-0 z-30 border-l border-teal-800/80 shadow-lg select-none dir-rtl font-['Vazirmatn',sans-serif]">
      {/* Brand Header */}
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
              مرکز پشتیبانی و مدیریت
            </p>
          </div>
        </div>

        {/* Active Role Indicator Card */}
        <div className="p-2.5 bg-teal-900/60 rounded-xl border border-teal-600/30 flex items-center justify-between shadow-2xs">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className={`w-2 h-2 rounded-full shrink-0 ${
                isSupport ? 'bg-amber-400 animate-pulse' : 'bg-emerald-400'
              }`}
            />
            <span className="text-xs font-semibold text-teal-100 truncate">
              {isSupport ? 'کارشناس پشتیبانی' : 'ناظر ارشد حاکمیت'}
            </span>
          </div>
          <button
            type="button"
            onClick={onSwitchRole}
            className="text-[10px] text-teal-200 hover:text-white font-bold px-1.5 py-0.5 rounded bg-teal-800/80 border border-teal-600/40 flex items-center gap-1 cursor-pointer transition-colors"
            title="تغییر نقش کاربری"
          >
            <RefreshCw className="w-2.5 h-2.5" />
            <span>تغییر</span>
          </button>
        </div>
      </div>

      {/* Navigation List */}
      <div className="flex-1 overflow-y-auto px-3 space-y-1 py-4">
        <div className="px-3 pb-2 text-[10px] font-semibold tracking-wider text-teal-300/60 uppercase">
          {isSupport ? 'کارپوشه کارشناسی پشتیبانی' : 'کارپوشه نظارت حاکمیتی'}
        </div>

        {isSupport ? (
          <>
            {/* SUPPORT ROLE NAVIGATION */}
            <button
              type="button"
              onClick={() => setActiveSupportTab('SUPPORT_DASHBOARD')}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all relative cursor-pointer group ${
                activeSupportTab === 'SUPPORT_DASHBOARD'
                  ? 'bg-white text-[#0F766E] shadow-sm font-extrabold'
                  : 'text-teal-100/80 hover:bg-teal-800/50 hover:text-white'
              }`}
            >
              {activeSupportTab === 'SUPPORT_DASHBOARD' && (
                <span className="absolute right-0 top-2 bottom-2 w-1 bg-[#0D9488] rounded-l-full" />
              )}
              <div className="flex items-center gap-2.5">
                <Activity className={`w-4 h-4 transition-colors ${activeSupportTab === 'SUPPORT_DASHBOARD' ? 'text-[#0F766E]' : 'text-teal-300/80 group-hover:text-white'}`} />
                <span className="truncate">داشبورد عملیات زنده</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setActiveSupportTab('EXCEPTIONS_CANCELLATIONS')}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all relative cursor-pointer group ${
                activeSupportTab === 'EXCEPTIONS_CANCELLATIONS'
                  ? 'bg-white text-[#0F766E] shadow-sm font-extrabold'
                  : 'text-teal-100/80 hover:bg-teal-800/50 hover:text-white'
              }`}
            >
              {activeSupportTab === 'EXCEPTIONS_CANCELLATIONS' && (
                <span className="absolute right-0 top-2 bottom-2 w-1 bg-[#0D9488] rounded-l-full" />
              )}
              <div className="flex items-center gap-2.5">
                <AlertTriangle className={`w-4 h-4 transition-colors ${activeSupportTab === 'EXCEPTIONS_CANCELLATIONS' ? 'text-[#0F766E]' : 'text-teal-300/80 group-hover:text-white'}`} />
                <span className="truncate">استثنائات و لغو سفارش</span>
              </div>
              {pendingCancellationsCount > 0 && (
                <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md ${
                  activeSupportTab === 'EXCEPTIONS_CANCELLATIONS'
                    ? 'bg-teal-100 text-[#0F766E]'
                    : 'bg-amber-400 text-teal-950'
                }`}>
                  {pendingCancellationsCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setActiveSupportTab('RETURNS_DISPUTES')}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all relative cursor-pointer group ${
                activeSupportTab === 'RETURNS_DISPUTES'
                  ? 'bg-white text-[#0F766E] shadow-sm font-extrabold'
                  : 'text-teal-100/80 hover:bg-teal-800/50 hover:text-white'
              }`}
            >
              {activeSupportTab === 'RETURNS_DISPUTES' && (
                <span className="absolute right-0 top-2 bottom-2 w-1 bg-[#0D9488] rounded-l-full" />
              )}
              <div className="flex items-center gap-2.5">
                <RotateCcw className={`w-4 h-4 transition-colors ${activeSupportTab === 'RETURNS_DISPUTES' ? 'text-[#0F766E]' : 'text-teal-300/80 group-hover:text-white'}`} />
                <span className="truncate">رسیدگی به مرجوعی و شکایات</span>
              </div>
              {activeDisputesCount > 0 && (
                <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md ${
                  activeSupportTab === 'RETURNS_DISPUTES'
                    ? 'bg-teal-100 text-[#0F766E]'
                    : 'bg-rose-500 text-white'
                }`}>
                  {activeDisputesCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setActiveSupportTab('UNIFIED_TICKETS')}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all relative cursor-pointer group ${
                activeSupportTab === 'UNIFIED_TICKETS'
                  ? 'bg-white text-[#0F766E] shadow-sm font-extrabold'
                  : 'text-teal-100/80 hover:bg-teal-800/50 hover:text-white'
              }`}
            >
              {activeSupportTab === 'UNIFIED_TICKETS' && (
                <span className="absolute right-0 top-2 bottom-2 w-1 bg-[#0D9488] rounded-l-full" />
              )}
              <div className="flex items-center gap-2.5">
                <MessageSquare className={`w-4 h-4 transition-colors ${activeSupportTab === 'UNIFIED_TICKETS' ? 'text-[#0F766E]' : 'text-teal-300/80 group-hover:text-white'}`} />
                <span className="truncate">مرکز تیکتینگ یکپارچه</span>
              </div>
              {openTicketsCount > 0 && (
                <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md ${
                  activeSupportTab === 'UNIFIED_TICKETS'
                    ? 'bg-teal-100 text-[#0F766E]'
                    : 'bg-emerald-400 text-teal-950'
                }`}>
                  {openTicketsCount}
                </span>
              )}
            </button>
          </>
        ) : (
          <>
            {/* SUPER ADMIN ROLE NAVIGATION */}
            <button
              type="button"
              onClick={() => setActiveAdminTab('ADMIN_PIPELINE')}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all relative cursor-pointer group ${
                activeAdminTab === 'ADMIN_PIPELINE'
                  ? 'bg-white text-[#0F766E] shadow-sm font-extrabold'
                  : 'text-teal-100/80 hover:bg-teal-800/50 hover:text-white'
              }`}
            >
              {activeAdminTab === 'ADMIN_PIPELINE' && (
                <span className="absolute right-0 top-2 bottom-2 w-1 bg-[#0D9488] rounded-l-full" />
              )}
              <div className="flex items-center gap-2.5">
                <GitMerge className={`w-4 h-4 transition-colors ${activeAdminTab === 'ADMIN_PIPELINE' ? 'text-[#0F766E]' : 'text-teal-300/80 group-hover:text-white'}`} />
                <span className="truncate">نمای کلان و پایش جریان</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setActiveAdminTab('PHARMACY_VERIFICATION')}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all relative cursor-pointer group ${
                activeAdminTab === 'PHARMACY_VERIFICATION'
                  ? 'bg-white text-[#0F766E] shadow-sm font-extrabold'
                  : 'text-teal-100/80 hover:bg-teal-800/50 hover:text-white'
              }`}
            >
              {activeAdminTab === 'PHARMACY_VERIFICATION' && (
                <span className="absolute right-0 top-2 bottom-2 w-1 bg-[#0D9488] rounded-l-full" />
              )}
              <div className="flex items-center gap-2.5">
                <Building2 className={`w-4 h-4 transition-colors ${activeAdminTab === 'PHARMACY_VERIFICATION' ? 'text-[#0F766E]' : 'text-teal-300/80 group-hover:text-white'}`} />
                <span className="truncate">احراز و تأیید داروخانه‌ها</span>
              </div>
              {pendingPharmaciesCount > 0 && (
                <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md ${
                  activeAdminTab === 'PHARMACY_VERIFICATION'
                    ? 'bg-teal-100 text-[#0F766E]'
                    : 'bg-amber-400 text-teal-950'
                }`}>
                  {pendingPharmaciesCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setActiveAdminTab('INSURANCE_EXPERTS')}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all relative cursor-pointer group ${
                activeAdminTab === 'INSURANCE_EXPERTS'
                  ? 'bg-white text-[#0F766E] shadow-sm font-extrabold'
                  : 'text-teal-100/80 hover:bg-teal-800/50 hover:text-white'
              }`}
            >
              {activeAdminTab === 'INSURANCE_EXPERTS' && (
                <span className="absolute right-0 top-2 bottom-2 w-1 bg-[#0D9488] rounded-l-full" />
              )}
              <div className="flex items-center gap-2.5">
                <Users className={`w-4 h-4 transition-colors ${activeAdminTab === 'INSURANCE_EXPERTS' ? 'text-[#0F766E]' : 'text-teal-300/80 group-hover:text-white'}`} />
                <span className="truncate">مدیریت کارشناسان بیمه</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setActiveAdminTab('INSURANCE_HEALTH')}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all relative cursor-pointer group ${
                activeAdminTab === 'INSURANCE_HEALTH'
                  ? 'bg-white text-[#0F766E] shadow-sm font-extrabold'
                  : 'text-teal-100/80 hover:bg-teal-800/50 hover:text-white'
              }`}
            >
              {activeAdminTab === 'INSURANCE_HEALTH' && (
                <span className="absolute right-0 top-2 bottom-2 w-1 bg-[#0D9488] rounded-l-full" />
              )}
              <div className="flex items-center gap-2.5">
                <Server className={`w-4 h-4 transition-colors ${activeAdminTab === 'INSURANCE_HEALTH' ? 'text-[#0F766E]' : 'text-teal-300/80 group-hover:text-white'}`} />
                <span className="truncate">پایش سرورهای بیمه</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setActiveAdminTab('SYSTEM_CONFIG')}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all relative cursor-pointer group ${
                activeAdminTab === 'SYSTEM_CONFIG'
                  ? 'bg-white text-[#0F766E] shadow-sm font-extrabold'
                  : 'text-teal-100/80 hover:bg-teal-800/50 hover:text-white'
              }`}
            >
              {activeAdminTab === 'SYSTEM_CONFIG' && (
                <span className="absolute right-0 top-2 bottom-2 w-1 bg-[#0D9488] rounded-l-full" />
              )}
              <div className="flex items-center gap-2.5">
                <Sliders className={`w-4 h-4 transition-colors ${activeAdminTab === 'SYSTEM_CONFIG' ? 'text-[#0F766E]' : 'text-teal-300/80 group-hover:text-white'}`} />
                <span className="truncate">تنظیمات کلان سامانه</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setActiveAdminTab('GLOBAL_AUDIT_TRAIL')}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all relative cursor-pointer group ${
                activeAdminTab === 'GLOBAL_AUDIT_TRAIL'
                  ? 'bg-white text-[#0F766E] shadow-sm font-extrabold'
                  : 'text-teal-100/80 hover:bg-teal-800/50 hover:text-white'
              }`}
            >
              {activeAdminTab === 'GLOBAL_AUDIT_TRAIL' && (
                <span className="absolute right-0 top-2 bottom-2 w-1 bg-[#0D9488] rounded-l-full" />
              )}
              <div className="flex items-center gap-2.5">
                <History className={`w-4 h-4 transition-colors ${activeAdminTab === 'GLOBAL_AUDIT_TRAIL' ? 'text-[#0F766E]' : 'text-teal-300/80 group-hover:text-white'}`} />
                <span className="truncate">ردپای سراسری رویدادها</span>
              </div>
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded-md ${
                activeAdminTab === 'GLOBAL_AUDIT_TRAIL'
                  ? 'bg-teal-100 text-[#0F766E] font-bold'
                  : 'bg-teal-900 text-teal-100 border border-teal-700/60 font-bold'
              }`}>
                {emittedEventsCount}
              </span>
            </button>
          </>
        )}
      </div>

      {/* Bottom Profile and Logout */}
      <div className="p-3 border-t border-teal-800/80 bg-teal-950/40 shrink-0">
        <div className="flex items-center justify-between bg-teal-900/70 p-2.5 rounded-xl border border-teal-700/50 shadow-2xs">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-teal-800 text-teal-100 text-xs font-bold flex items-center justify-center shrink-0 border border-teal-600/40">
              {currentUser.avatarInitials}
            </div>
            <div className="min-w-0 text-right">
              <p className="text-xs font-bold text-white truncate">{currentUser.name}</p>
              <p className="text-[10px] text-teal-300/80 truncate">{currentUser.department}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onLogout}
            className="p-1.5 rounded-lg text-teal-300 hover:text-white hover:bg-rose-600/80 transition-colors shrink-0 cursor-pointer"
            title="خروج از کارپوشه"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
};
