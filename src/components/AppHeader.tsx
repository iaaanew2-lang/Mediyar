import React, { useState } from 'react';
import { 
  User, Bell, ShieldCheck, ArrowRight, X, 
  CheckCircle2, Clock, Truck
} from 'lucide-react';
import { MainTab, UserProfileData, OrderRecord } from '../types';

interface AppHeaderProps {
  userProfile: UserProfileData;
  activeTab: MainTab;
  onNavigate: (tab: MainTab) => void;
  activeOrder?: OrderRecord;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  userProfile,
  activeTab,
  onNavigate,
  activeOrder,
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: 'سفارش در مسیر تحویل',
      message: 'سفیر سلامت به همراه بسته دارویی شما به آدرس ثبت‌شده اعزام شد.',
      time: '۱۰ دقیقه پیش',
      unread: true,
      type: 'courier',
    },
    {
      id: 2,
      title: 'ارزیابی بالینی موفق',
      message: 'نسخه الکترونیک شما توسط مسئول فنی داروساز بازبینی و تایید گردید.',
      time: '۴۵ دقیقه پیش',
      unread: true,
      type: 'clinical',
    },
    {
      id: 3,
      title: 'پوشش بیمه تکمیلی',
      message: 'سهم بیمه دانا به مبلغ ۲۹,۰۰۰ تومان از فاکتور نهایی کسر شد.',
      time: 'دیروز',
      unread: false,
      type: 'insurance',
    },
  ]);

  const unreadCount = notifications.filter(n => n.unread).length;

  // Sub-screens that should show a contextual back button to dashboard
  const isSubScreen = [
    'prescription-fetch',
    'clinical-review',
    'delivery-address',
    'fulfillment',
    'payment',
    'order-tracking'
  ].includes(activeTab);

  const getSubScreenTitle = () => {
    switch (activeTab) {
      case 'prescription-fetch': return 'ثبت و استعلام نسخه';
      case 'clinical-review': return 'ارزیابی بالینی داروساز';
      case 'delivery-address': return 'انتخاب آدرس تحویل';
      case 'fulfillment': return 'تأمین دارو و صدور فاکتور';
      case 'payment': return 'پرداخت امن آنلاین';
      case 'order-tracking': return 'پیگیری زنده سفارش';
      default: return '';
    }
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 py-3 shadow-xs">
      <div className="flex items-center justify-between">
        {/* RIGHT SIDE: Sub-screen Back Button OR User Avatar & Name */}
        {isSubScreen ? (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
              title="بازگشت به داشبورد"
            >
              <ArrowRight className="w-4 h-4 text-slate-700" />
            </button>
            <div>
              <h2 className="text-sm font-extrabold text-slate-900 leading-tight">
                {getSubScreenTitle()}
              </h2>
              <p className="text-[11px] text-slate-400">سامانه خدمات دارویی مدیار</p>
            </div>
          </div>
        ) : (
          <div 
            onClick={() => onNavigate('profile')}
            className="flex items-center gap-2.5 cursor-pointer hover:opacity-85 transition-opacity group"
            title="مشاهده پرونده کاربری"
          >
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-teal-50 border border-teal-200 group-hover:border-[#0F766E] flex items-center justify-center text-[#0F766E] shrink-0 shadow-2xs transition-colors">
                <User className="w-5 h-5 text-[#0F766E]" />
              </div>
              <span className="absolute -bottom-0.5 -left-0.5 w-3.5 h-3.5 bg-teal-600 text-white rounded-full flex items-center justify-center border-2 border-white">
                <ShieldCheck className="w-2.5 h-2.5" />
              </span>
            </div>
            <div>
              <div className="flex items-center gap-1">
                <span className="text-xs font-extrabold text-slate-900 group-hover:text-[#0F766E] transition-colors">
                  {userProfile.fullName}
                </span>
              </div>
              <span className="text-[10px] text-slate-400 block">بیمار عادی / بیمه فعال</span>
            </div>
          </div>
        )}

        {/* LEFT SIDE: Notification Bell */}
        <div className="flex items-center gap-1.5">
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowNotifications(!showNotifications)}
              className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 border border-slate-200/80 flex items-center justify-center transition-colors cursor-pointer relative"
              title="اعلان‌ها و هشدارها"
            >
              <Bell className="w-4 h-4 text-slate-600" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#E11D48] text-white text-[9px] font-extrabold rounded-full flex items-center justify-center ring-2 ring-white animate-pulse">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Notification Dropdown Popover */}
            {showNotifications && (
              <div className="absolute left-0 mt-2 w-72 sm:w-80 bg-white rounded-2xl shadow-2xl border border-slate-200 p-3 z-50 text-right space-y-2">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <span className="text-xs font-extrabold text-slate-900">
                    اعلان‌های فعال ({notifications.length})
                  </span>
                  <div className="flex items-center gap-2">
                    {unreadCount > 0 && (
                      <button
                        type="button"
                        onClick={markAllAsRead}
                        className="text-[10px] text-[#0F766E] hover:underline font-bold cursor-pointer"
                      >
                        خواندن همه
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setShowNotifications(false)}
                      className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                  {notifications.map((item) => (
                    <div
                      key={item.id}
                      className={`p-2.5 rounded-xl border text-xs transition-colors ${
                        item.unread 
                          ? 'bg-teal-50/70 border-teal-200 text-slate-800' 
                          : 'bg-slate-50 border-slate-200/60 text-slate-600'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-bold text-slate-900 flex items-center gap-1.5">
                          {item.type === 'courier' && <Truck className="w-3.5 h-3.5 text-[#0F766E]" />}
                          {item.type === 'clinical' && <CheckCircle2 className="w-3.5 h-3.5 text-[#0F766E]" />}
                          {item.type === 'insurance' && <ShieldCheck className="w-3.5 h-3.5 text-[#0F766E]" />}
                          {item.title}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">{item.time}</span>
                      </div>
                      <p className="text-[11px] text-slate-600 leading-relaxed">
                        {item.message}
                      </p>
                    </div>
                  ))}
                </div>

                {activeOrder && activeOrder.status === 'DISPATCHED' && (
                  <button
                    type="button"
                    onClick={() => {
                      setShowNotifications(false);
                      onNavigate('order-tracking');
                    }}
                    className="w-full py-2 bg-[#0F766E] text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 hover:bg-[#115E59] transition-colors cursor-pointer"
                  >
                    <Clock className="w-3.5 h-3.5" />
                    <span>مشاهده پیگیری زنده پیک</span>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
