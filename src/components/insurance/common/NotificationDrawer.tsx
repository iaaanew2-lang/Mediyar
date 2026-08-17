import React from 'react';
import { 
  X, 
  Bell, 
  AlertTriangle, 
  CheckCircle2, 
  MessageSquare, 
  FileText, 
  CheckCheck
} from 'lucide-react';
import { NotificationItem } from '../../../types/insurance';

interface NotificationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: NotificationItem[];
  onMarkAllAsRead: () => void;
  onSelectNotificationClaim: (claimId: string) => void;
}

export const NotificationDrawer: React.FC<NotificationDrawerProps> = ({
  isOpen,
  onClose,
  notifications,
  onMarkAllAsRead,
  onSelectNotificationClaim,
}) => {
  if (!isOpen) return null;

  return (
    <div id="notification-backdrop" className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex justify-start dir-rtl font-['Vazirmatn']">
      <div id="notification-panel" className="bg-white w-full max-w-sm h-full shadow-2xl border-l border-slate-200 flex flex-col animate-slideInRight">
        
        {/* Header */}
        <div className="p-4 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-teal-400" />
            <h3 className="font-bold text-sm text-slate-100">اعلان‌ها و هشدارهای سامانه</h3>
          </div>

          <button
            id="btn-close-notifications"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mark All Read Action */}
        <div className="p-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-xs">
          <span className="text-slate-500 font-medium">لیست آخرین پیام‌ها</span>
          <button
            id="btn-mark-read"
            onClick={onMarkAllAsRead}
            className="text-teal-700 hover:text-teal-900 font-bold flex items-center gap-1 cursor-pointer"
          >
            <CheckCheck className="w-4 h-4" />
            <span>علامت‌گذاری همه به‌عنوان خوانده‌شده</span>
          </button>
        </div>

        {/* Notifications List */}
        <div className="flex-1 overflow-y-auto divide-y divide-slate-100 p-2 space-y-2">
          {notifications.map((item) => (
            <div
              key={item.id}
              onClick={() => {
                if (item.claimId) {
                  onSelectNotificationClaim(item.claimId);
                  onClose();
                }
              }}
              className={`p-3.5 rounded-xl transition-all cursor-pointer space-y-1.5 ${
                !item.read ? 'bg-amber-50/80 border border-amber-200' : 'bg-white hover:bg-slate-50 border border-slate-100'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {item.type === 'CLAIM_DISPUTE' ? (
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                  ) : item.type === 'HIGH_VALUE' ? (
                    <FileText className="w-4 h-4 text-teal-600 shrink-0" />
                  ) : (
                    <MessageSquare className="w-4 h-4 text-blue-600 shrink-0" />
                  )}
                  <span className="font-bold text-slate-900 text-xs">{item.title}</span>
                </div>
                <span className="text-[10px] text-slate-400 font-mono">{item.timestamp}</span>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">{item.message}</p>

              {item.claimId && (
                <div className="text-[10px] font-bold text-teal-700 pt-1 flex items-center gap-1">
                  <span>مشاهده پرونده {item.claimId}</span>
                  <span>←</span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Drawer Footer */}
        <div className="p-3 bg-slate-50 border-t border-slate-200 text-center text-[10px] text-slate-400">
          سامانه یکپارچه FrictionlessCare • بروزرسانی خودکار آنی
        </div>

      </div>
    </div>
  );
};
