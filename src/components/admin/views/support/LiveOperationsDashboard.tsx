import React from 'react';
import {
  AlertTriangle,
  RotateCcw,
  MessageSquare,
  Clock,
  ArrowLeft,
  CheckCircle2,
  Phone,
  ShieldAlert,
  Wallet,
  Building2,
  TrendingUp,
  Activity,
  ArrowUpRight
} from 'lucide-react';
import { Order, SupportTicket, SupportNavTab } from '../../../../types/fsd';

interface LiveOperationsDashboardProps {
  orders: Order[];
  tickets: SupportTicket[];
  setActiveTab: (tab: SupportNavTab) => void;
  searchQuery: string;
}

export const LiveOperationsDashboard: React.FC<LiveOperationsDashboardProps> = ({
  orders,
  tickets,
  setActiveTab,
  searchQuery
}) => {
  const pendingCancellations = orders.filter((o) => o.state === 'CANCELLATION_REQUESTED');
  const activeDisputes = orders.filter((o) => o.state === 'DISPUTED');
  const openTickets = tickets.filter((t) => t.status === 'OPEN');
  const criticalTickets = tickets.filter((t) => t.priority === 'CRITICAL');
  const inFlightOrders = orders.filter(
    (o) => o.state !== 'CANCELLED' && o.state !== 'SETTLED'
  );

  // Actionable orders needing immediate agent intervention
  const urgentOrders = orders.filter(
    (o) =>
      o.state === 'CANCELLATION_REQUESTED' ||
      o.state === 'DISPUTED'
  );

  const filteredUrgentOrders = urgentOrders.filter((o) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      o.id.toLowerCase().includes(q) ||
      o.patientName.toLowerCase().includes(q) ||
      o.pharmacyName.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6 dir-rtl text-right font-['Vazirmatn',sans-serif]">
      
      {/* 1. TOP KPI SUMMARY CARDS (4-Column Grid, Clean & Muted) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* KPI 1: Pending Cancellations */}
        <div
          onClick={() => setActiveTab('EXCEPTIONS_CANCELLATIONS')}
          className="bg-white p-4 rounded-xl border border-[#E2E8F0] shadow-xs hover:border-amber-400 hover:shadow-sm transition-all cursor-pointer space-y-2 group"
        >
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>درخواست‌های لغو و عودت</span>
            <div className="w-7 h-7 rounded-lg bg-amber-50 text-amber-700 border border-amber-200 flex items-center justify-center">
              <AlertTriangle className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-slate-800 text-lg font-bold">
            {pendingCancellations.length} <span className="text-xs font-normal text-slate-500">سفارش</span>
          </div>
          <div className="text-[10px] text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md inline-block border border-amber-200/60 font-medium">
            اقدام فوری اپراتور
          </div>
        </div>

        {/* KPI 2: 3-Hour Disputes */}
        <div
          onClick={() => setActiveTab('RETURNS_DISPUTES')}
          className="bg-white p-4 rounded-xl border border-[#E2E8F0] shadow-xs hover:border-rose-400 hover:shadow-sm transition-all cursor-pointer space-y-2 group"
        >
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>شکایات و مرجوعی ۳ ساعته</span>
            <div className="w-7 h-7 rounded-lg bg-rose-50 text-rose-700 border border-rose-200 flex items-center justify-center">
              <RotateCcw className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-slate-800 text-lg font-bold">
            {activeDisputes.length} <span className="text-xs font-normal text-slate-500">پرونده</span>
          </div>
          <div className="text-[10px] text-rose-700 bg-rose-50 px-2 py-0.5 rounded-md inline-block border border-rose-200/60 font-medium">
            نیازمند بررسی تصاویر ارسالی
          </div>
        </div>

        {/* KPI 3: Support Tickets */}
        <div
          onClick={() => setActiveTab('UNIFIED_TICKETS')}
          className="bg-white p-4 rounded-xl border border-[#E2E8F0] shadow-xs hover:border-emerald-400 hover:shadow-sm transition-all cursor-pointer space-y-2 group"
        >
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>تیکت‌های باز پشتیبانی</span>
            <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center">
              <MessageSquare className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-slate-800 text-lg font-bold">
            {openTickets.length} <span className="text-xs font-normal text-slate-500">تیکت</span>
          </div>
          <div className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md inline-block border border-emerald-200/60 font-medium">
            {criticalTickets.length > 0 ? `${criticalTickets.length} مورد با اولویت بالا` : 'پاسخگویی عادی'}
          </div>
        </div>

        {/* KPI 4: In-Flight Orders */}
        <div className="bg-white p-4 rounded-xl border border-[#E2E8F0] shadow-xs space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>سفارش‌های فعال در شبکه</span>
            <div className="w-7 h-7 rounded-lg bg-teal-50 text-teal-700 border border-teal-200 flex items-center justify-center">
              <Activity className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-slate-800 text-lg font-bold">
            {inFlightOrders.length} <span className="text-xs font-normal text-slate-500">سفارش</span>
          </div>
          <div className="text-[10px] text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md inline-block border border-teal-200/60 font-medium">
            زنجیره تأمین فعال
          </div>
        </div>

      </div>

      {/* 2. DATA TABLE (سفارش‌های نیازمند اقدام فوری) */}
      <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-xs overflow-hidden">
        
        {/* Table Toolbar */}
        <div className="p-4 bg-slate-50/70 border-b border-[#E2E8F0] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-amber-600" />
            <h3 className="text-xs font-bold text-slate-800">
              صف سفارش‌های دارای استثناء یا هشدار مداخله
            </h3>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200">
              {urgentOrders.length} مورد
            </span>
          </div>
        </div>

        {/* Table View */}
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-[#E2E8F0]">
              <tr>
                <th className="py-3 px-4">شناسه سفارش</th>
                <th className="py-3 px-4">بیمار</th>
                <th className="py-3 px-4">داروخانه مبدا</th>
                <th className="py-3 px-4">نوع استثناء</th>
                <th className="py-3 px-4">مبلغ (تومان)</th>
                <th className="py-3 px-4 text-center">اقدام کارشناس</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredUrgentOrders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-400">
                    مورد اضطراری جدیدی جهت مداخله وجود ندارد.
                  </td>
                </tr>
              ) : (
                filteredUrgentOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="hover:bg-slate-50/80 transition-colors h-12"
                  >
                    <td className="py-3 px-4 font-mono font-bold text-slate-900">
                      {order.id}
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-medium text-slate-900">{order.patientName}</div>
                      <div className="text-[10px] text-slate-400 font-mono">{order.nationalId}</div>
                    </td>
                    <td className="py-3 px-4 text-slate-700">
                      {order.pharmacyName}
                    </td>
                    <td className="py-3 px-4">
                      {order.state === 'CANCELLATION_REQUESTED' ? (
                        <span className="px-2.5 py-1 rounded-md text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200 inline-flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3" />
                          درخواست لغو و عودت
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 rounded-md text-[10px] font-bold bg-rose-50 text-rose-800 border border-rose-200 inline-flex items-center gap-1">
                          <RotateCcw className="w-3 h-3" />
                          مرجوعی / آسیب بسته
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 font-mono font-bold text-slate-900">
                      {order.totalAmount.toLocaleString('fa-IR')}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <button
                        type="button"
                        onClick={() =>
                          order.state === 'CANCELLATION_REQUESTED'
                            ? setActiveTab('EXCEPTIONS_CANCELLATIONS')
                            : setActiveTab('RETURNS_DISPUTES')
                        }
                        className="px-3 py-1 bg-teal-700 hover:bg-teal-800 text-white font-bold rounded-lg transition-colors cursor-pointer text-xs shadow-2xs"
                      >
                        رسیدگی پرونده
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
