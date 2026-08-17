import React, { useState } from 'react';
import { 
  Receipt, 
  Download, 
  Filter, 
  CheckCircle2, 
  Clock, 
  RotateCcw, 
  Building2, 
  Calendar, 
  DollarSign,
  FileSpreadsheet,
  Printer,
  Eye
} from 'lucide-react';
import { SettlementRecord } from '../../../types/insurance';
import { formatRial, formatToman, toFarsiDigits, downloadCSV } from '../../../lib/insuranceFormatters';
import { PrintableInvoiceModal } from './PrintableInvoiceModal';

interface SettlementReportsViewProps {
  settlements: SettlementRecord[];
}

export const SettlementReportsView: React.FC<SettlementReportsViewProps> = ({ settlements }) => {
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');
  const [selectedSettlementForInvoice, setSelectedSettlementForInvoice] = useState<SettlementRecord | null>(null);

  // Filtered settlements
  const filtered = settlements.filter((s) => {
    if (selectedStatus === 'ALL') return true;
    return s.status === selectedStatus;
  });

  // Calculate totals
  const totalBaseOutlay = filtered.reduce((acc, curr) => acc + curr.baseShareAmount, 0);
  const totalSupplementaryOutlay = filtered.reduce((acc, curr) => acc + curr.supplementaryShareAmount, 0);
  const totalReconciledCovered = filtered.reduce((acc, curr) => acc + curr.totalCoveredAmount, 0);

  // CSV Export Handler
  const handleExportCSV = () => {
    const headers = [
      'شناسه تسویه',
      'شناسه سفارش',
      'شناسه پرونده',
      'تاریخ',
      'نام داروخانه',
      'کد داروخانه',
      'سهم بیمه پایه (ریال)',
      'سهم بیمه تکمیلی (ریال)',
      'جمع تعهد پرداختی بیمه (ریال)',
      'وضعیت تسویه',
      'کد پیگیری تراکنش'
    ];

    const rows = filtered.map((s) => [
      s.id,
      s.orderId,
      s.claimId,
      s.date,
      s.pharmacyName,
      s.pharmacyCode,
      s.baseShareAmount,
      s.supplementaryShareAmount,
      s.totalCoveredAmount,
      s.status === 'SETTLED' ? 'تسویه‌شده' : s.status === 'PENDING' ? 'در انتظار تسویه' : 'در بازه مرجوعی (۳ ساعت)',
      s.transactionRef || '---'
    ]);

    downloadCSV(`گزارش_تسویه‌حساب_بیمه‌ای_${new Date().toISOString().slice(0, 10)}.csv`, headers, rows);
  };

  const getStatusBadge = (status: SettlementRecord['status']) => {
    switch (status) {
      case 'SETTLED':
        return (
          <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-1 rounded-md text-[11px] font-bold inline-flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            تسویه‌شده پایا/ساتنا
          </span>
        );
      case 'RETURN_WINDOW_3H':
        return (
          <span className="bg-amber-50 text-amber-700 border border-amber-200 px-2.5 py-1 rounded-md text-[11px] font-bold inline-flex items-center gap-1">
            <RotateCcw className="w-3.5 h-3.5 text-amber-600" />
            در بازه مرجوعی (۳ ساعت)
          </span>
        );
      default:
        return (
          <span className="bg-amber-50 text-amber-700 border border-amber-200 px-2.5 py-1 rounded-md text-[11px] font-bold inline-flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-amber-600" />
            در انتظار تسویه
          </span>
        );
    }
  };

  return (
    <div id="settlement-reports-wrapper" className="space-y-6 dir-rtl font-['Vazirmatn']">
      
      {/* Header Banner */}
      <div className="bg-white p-6 rounded-xl border border-[#E2E8F0] shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-base font-bold text-slate-800 flex items-center gap-2">
            <Receipt className="w-5 h-5 text-teal-700" />
            <span>گزارش جامع تسویه‌حساب مالی با داروخانه‌ها و پلتفرم</span>
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            ریز کارکرد و مبالغ سهم پرداختی بیمه پایه و تکمیلی به تفکیک داروخانه و وضعیت واریز
          </p>
        </div>

        <button
          id="btn-export-csv"
          onClick={handleExportCSV}
          className="px-4 py-2 bg-teal-700 hover:bg-teal-800 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shrink-0 shadow-2xs"
        >
          <FileSpreadsheet className="w-4 h-4" />
          <span>دانلود فایل گزارش تسویه (CSV)</span>
        </button>
      </div>

      {/* Summary KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        <div className="bg-white p-5 rounded-xl border border-[#E2E8F0] shadow-xs space-y-2">
          <div className="text-[10px] font-bold text-slate-500">جمع پرداختی بیمه پایه</div>
          <div className="text-2xl font-bold text-slate-800 font-mono">
            {formatRial(totalBaseOutlay)}
          </div>
          <div className="text-xs text-teal-700 font-semibold">{formatToman(totalBaseOutlay)}</div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-[#E2E8F0] shadow-xs space-y-2">
          <div className="text-[10px] font-bold text-slate-500">جمع پرداختی بیمه تکمیلی</div>
          <div className="text-2xl font-bold text-teal-800 font-mono">
            {formatRial(totalSupplementaryOutlay)}
          </div>
          <div className="text-xs text-teal-700 font-semibold">{formatToman(totalSupplementaryOutlay)}</div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-[#E2E8F0] shadow-xs space-y-2">
          <div className="text-[10px] font-bold text-slate-500">مجموع کل پرداختی سازمان</div>
          <div className="text-2xl font-bold text-slate-900 font-mono">
            {formatRial(totalReconciledCovered)}
          </div>
          <div className="text-xs text-slate-700 font-bold">{formatToman(totalReconciledCovered)}</div>
        </div>

      </div>

      {/* Filter Controls Bar */}
      <div className="bg-white p-4 rounded-xl border border-[#E2E8F0] shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
            <Filter className="w-4 h-4 text-teal-700" />
            <span>فیلتر وضعیت:</span>
          </div>
          <select
            id="select-settlement-status"
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="p-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:border-teal-700 cursor-pointer"
          >
            <option value="ALL">همه وضعیت‌ها</option>
            <option value="SETTLED">تسویه‌شده</option>
            <option value="PENDING">در انتظار تسویه</option>
            <option value="RETURN_WINDOW_3H">در بازه مرجوعی (۳ ساعت)</option>
          </select>
        </div>

        <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
          <Calendar className="w-4 h-4 text-teal-700" />
          <span>دوره مالی جاری: <strong className="text-slate-800">مرداد ماه ۱۴۰۵</strong></span>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table id="settlement-table" className="w-full text-right border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-600 font-semibold border-b border-[#E2E8F0]">
                <th className="py-3 px-4">شناسه تسویه / سفارش</th>
                <th className="py-3 px-4">تاریخ ثبت</th>
                <th className="py-3 px-4">نام و کد داروخانه</th>
                <th className="py-3 px-4">سهم بیمه پایه (ریال)</th>
                <th className="py-3 px-4">سهم بیمه تکمیلی (ریال)</th>
                <th className="py-3 px-4 font-bold text-slate-900">جمع پرداختی (ریال)</th>
                <th className="py-3 px-4">وضعیت تسویه</th>
                <th className="py-3 px-4 text-center">صورتحساب</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((s) => (
                <tr key={s.id} className="hover:bg-slate-50/80 transition-colors h-12">
                  <td className="py-3 px-4 font-mono font-bold text-slate-900">
                    <div>{s.id}</div>
                    <div className="text-[10px] text-slate-400 font-mono">{s.orderId}</div>
                  </td>
                  <td className="py-3 px-4 font-mono font-semibold text-slate-700">
                    {s.date}
                  </td>
                  <td className="py-3 px-4">
                    <div className="font-bold text-slate-800">{s.pharmacyName}</div>
                    <div className="text-[10px] text-slate-400 font-mono">کد: {s.pharmacyCode}</div>
                  </td>
                  <td className="py-3 px-4 font-bold text-slate-800 font-mono">
                    {formatRial(s.baseShareAmount)}
                  </td>
                  <td className="py-3 px-4 font-bold text-teal-800 font-mono">
                    {formatRial(s.supplementaryShareAmount)}
                  </td>
                  <td className="py-3 px-4 font-bold text-slate-900 font-mono">
                    {formatRial(s.totalCoveredAmount)}
                  </td>
                  <td className="py-3 px-4">
                    {getStatusBadge(s.status)}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <button
                      onClick={() => setSelectedSettlementForInvoice(s)}
                      className="px-2.5 py-1 bg-slate-50 hover:bg-teal-700 hover:text-white text-slate-700 border border-slate-200 rounded-lg text-[11px] font-bold flex items-center gap-1 mx-auto transition-colors cursor-pointer shadow-2xs"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>صورتحساب</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Printable Invoice Modal */}
      {selectedSettlementForInvoice && (
        <PrintableInvoiceModal
          settlement={selectedSettlementForInvoice}
          onClose={() => setSelectedSettlementForInvoice(null)}
        />
      )}

    </div>
  );
};
