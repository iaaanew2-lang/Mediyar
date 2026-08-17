import React, { useState } from 'react';
import { 
  Server, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  RefreshCw, 
  Activity, 
  ShieldCheck, 
  Globe, 
  Clock, 
  Radio, 
  Zap,
  SlidersHorizontal,
  Bell
} from 'lucide-react';
import { ServerStatusItem } from '../../../types/insurance';
import { toFarsiDigits } from '../../../lib/insuranceFormatters';

interface ServerMonitoringViewProps {
  servers: ServerStatusItem[];
  onToggleServerStatus?: (serverId: string, newStatus: 'ONLINE' | 'SLOW' | 'OFFLINE') => void;
}

export const ServerMonitoringView: React.FC<ServerMonitoringViewProps> = ({
  servers: initialServers,
  onToggleServerStatus,
}) => {
  const [serverList, setServerList] = useState<ServerStatusItem[]>(initialServers);
  const [filterCategory, setFilterCategory] = useState<'ALL' | 'BASE' | 'SUPPLEMENTARY'>('ALL');
  const [filterStatus, setFilterStatus] = useState<'ALL' | 'ONLINE' | 'SLOW' | 'OFFLINE'>('ALL');
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      // Simulate ping update
      setServerList((prev) =>
        prev.map((s) => ({
          ...s,
          latencyMs: s.status === 'OFFLINE' ? 0 : Math.floor(25 + Math.random() * 120),
          lastSyncTime: 'همین الان'
        }))
      );
      setIsRefreshing(false);
      showToast('استعلام آنی پینگ تمام سرورها با موفقیت بروزرسانی شد.');
    }, 800);
  };

  const handleStatusChange = (id: string, status: 'ONLINE' | 'SLOW' | 'OFFLINE') => {
    setServerList((prev) =>
      prev.map((s) => {
        if (s.id === id) {
          const updated = {
            ...s,
            status,
            latencyMs: status === 'OFFLINE' ? 0 : status === 'SLOW' ? 380 : 45,
            lastSyncTime: 'همین الان'
          };
          if (onToggleServerStatus) {
            onToggleServerStatus(id, status);
          }
          return updated;
        }
        return s;
      })
    );

    const server = serverList.find((s) => s.id === id);
    if (server) {
      const statusFarsi =
        status === 'ONLINE' ? 'پایدار و آنلاین' : status === 'SLOW' ? 'کند (تأخیر بالینی)' : 'قطع ارتباط (Off-Line)';
      showToast(`وضعیت سرور «${server.name}» به «${statusFarsi}» تغییر یافت.`);
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const filteredServers = serverList.filter((s) => {
    if (filterCategory !== 'ALL' && s.category !== filterCategory) return false;
    if (filterStatus !== 'ALL' && s.status !== filterStatus) return false;
    return true;
  });

  const onlineCount = serverList.filter((s) => s.status === 'ONLINE').length;
  const slowCount = serverList.filter((s) => s.status === 'SLOW').length;
  const offlineCount = serverList.filter((s) => s.status === 'OFFLINE').length;
  const avgLatency = Math.round(
    serverList.filter((s) => s.latencyMs > 0).reduce((acc, s) => acc + s.latencyMs, 0) /
      (serverList.filter((s) => s.latencyMs > 0).length || 1)
  );

  return (
    <div id="servers-monitoring-wrapper" className="space-y-6 dir-rtl font-['Vazirmatn']">
      
      {/* Toast Alert */}
      {toastMessage && (
        <div id="server-toast-alert" className="fixed bottom-6 left-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-2xl border border-slate-700 flex items-center gap-3 animate-bounce">
          <Bell className="w-5 h-5 text-teal-400 shrink-0" />
          <span className="text-xs font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Header & KPI Summary Bar */}
      <div className="bg-white p-6 rounded-xl border border-[#E2E8F0] shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Server className="w-5 h-5 text-[#0F766E]" />
            <h2 className="text-lg font-bold text-[#1E293B]">پایش لحظه‌ای زیرساخت سرورهای بیمه‌گر</h2>
          </div>
          <p className="text-xs text-[#64748B] mt-1">
            وضعیت اتصال API به درگاه‌های مرکزی بیمه سلامت، تامین اجتماعی، نیروهای مسلح و بیمه‌های تکمیلی
          </p>
        </div>

        <button
          id="btn-refresh-servers"
          onClick={handleRefresh}
          disabled={isRefreshing}
          className="px-4 py-2.5 bg-[#0F766E] text-white rounded-lg text-xs font-bold flex items-center gap-2 hover:bg-[#0D6B63] transition-colors cursor-pointer disabled:opacity-50 shrink-0"
        >
          <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
          <span>تست پینگ و استعلام سلامت سرورها</span>
        </button>
      </div>

      {/* Top Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-[#E2E8F0] shadow-xs space-y-1">
          <span className="text-[10px] text-[#64748B] font-bold block">سرورهای آنلاین و عملیاتی</span>
          <div className="flex items-center justify-between pt-1">
            <span className="text-2xl font-bold text-[#0D9488] font-mono">{toFarsiDigits(onlineCount)}</span>
            <CheckCircle2 className="w-5 h-5 text-[#0D9488]" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-[#E2E8F0] shadow-xs space-y-1">
          <span className="text-[10px] text-[#64748B] font-bold block">درگاه‌های دارای کندی پاسخ</span>
          <div className="flex items-center justify-between pt-1">
            <span className="text-2xl font-bold text-[#D97706] font-mono">{toFarsiDigits(slowCount)}</span>
            <AlertTriangle className="w-5 h-5 text-[#D97706]" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-[#E2E8F0] shadow-xs space-y-1">
          <span className="text-[10px] text-[#64748B] font-bold block">سرورهای با اختلال / قطع اتصال</span>
          <div className="flex items-center justify-between pt-1">
            <span className="text-2xl font-bold text-[#E11D48] font-mono">{toFarsiDigits(offlineCount)}</span>
            <XCircle className="w-5 h-5 text-[#E11D48]" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-[#E2E8F0] shadow-xs space-y-1">
          <span className="text-[10px] text-[#64748B] font-bold block">میانگین زمان پاسخگویی (Ping)</span>
          <div className="flex items-center justify-between pt-1">
            <span className="text-xl font-bold text-slate-800 font-mono">{toFarsiDigits(avgLatency)} ms</span>
            <Radio className="w-5 h-5 text-teal-600" />
          </div>
        </div>
      </div>

      {/* Filter Controls */}
      <div className="bg-white p-4 rounded-xl border border-[#E2E8F0] shadow-xs flex flex-wrap items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-slate-500" />
          <span className="font-bold text-slate-700">فیلتر درگاه‌ها:</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-slate-500 font-medium">نوع بیمه‌گر:</span>
          <button
            onClick={() => setFilterCategory('ALL')}
            className={`px-3 py-1.5 rounded-lg font-bold cursor-pointer transition-colors ${
              filterCategory === 'ALL' ? 'bg-[#0F766E] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            همه
          </button>
          <button
            onClick={() => setFilterCategory('BASE')}
            className={`px-3 py-1.5 rounded-lg font-bold cursor-pointer transition-colors ${
              filterCategory === 'BASE' ? 'bg-[#0F766E] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            بیمه پایه
          </button>
          <button
            onClick={() => setFilterCategory('SUPPLEMENTARY')}
            className={`px-3 py-1.5 rounded-lg font-bold cursor-pointer transition-colors ${
              filterCategory === 'SUPPLEMENTARY' ? 'bg-[#0F766E] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            بیمه تکمیلی
          </button>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-slate-500 font-medium">وضعیت:</span>
          <button
            onClick={() => setFilterStatus('ALL')}
            className={`px-2.5 py-1 rounded-md font-medium cursor-pointer ${
              filterStatus === 'ALL' ? 'bg-slate-800 text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            همه
          </button>
          <button
            onClick={() => setFilterStatus('ONLINE')}
            className={`px-2.5 py-1 rounded-md font-medium cursor-pointer ${
              filterStatus === 'ONLINE' ? 'bg-emerald-600 text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            آنلاین
          </button>
          <button
            onClick={() => setFilterStatus('SLOW')}
            className={`px-2.5 py-1 rounded-md font-medium cursor-pointer ${
              filterStatus === 'SLOW' ? 'bg-amber-600 text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            کند
          </button>
          <button
            onClick={() => setFilterStatus('OFFLINE')}
            className={`px-2.5 py-1 rounded-md font-medium cursor-pointer ${
              filterStatus === 'OFFLINE' ? 'bg-rose-600 text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            قطع
          </button>
        </div>
      </div>

      {/* Servers List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredServers.map((server) => (
          <div
            key={server.id}
            className={`bg-white p-5 rounded-xl border transition-all ${
              server.status === 'OFFLINE'
                ? 'border-rose-300 bg-rose-50/20 shadow-xs'
                : server.status === 'SLOW'
                ? 'border-amber-300 bg-amber-50/20 shadow-xs'
                : 'border-[#E2E8F0] shadow-xs'
            }`}
          >
            {/* Top row */}
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-900 text-sm">{server.name}</span>
                  <span className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded text-[10px] font-mono">
                    {server.category === 'BASE' ? 'بیمه پایه' : 'بیمه تکمیلی'}
                  </span>
                </div>
                <p className="text-[10px] text-slate-400 font-mono truncate max-w-xs">{server.endpointUrl}</p>
              </div>

              {/* Status Badge */}
              {server.status === 'ONLINE' && (
                <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full text-xs font-bold flex items-center gap-1.5 shrink-0">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span>آنلاین و فعال</span>
                </span>
              )}
              {server.status === 'SLOW' && (
                <span className="px-2.5 py-1 bg-amber-50 text-amber-700 border border-amber-200 rounded-full text-xs font-bold flex items-center gap-1.5 shrink-0">
                  <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
                  <span>کندی پاسخ</span>
                </span>
              )}
              {server.status === 'OFFLINE' && (
                <span className="px-2.5 py-1 bg-rose-50 text-rose-700 border border-rose-200 rounded-full text-xs font-bold flex items-center gap-1.5 shrink-0">
                  <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                  <span>قطع ارتباط</span>
                </span>
              )}
            </div>

            {/* Metrics Breakdown */}
            <div className="grid grid-cols-3 gap-2 my-3 text-xs">
              <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100 text-center">
                <span className="text-[10px] text-slate-400 block">تاخیر پاسخگویی (Ping)</span>
                <span className="font-mono font-bold text-slate-800 text-sm">
                  {server.status === 'OFFLINE' ? '---' : `${toFarsiDigits(server.latencyMs)} ms`}
                </span>
              </div>

              <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100 text-center">
                <span className="text-[10px] text-slate-400 block">پایداری ۲۴ ساعته</span>
                <span className="font-mono font-bold text-teal-700 text-sm">
                  %{toFarsiDigits(server.uptime24h)}
                </span>
              </div>

              <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100 text-center">
                <span className="text-[10px] text-slate-400 block">آخرین همگام‌سازی</span>
                <span className="text-[11px] font-semibold text-slate-700">
                  {server.lastSyncTime}
                </span>
              </div>
            </div>

            {/* Interactive State Override Toggle (Simulate Admin/Network action) */}
            <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-[11px]">
              <span className="text-slate-500 font-medium">تغییر دستی وضعیت اتصال جهت تست:</span>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => handleStatusChange(server.id, 'ONLINE')}
                  className={`px-2 py-1 rounded text-[10px] font-bold cursor-pointer transition-colors ${
                    server.status === 'ONLINE' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  آنلاین
                </button>
                <button
                  onClick={() => handleStatusChange(server.id, 'SLOW')}
                  className={`px-2 py-1 rounded text-[10px] font-bold cursor-pointer transition-colors ${
                    server.status === 'SLOW' ? 'bg-amber-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  کند
                </button>
                <button
                  onClick={() => handleStatusChange(server.id, 'OFFLINE')}
                  className={`px-2 py-1 rounded text-[10px] font-bold cursor-pointer transition-colors ${
                    server.status === 'OFFLINE' ? 'bg-rose-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  قطع
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
