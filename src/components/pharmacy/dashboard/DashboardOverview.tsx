import React from 'react';
import {
  FileText,
  PackageCheck,
  Truck,
  CheckCircle2,
  AlertTriangle,
  Clock,
  ArrowUpRight,
  Send,
  Snowflake
} from 'lucide-react';
import { PrescriptionOrder, OrderStatus } from '@/src/types/pharmacy';

interface DashboardOverviewProps {
  orders: PrescriptionOrder[];
  onSelectOrderForReview: (order: PrescriptionOrder) => void;
  onUpdateOrderStatus?: (orderId: string, newStatus: OrderStatus) => void;
  onTriggerReroute?: (orderId: string) => void;
  onNavigateTab: (tab: string) => void;
  isPharmacyOpen: boolean;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({
  orders,
  onSelectOrderForReview,
  onNavigateTab,
  isPharmacyOpen
}) => {
  // Order subsets
  const newRequests = orders.filter((o) => o.status === 'PENDING_REVIEW');
  const preparing = orders.filter((o) => o.status === 'PREPARING');
  const readyForDispatch = orders.filter((o) => o.status === 'READY_FOR_DISPATCH');
  const completedToday = orders.filter(
    (o) => o.status === 'DELIVERED_HOLD_RETURN' || o.status === 'COMPLETED_EDR'
  );

  const completedValue = completedToday.reduce((acc, o) => acc + o.totalAmount, 0);

  return (
    <div className="space-y-6 dir-rtl text-right font-['Vazirmatn',sans-serif]">
      
      {/* Closed Alert if Pharmacy closed */}
      {!isPharmacyOpen && (
        <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-xl flex items-center justify-between text-amber-900 text-xs font-semibold shadow-2xs">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
            <span>
              داروخانه در وضعیت «بسته» قرار دارد. پذیرش آنلاین نسخه‌های جدید متوقف است.
            </span>
          </div>
        </div>
      )}

      {/* 1. TOP KPI SUMMARY CARDS (4-Column Grid, Clean & Muted) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* KPI 1: درخواست‌های جدید */}
        <div
          onClick={() => onNavigateTab('new-requests')}
          className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs hover:border-[#0F766E]/50 hover:shadow-xs transition-all cursor-pointer space-y-2 group"
        >
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>درخواست‌های ورودی</span>
            <div className="w-7 h-7 rounded-lg bg-amber-50 text-amber-600 border border-amber-200 flex items-center justify-center">
              <FileText className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-slate-900 text-lg font-bold font-mono">
            {newRequests.length.toLocaleString('fa-IR')} <span className="text-xs font-normal text-slate-500">نسخه</span>
          </div>
          <div className="text-[10px] text-amber-800 bg-amber-50 px-2 py-0.5 rounded-md inline-block border border-amber-200 font-medium">
            درخواست‌های ورودی جهت اعلام موجودی
          </div>
        </div>

        {/* KPI 2: در حال آماده‌سازی */}
        <div
          onClick={() => onNavigateTab('fulfillment')}
          className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs hover:border-[#0F766E]/50 hover:shadow-xs transition-all cursor-pointer space-y-2 group"
        >
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>در حال آماده‌سازی</span>
            <div className="w-7 h-7 rounded-lg bg-teal-50 text-[#0F766E] border border-teal-200 flex items-center justify-center">
              <PackageCheck className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-slate-900 text-lg font-bold font-mono">
            {preparing.length.toLocaleString('fa-IR')} <span className="text-xs font-normal text-slate-500">سفارش</span>
          </div>
          <div className="text-[10px] text-[#0F766E] bg-teal-50 px-2 py-0.5 rounded-md inline-block border border-teal-200 font-medium">
            پرداخت‌شده / در حال بسته‌بندی
          </div>
        </div>

        {/* KPI 3: آماده تحویل به پیک */}
        <div
          onClick={() => onNavigateTab('fulfillment')}
          className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs hover:border-[#0F766E]/50 hover:shadow-xs transition-all cursor-pointer space-y-2 group"
        >
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>آماده تحویل به سفیر</span>
            <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 border border-blue-200 flex items-center justify-center">
              <Truck className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-slate-900 text-lg font-bold font-mono">
            {readyForDispatch.length.toLocaleString('fa-IR')} <span className="text-xs font-normal text-slate-500">سفارش</span>
          </div>
          <div className="text-[10px] text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md inline-block border border-blue-200 font-medium">
            منتظر استعلام کد تحویل سفیر
          </div>
        </div>

        {/* KPI 4: تحویل‌شده امروز */}
        <div
          onClick={() => onNavigateTab('finance')}
          className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs hover:border-[#0F766E]/50 hover:shadow-xs transition-all cursor-pointer space-y-2 group"
        >
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>گردش مالی تحویل امروز</span>
            <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center">
              <CheckCircle2 className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-slate-900 text-lg font-bold font-mono">
            {(completedValue || 5150000).toLocaleString('fa-IR')} <span className="text-xs font-normal text-slate-500">تومان</span>
          </div>
          <div className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md inline-block border border-emerald-200 font-medium">
            بر اساس اسناد تحویل ممهور EDR
          </div>
        </div>

      </div>

      {/* 2. MAIN DATA TABLE */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
        
        {/* Table Toolbar */}
        <div className="p-4 bg-slate-50/70 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#0F766E]" />
            <h3 className="text-xs font-bold text-slate-800">
              درخواست‌های ورودی جهت اعلام موجودی
            </h3>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-teal-50 text-[#0F766E] border border-teal-200">
              {newRequests.length} درخواست جدید
            </span>
          </div>

          <button
            type="button"
            onClick={() => onNavigateTab('new-requests')}
            className="text-xs font-bold text-[#0F766E] hover:text-teal-900 flex items-center gap-1 cursor-pointer"
          >
            <span>مشاهده صف کامل</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Table View */}
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">شناسه سفارش / نسخه</th>
                <th className="py-3 px-4">کد رهگیری بیمار</th>
                <th className="py-3 px-4">نوع بیمه & زنجیره سرد</th>
                <th className="py-3 px-4">تعداد اقلام</th>
                <th className="py-3 px-4">مهلت باقیمانده</th>
                <th className="py-3 px-4 text-center">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {newRequests.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-400">
                    در حال حاضر درخواست جدیدی در صف انتظار نیست.
                  </td>
                </tr>
              ) : (
                newRequests.map((order) => (
                  <tr
                    key={order.id}
                    className="hover:bg-slate-50/80 transition-colors h-12"
                  >
                    <td className="py-3 px-4">
                      <div className="font-mono font-bold text-slate-900">{order.id}</div>
                      <div className="text-[10px] text-slate-400 font-mono">{order.prescriptionCode}</div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-medium text-slate-900">{order.patientCode}</div>
                      <div className="text-[10px] text-slate-400 font-mono">{order.patientMaskedNationalId}</div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="text-slate-700 font-medium">{order.insuranceName}</div>
                      {order.hasColdChain && (
                        <span className="text-[10px] text-sky-800 bg-sky-50 px-1.5 py-0.5 rounded border border-sky-200 mt-0.5 inline-flex items-center gap-1">
                          <Snowflake className="w-3 h-3 text-sky-600" />
                          زنجیره سرد (۲-۸°C)
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-slate-700">
                      <span className="font-bold">{order.items.length} قلم دارو</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-amber-50 text-amber-800 border border-amber-200">
                        ۰۴:۵۹
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <button
                        type="button"
                        onClick={() => onSelectOrderForReview(order)}
                        className="px-3.5 py-1.5 bg-[#0F766E] hover:bg-teal-800 text-white font-bold rounded-lg transition-colors cursor-pointer text-xs shadow-2xs flex items-center gap-1.5 mx-auto"
                      >
                        <Send className="w-3 h-3" />
                        <span>بررسی و اعلام موجودی</span>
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
