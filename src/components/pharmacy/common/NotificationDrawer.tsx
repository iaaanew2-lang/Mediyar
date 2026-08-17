import React from 'react';
import {
  X,
  Bell,
  CheckCircle,
  FileText,
  Truck,
  DollarSign,
  AlertTriangle,
  Check
} from 'lucide-react';
import { SystemNotification } from '@/src/types/pharmacy';

interface NotificationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: SystemNotification[];
  onMarkAllAsRead: () => void;
  onNotificationClick: (notif: SystemNotification) => void;
}

export const NotificationDrawer: React.FC<NotificationDrawerProps> = ({
  isOpen,
  onClose,
  notifications,
  onMarkAllAsRead,
  onNotificationClick
}) => {
  if (!isOpen) return null;

  const getIcon = (type: SystemNotification['type']) => {
    switch (type) {
      case 'NEW_ORDER':
        return <FileText className="w-4 h-4 text-amber-600" />;
      case 'PATIENT_ACCEPTED':
        return <CheckCircle className="w-4 h-4 text-emerald-600" />;
      case 'COURIER_ARRIVED':
        return <Truck className="w-4 h-4 text-blue-600" />;
      case 'SETTLEMENT_PAID':
        return <DollarSign className="w-4 h-4 text-teal-600" />;
      default:
        return <AlertTriangle className="w-4 h-4 text-slate-600" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/40 backdrop-blur-xs transition-opacity">
      <div className="absolute inset-y-0 left-0 max-w-full flex">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
          {/* Header */}
          <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
            <div className="flex items-center space-x-2 space-x-reverse">
              <Bell className="w-5 h-5 text-teal-400" />
              <h2 className="font-bold text-sm">اعلان‌ها و رویدادهای سیستم</h2>
            </div>
            <button
              onClick={onClose}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Action bar */}
          <div className="px-4 py-2 bg-slate-100 border-b border-slate-200 flex items-center justify-between text-xs text-slate-600">
            <span>{notifications.filter((n) => !n.isRead).length} مورد خوانده نشده</span>
            <button
              onClick={onMarkAllAsRead}
              className="flex items-center gap-1 text-teal-700 hover:text-teal-900 font-medium"
            >
              <Check className="w-3.5 h-3.5" />
              <span>علامت‌گذاری همه به عنوان خوانده شده</span>
            </button>
          </div>

          {/* Notification List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {notifications.length === 0 ? (
              <div className="text-center py-12 text-slate-400 text-xs">
                هیچ اعلانی در حال حاضر وجود ندارد.
              </div>
            ) : (
              notifications.map((notif) => (
                <div
                  key={notif.id}
                  onClick={() => onNotificationClick(notif)}
                  className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                    notif.isRead
                      ? 'bg-white border-slate-200 text-slate-700'
                      : 'bg-teal-50/60 border-teal-200 text-slate-900 shadow-xs'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-lg bg-white border border-slate-200 shadow-2xs">
                        {getIcon(notif.type)}
                      </div>
                      <h3 className="font-bold text-xs">{notif.title}</h3>
                    </div>
                    <span className="text-[10px] text-slate-400 shrink-0">
                      {notif.timestamp}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {notif.message}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
