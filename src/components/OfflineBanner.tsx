import React from 'react';
import { WifiOff, AlertCircle } from 'lucide-react';

interface OfflineBannerProps {
  isOffline: boolean;
  onRetry?: () => void;
}

export const OfflineBanner: React.FC<OfflineBannerProps> = ({ isOffline, onRetry }) => {
  if (!isOffline) return null;

  return (
    <div 
      id="offline-banner"
      className="bg-red-600 text-white px-4 py-2 text-xs sm:text-sm font-medium flex items-center justify-between shadow-md animate-in slide-in-from-top duration-300 w-full"
    >
      <div className="flex items-center gap-2">
        <WifiOff className="w-4 h-4 shrink-0 text-red-200 animate-pulse" />
        <span>عدم اتصال به اینترنت — برخی سرویس‌ها ممکن است در دسترس نباشند</span>
      </div>
      {onRetry && (
        <button
          onClick={onRetry}
          className="px-2 py-1 bg-red-700 hover:bg-red-800 text-white rounded text-xs transition-colors shrink-0 flex items-center gap-1 border border-red-500/50"
        >
          <AlertCircle className="w-3 h-3" />
          <span>بررسی مجدد</span>
        </button>
      )}
    </div>
  );
};
