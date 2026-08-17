import React from 'react';
import { User, Wallet, Bell, ShieldCheck, ShoppingBag, PlusCircle, Clock, History } from 'lucide-react';
import { MainTab, UserProfileData } from '../types';

interface NavigationHeaderProps {
  userProfile: UserProfileData;
  activeTab: MainTab;
  onTabChange: (tab: MainTab) => void;
  unreadNotificationsCount?: number;
}

export const NavigationHeader: React.FC<NavigationHeaderProps> = ({
  userProfile,
  activeTab,
  onTabChange,
  unreadNotificationsCount = 2,
}) => {
  const tabs: { key: MainTab; label: string; icon: React.FC<{ className?: string }> }[] = [
    { key: 'dashboard', label: 'داشبورد', icon: ShoppingBag },
    { key: 'prescription-fetch', label: 'ثبت نسخه', icon: PlusCircle },
    { key: 'order-tracking', label: 'پیگیری زنده', icon: Clock },
    { key: 'orders-history', label: 'تاریخچه', icon: History },
    { key: 'wallet', label: 'کیف پول', icon: Wallet },
    { key: 'profile', label: 'پروفایل', icon: User },
  ];

  return (
    <div id="navigation-header" className="bg-white border-b border-slate-100 pb-3 mb-4 space-y-3">
      {/* Top Profile & Utility Bar */}
      <div className="flex items-center justify-between">
        {/* User Info Clickable to Profile */}
        <div 
          onClick={() => onTabChange('profile')}
          className="flex items-center gap-2.5 cursor-pointer hover:opacity-80 transition-opacity group"
          title="مشاهده و ویرایش پروفایل"
        >
          <div className="w-10 h-10 rounded-full bg-teal-50 border border-teal-200 group-hover:border-[#0F766E] flex items-center justify-center text-[#0F766E] shrink-0 shadow-2xs transition-colors">
            <User className="w-5 h-5 text-[#0F766E]" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-bold text-slate-800 group-hover:text-[#0F766E] transition-colors">{userProfile.fullName}</span>
              <span className="bg-teal-100 text-teal-800 text-[10px] px-1.5 py-0.2 rounded font-bold flex items-center gap-0.5">
                <ShieldCheck className="w-3 h-3 text-[#0F766E]" />
                تأییدشده
              </span>
            </div>
            <p className="text-[11px] text-slate-400">کد ملی: <span className="font-mono">{userProfile.nationalId}</span></p>
          </div>
        </div>

        {/* Right Shortcuts: Wallet + Notification */}
        <div className="flex items-center gap-2">
          {/* Wallet Shortcut */}
          <button
            onClick={() => onTabChange('wallet')}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-teal-50 hover:bg-teal-100/80 text-[#0F766E] border border-teal-200 transition-all text-xs font-bold cursor-pointer"
          >
            <Wallet className="w-3.5 h-3.5 text-[#0F766E]" />
            <span className="font-mono">{userProfile.walletBalance.toLocaleString('fa-IR')}</span>
            <span className="text-[10px] font-normal">تومان</span>
          </button>

          {/* Notifications Bell */}
          <div className="relative">
            <button
              onClick={() => alert('اعلان جدید: نسخه الکترونیک شماره RX-98214 تحویل پیک داده شد.')}
              className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200 transition-colors cursor-pointer relative"
              title="اعلان‌ها"
            >
              <Bell className="w-4 h-4 text-slate-600" />
              {unreadNotificationsCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#E11D48] text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                  {unreadNotificationsCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Tab Navigation Bar */}
      <nav className="flex items-center gap-1 bg-slate-50 p-1 rounded-2xl border border-slate-100 overflow-x-auto no-scrollbar">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => onTabChange(tab.key)}
              className={`flex-1 py-2 px-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 shrink-0 whitespace-nowrap cursor-pointer ${
                isActive
                  ? 'bg-[#0F766E] text-white shadow-sm shadow-teal-700/20'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-500'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
