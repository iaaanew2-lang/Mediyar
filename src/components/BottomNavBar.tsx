import React from 'react';
import { 
  Home, ClipboardList, Wallet, User, PlusCircle, 
  Package, Clock, Sparkles 
} from 'lucide-react';
import { MainTab, OrderRecord } from '../types';

interface BottomNavBarProps {
  activeTab: MainTab;
  onNavigate: (tab: MainTab) => void;
  activeOrder?: OrderRecord;
}

export const BottomNavBar: React.FC<BottomNavBarProps> = ({
  activeTab,
  onNavigate,
  activeOrder,
}) => {
  const hasActiveDispatchedOrder = activeOrder && activeOrder.status === 'DISPATCHED';

  // Navigation Items
  const navItems = [
    {
      key: 'dashboard' as MainTab,
      label: 'خانه',
      icon: Home,
      isActive: activeTab === 'dashboard',
    },
    {
      key: 'orders-history' as MainTab,
      label: 'سفارش‌ها',
      icon: Package,
      isActive: activeTab === 'orders-history' || activeTab === 'order-tracking',
      badge: hasActiveDispatchedOrder ? 'پیک' : undefined,
    },
    {
      key: 'prescription-fetch' as MainTab,
      label: 'ثبت نسخه',
      icon: PlusCircle,
      isActive: ['prescription-fetch', 'clinical-review', 'delivery-address', 'fulfillment', 'payment'].includes(activeTab),
      isPrimaryAction: true,
    },
    {
      key: 'wallet' as MainTab,
      label: 'کیف پول',
      icon: Wallet,
      isActive: activeTab === 'wallet',
    },
    {
      key: 'profile' as MainTab,
      label: 'پروفایل',
      icon: User,
      isActive: activeTab === 'profile',
    },
  ];

  return (
    <div 
      id="bottom-nav" 
      className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/90 shadow-[0_-4px_20px_rgba(0,0,0,0.06)]"
    >
      <div className="max-w-md mx-auto px-3 py-1.5 flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = item.isActive;

          if (item.isPrimaryAction) {
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => onNavigate(item.key)}
                className="relative -top-3 flex flex-col items-center justify-center group cursor-pointer focus:outline-none"
                title="ثبت نسخه جدید"
              >
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all shadow-md ${
                  isActive 
                    ? 'bg-[#0F766E] text-white ring-4 ring-teal-100 scale-105' 
                    : 'bg-[#0F766E] hover:bg-[#115E59] text-white hover:scale-105'
                }`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <span className={`text-[10px] font-extrabold mt-1 transition-colors ${
                  isActive ? 'text-[#0F766E]' : 'text-slate-600'
                }`}>
                  {item.label}
                </span>
              </button>
            );
          }

          return (
            <button
              key={item.key}
              type="button"
              onClick={() => onNavigate(item.key)}
              className={`flex-1 py-1 px-1 flex flex-col items-center justify-center transition-all rounded-xl cursor-pointer relative ${
                isActive 
                  ? 'text-[#0F766E]' 
                  : 'text-slate-400 hover:text-slate-700'
              }`}
            >
              {/* Active Indicator Top Dot / Bar */}
              {isActive && (
                <span className="absolute top-0 w-8 h-1 bg-[#0F766E] rounded-full" />
              )}

              {/* Icon Container with optional badge */}
              <div className="relative mt-1">
                <Icon className={`w-5 h-5 transition-transform ${
                  isActive ? 'scale-110 text-[#0F766E]' : 'text-slate-400'
                }`} />

                {item.badge && (
                  <span className="absolute -top-1.5 -right-2 px-1 py-0.2 bg-[#E11D48] text-white text-[8px] font-extrabold rounded-full animate-bounce">
                    {item.badge}
                  </span>
                )}
              </div>

              {/* Label */}
              <span className={`text-[10px] font-bold mt-1 tracking-tight transition-colors ${
                isActive ? 'text-[#0F766E] font-extrabold' : 'text-slate-500'
              }`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
