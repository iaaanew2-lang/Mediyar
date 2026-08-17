import React, { useState } from 'react';
import {
  Receipt,
  DollarSign,
  Search,
  Download,
  CheckCircle2,
  Clock,
  ChevronDown,
  ChevronUp,
  FileSpreadsheet,
  Building2,
  ShieldCheck
} from 'lucide-react';
import { FinanceTransaction, MonthlySettlementStatement } from '@/src/types/pharmacy';

interface FinanceModuleProps {
  transactions: FinanceTransaction[];
  monthlyStatements: MonthlySettlementStatement[];
}

export const FinanceModule: React.FC<FinanceModuleProps> = ({
  transactions,
  monthlyStatements
}) => {
  // Clean segmented pill switch: 'EDR' | 'SETTLEMENTS'
  const [activeTab, setActiveTab] = useState<'EDR' | 'SETTLEMENTS'>('EDR');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'SETTLED' | 'PENDING'>('ALL');
  const [expandedStatementId, setExpandedStatementId] = useState<string | null>(
    monthlyStatements[0]?.id || null
  );

  // Top KPI Calculations
  const totalTurnover = transactions.reduce((acc, t) => acc + t.totalAmount, 0);
  const directPatientCash = transactions.reduce((acc, t) => acc + t.patientShare, 0);
  const baseInsuranceDue = transactions.reduce((acc, t) => acc + t.baseInsuranceShare, 0);
  const suppInsuranceDue = transactions.reduce(
    (acc, t) => acc + t.supplementaryInsuranceShare,
    0
  );

  // Filtered transactions for EDR tab
  const filteredTransactions = transactions.filter((t) => {
    const q = searchTerm.trim().toLowerCase();
    const matchesSearch =
      !q ||
      t.id.toLowerCase().includes(q) ||
      t.orderId.toLowerCase().includes(q) ||
      t.prescriptionCode.toLowerCase().includes(q) ||
      t.insuranceType.toLowerCase().includes(q);

    const matchesStatus =
      statusFilter === 'ALL'
        ? true
        : statusFilter === 'SETTLED'
        ? t.settlementStatus === 'SETTLED'
        : t.settlementStatus === 'PENDING_SETTLEMENT';

    return matchesSearch && matchesStatus;
  });

  // Filtered statements for Monthly Settlements tab
  const filteredStatements = monthlyStatements.filter((stmt) => {
    const q = searchTerm.trim().toLowerCase();
    return (
      !q ||
      stmt.id.toLowerCase().includes(q) ||
      stmt.monthName.toLowerCase().includes(q) ||
      stmt.referenceNumber.toLowerCase().includes(q)
    );
  });

  const toggleStatementAccordion = (id: string) => {
    setExpandedStatementId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="space-y-6 dir-rtl text-right font-['Vazirmatn',sans-serif]">
      
      {/* 1. TOP KPI SUMMARY (4 Sleek Cards for Total Turnover, Direct Patient Cash, Base Insurance Due, and Supplementary Insurance Due) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* KPI 1: Total Turnover */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>کل گردش مالی ثبت‌شده</span>
            <div className="w-7 h-7 rounded-lg bg-teal-50 text-[#0F766E] border border-teal-200 flex items-center justify-center">
              <Receipt className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-slate-900 text-lg font-bold font-mono">
            {totalTurnover.toLocaleString('fa-IR')} <span className="text-xs font-normal text-slate-500">تومان</span>
          </div>
          <div className="text-[10px] text-[#0F766E] bg-teal-50 px-2 py-0.5 rounded-md inline-block border border-teal-200 font-medium">
            بر اساس اسناد تحویل EDR
          </div>
        </div>

        {/* KPI 2: Direct Patient Cash */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>سهم نقدی بیمار</span>
            <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center">
              <DollarSign className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-slate-900 text-lg font-bold font-mono">
            {directPatientCash.toLocaleString('fa-IR')} <span className="text-xs font-normal text-slate-500">تومان</span>
          </div>
          <div className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md inline-block border border-emerald-200 font-medium">
            دریافتی آنلاین و کیف پول
          </div>
        </div>

        {/* KPI 3: Base Insurance Due */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>مطالبات بیمه پایه</span>
            <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 border border-blue-200 flex items-center justify-center">
              <ShieldCheck className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-slate-900 text-lg font-bold font-mono">
            {baseInsuranceDue.toLocaleString('fa-IR')} <span className="text-xs font-normal text-slate-500">تومان</span>
          </div>
          <div className="text-[10px] text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md inline-block border border-blue-200 font-medium">
            بیمه سلامت و تأمین اجتماعی
          </div>
        </div>

        {/* KPI 4: Supplementary Insurance Due */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>مطالبات بیمه تکمیلی</span>
            <div className="w-7 h-7 rounded-lg bg-purple-50 text-purple-600 border border-purple-200 flex items-center justify-center">
              <Building2 className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-slate-900 text-lg font-bold font-mono">
            {suppInsuranceDue.toLocaleString('fa-IR')} <span className="text-xs font-normal text-slate-500">تومان</span>
          </div>
          <div className="text-[10px] text-purple-700 bg-purple-50 px-2 py-0.5 rounded-md inline-block border border-purple-200 font-medium">
            حواله تسویه ماهانه
          </div>
        </div>

      </div>

      {/* 2. CLEAN TAB CONTROLS & FILTER TOOLBAR */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Simple Segmented Pill Switch: [ریز تراکنش‌های اسناد EDR] vs [صورت‌حساب‌های ماهانه تسویه] */}
        <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
          <button
            type="button"
            onClick={() => setActiveTab('EDR')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'EDR'
                ? 'bg-[#0F766E] text-white shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            ریز تراکنش‌های اسناد EDR
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('SETTLEMENTS')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'SETTLEMENTS'
                ? 'bg-[#0F766E] text-white shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            صورت‌حساب‌های ماهانه تسویه
          </button>
        </div>

        {/* Search & Status Filter */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute right-3 top-2.5 pointer-events-none" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="جستجوی کد سند، نسخه، بیمه..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pr-9 pl-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-[#0F766E] transition-all"
            />
          </div>

          {activeTab === 'EDR' && (
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
              {[
                { id: 'ALL', label: 'همه' },
                { id: 'SETTLED', label: 'تسویه‌شده' },
                { id: 'PENDING', label: 'در انتظار تسویه' },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setStatusFilter(f.id as any)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    statusFilter === f.id
                      ? 'bg-white text-[#0F766E] shadow-2xs font-extrabold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Export Button */}
        <div className="w-full md:w-auto flex justify-end">
          <button
            type="button"
            onClick={() => alert('خروجی اکسل گزارش‌های مالی داروخانه با موفقیت صادر شد.')}
            className="px-3.5 py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold rounded-xl border border-slate-200 transition-all cursor-pointer text-xs flex items-center gap-1.5 shadow-2xs"
          >
            <Download className="w-3.5 h-3.5 text-slate-500" />
            <span>خروجی اکسل اسناد</span>
          </button>
        </div>
      </div>

      {/* 3. HIGH-DENSITY DATA TABLE */}
      {activeTab === 'EDR' ? (
        <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-right text-xs">
              <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4">شناسه سند EDR</th>
                  <th className="py-3 px-4">شناسه سفارش / نسخه</th>
                  <th className="py-3 px-4">تاریخ و زمان</th>
                  <th className="py-3 px-4 text-left">مبلغ کل (تومان)</th>
                  <th className="py-3 px-4 text-left">سهم بیمار</th>
                  <th className="py-3 px-4 text-left">سهم بیمه پایه</th>
                  <th className="py-3 px-4 text-left">سهم بیمه تکمیلی</th>
                  <th className="py-3 px-4 text-center">وضعیت تسویه</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredTransactions.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-10 text-center text-slate-400">
                      هیچ سندی با معیارهای جستجوی فعلی یافت نشد.
                    </td>
                  </tr>
                ) : (
                  filteredTransactions.map((tx) => (
                    <tr
                      key={tx.id}
                      className="hover:bg-slate-50/80 transition-colors h-12"
                    >
                      <td className="py-3 px-4 font-mono font-bold text-[#0F766E]">
                        {tx.id}
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-mono font-bold text-slate-900">{tx.orderId}</div>
                        <div className="text-[10px] text-slate-400 font-mono">{tx.prescriptionCode}</div>
                      </td>
                      <td className="py-3 px-4 text-slate-600 text-[11px]">
                        {tx.date}
                      </td>
                      <td className="py-3 px-4 font-mono font-bold text-slate-900 text-left">
                        {tx.totalAmount.toLocaleString('fa-IR')}
                      </td>
                      <td className="py-3 px-4 font-mono text-emerald-700 font-bold text-left">
                        {tx.patientShare.toLocaleString('fa-IR')}
                      </td>
                      <td className="py-3 px-4 font-mono text-blue-700 text-left">
                        {tx.baseInsuranceShare.toLocaleString('fa-IR')}
                      </td>
                      <td className="py-3 px-4 font-mono text-purple-700 text-left">
                        {tx.supplementaryInsuranceShare.toLocaleString('fa-IR')}
                      </td>
                      <td className="py-3 px-4 text-center">
                        {tx.settlementStatus === 'SETTLED' ? (
                          <span className="px-2.5 py-1 rounded-md text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 inline-flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" />
                            تسویه‌شده (پایا)
                          </span>
                        ) : (
                          <span className="px-2.5 py-1 rounded-md text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200 inline-flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            در انتظار تسویه
                          </span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* MONTHLY STATEMENTS VIEW */
        <div className="space-y-3">
          {filteredStatements.length === 0 ? (
            <div className="bg-white p-10 rounded-xl border border-slate-200 text-center text-slate-400 text-xs">
              هیچ صورت‌حساب ماهانه‌ای یافت نشد.
            </div>
          ) : (
            filteredStatements.map((statement) => {
              const isExpanded = expandedStatementId === statement.id;
              return (
                <div
                  key={statement.id}
                  className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden transition-all"
                >
                  <div
                    onClick={() => toggleStatementAccordion(statement.id)}
                    className="p-4 bg-slate-50/70 hover:bg-slate-100/90 flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer border-b border-slate-200"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-teal-100 text-[#0F766E] flex items-center justify-center font-bold text-xs shrink-0">
                        <FileSpreadsheet className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-slate-900">
                          صورت‌حساب جامع تسویه: {statement.monthName}
                        </h4>
                        <p className="text-[10px] text-slate-500 mt-0.5">
                          شماره مرجع پایا: <span className="font-mono font-bold text-slate-700">{statement.referenceNumber}</span> • تاریخ واریز: {statement.payoutDate}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-4">
                      <div className="text-left">
                        <span className="text-[10px] text-slate-400 block">مبلغ کل تسویه‌شده</span>
                        <span className="text-sm font-extrabold text-[#0F766E] font-mono">
                          {(statement.baseInsurancePayout + statement.supplementaryInsurancePayout).toLocaleString('fa-IR')} تومان
                        </span>
                      </div>

                      <div className="p-1 text-slate-400">
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </div>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="p-4 space-y-4 bg-white">
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                        <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                          <span className="text-slate-500 text-[10px] block">تعداد کل اسناد تحویل EDR:</span>
                          <span className="font-bold text-slate-800 mt-1 block font-mono">
                            {statement.totalOrdersCount} نسخه
                          </span>
                        </div>
                        <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                          <span className="text-slate-500 text-[10px] block">سهم پرداختی بیمه پایه:</span>
                          <span className="font-bold text-blue-700 mt-1 block font-mono">
                            {statement.baseInsurancePayout.toLocaleString('fa-IR')} تومان
                          </span>
                        </div>
                        <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                          <span className="text-slate-500 text-[10px] block">سهم پرداختی بیمه تکمیلی:</span>
                          <span className="font-bold text-purple-700 mt-1 block font-mono">
                            {statement.supplementaryInsurancePayout.toLocaleString('fa-IR')} تومان
                          </span>
                        </div>
                        <div className="p-3 bg-teal-50/50 rounded-lg border border-teal-200">
                          <span className="text-[#0F766E] text-[10px] font-bold block">مجموع دریافتی شبا داروخانه:</span>
                          <span className="font-extrabold text-[#0F766E] mt-1 block font-mono">
                            {(statement.baseInsurancePayout + statement.supplementaryInsurancePayout).toLocaleString('fa-IR')} تومان
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      )}

    </div>
  );
};
