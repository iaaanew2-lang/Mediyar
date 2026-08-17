import React from 'react';
import { 
  Clock, 
  CheckCircle2, 
  Receipt, 
  XCircle, 
  AlertTriangle, 
  FileText, 
  Search, 
  ArrowUpRight, 
  ArrowDownRight, 
  Building2, 
  Activity, 
  Eye, 
  Check, 
  Ban,
  ShieldCheck
} from 'lucide-react';
import { ClaimRecord, ClaimStatus } from '../../../types/insurance';
import { formatRial, formatToman, toFarsiDigits } from '../../../lib/insuranceFormatters';

interface DashboardViewProps {
  claims: ClaimRecord[];
  onSelectClaim: (claim: ClaimRecord) => void;
  onNavigateToQueue: (statusFilter?: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  claims,
  onSelectClaim,
  onNavigateToQueue,
}) => {
  // Calculations
  const pendingClaims = claims.filter((c) => c.status === 'PENDING');
  const approvedClaims = claims.filter((c) => c.status === 'APPROVED');
  const rejectedClaims = claims.filter((c) => c.status === 'REJECTED' || c.status === 'VOIDED');

  const totalApprovedOutlay = claims
    .filter((c) => c.status === 'APPROVED')
    .reduce((acc, curr) => acc + curr.totalBaseShare + curr.totalSupplementaryShare, 0);

  const pendingAmount = pendingClaims.reduce((acc, curr) => acc + curr.totalGrossPrice, 0);

  return (
    <div id="dashboard-view-wrapper" className="space-y-6 dir-rtl font-['Vazirmatn']">
      
      {/* 1. KPI SUMMARY CARDS (4-Column Grid, Clean & Muted) */}
      <div id="kpi-cards-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* KPI 1: Pending Claims */}
        <div 
          id="kpi-card-pending"
          onClick={() => onNavigateToQueue('PENDING')}
          className="bg-white p-4 border border-[#E2E8F0] rounded-xl shadow-xs hover:border-teal-500/50 hover:shadow-sm transition-all cursor-pointer space-y-2 group"
        >
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>در انتظار بررسی کارشناس</span>
            <div className="w-7 h-7 rounded-lg bg-amber-50 text-amber-600 border border-amber-200 flex items-center justify-center">
              <Clock className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-slate-800 text-lg font-bold">
            {toFarsiDigits(pendingClaims.length)} <span className="text-xs font-normal text-slate-500">پرونده</span>
          </div>
          <div className="text-[10px] text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md inline-block border border-amber-200/60 font-medium">
            مبلغ کل: {formatToman(pendingAmount)}
          </div>
        </div>

        {/* KPI 2: Approved Claims */}
        <div 
          id="kpi-card-approved"
          onClick={() => onNavigateToQueue('APPROVED')}
          className="bg-white p-4 border border-[#E2E8F0] rounded-xl shadow-xs hover:border-teal-500/50 hover:shadow-sm transition-all cursor-pointer space-y-2 group"
        >
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>تأییدشده دوره جاری</span>
            <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center">
              <CheckCircle2 className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-slate-800 text-lg font-bold">
            {toFarsiDigits(approvedClaims.length + 154)} <span className="text-xs font-normal text-slate-500">پرونده</span>
          </div>
          <div className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md inline-block border border-emerald-200/60 font-medium">
            دارای کد رهگیری سپاس
          </div>
        </div>

        {/* KPI 3: Total Insurance Outlay */}
        <div 
          id="kpi-card-outlay"
          onClick={() => onNavigateToQueue()}
          className="bg-white p-4 border border-[#E2E8F0] rounded-xl shadow-xs hover:border-teal-500/50 hover:shadow-sm transition-all cursor-pointer space-y-2 group"
        >
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>کل تعهدات پرداخت بیمه</span>
            <div className="w-7 h-7 rounded-lg bg-teal-50 text-teal-700 border border-teal-200 flex items-center justify-center">
              <Receipt className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-slate-800 text-lg font-bold">
            {formatToman(totalApprovedOutlay + 1245000000)}
          </div>
          <div className="text-[10px] text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md inline-block border border-teal-200/60 font-medium">
            مجموع سهم بیمه پایه و تکمیلی
          </div>
        </div>

        {/* KPI 4: Rejected/Voided Claims */}
        <div 
          id="kpi-card-rejected"
          onClick={() => onNavigateToQueue('REJECTED')}
          className="bg-white p-4 border border-[#E2E8F0] rounded-xl shadow-xs hover:border-teal-500/50 hover:shadow-sm transition-all cursor-pointer space-y-2 group"
        >
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>درخواست‌های رد شده</span>
            <div className="w-7 h-7 rounded-lg bg-rose-50 text-rose-600 border border-rose-200 flex items-center justify-center">
              <XCircle className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-slate-800 text-lg font-bold">
            {toFarsiDigits(rejectedClaims.length + 9)} <span className="text-xs font-normal text-slate-500">پرونده</span>
          </div>
          <div className="text-[10px] text-rose-700 bg-rose-50 px-2 py-0.5 rounded-md inline-block border border-rose-200/60 font-medium">
            عدم تطابق مدارک یا انقضا
          </div>
        </div>

      </div>

      {/* 2. DATA TABLE: PENDING QUEUE */}
      <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-xs overflow-hidden">
        {/* Table Toolbar */}
        <div className="p-4 bg-slate-50/70 border-b border-[#E2E8F0] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-teal-700" />
            <h2 className="font-bold text-xs text-slate-800">
              صف فوری پرونده‌های در انتظار ارزیابی کارشناس
            </h2>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 border border-amber-200">
              {toFarsiDigits(pendingClaims.length)} پرونده
            </span>
          </div>

          <button
            id="btn-view-all-queue"
            onClick={() => onNavigateToQueue()}
            className="text-xs text-teal-800 hover:text-teal-950 font-bold flex items-center gap-1 cursor-pointer transition-colors"
          >
            <span>مشاهده کارتابل کامل</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto">
          <table id="dashboard-queue-table" className="w-full text-right border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-600 font-semibold border-b border-[#E2E8F0]">
                <th className="py-3 px-4">شناسه پرونده</th>
                <th className="py-3 px-4">بیمار / کد ملی</th>
                <th className="py-3 px-4">داروخانه</th>
                <th className="py-3 px-4">وضعیت خاص</th>
                <th className="py-3 px-4">مبلغ کل (تومان)</th>
                <th className="py-3 px-4">وضعیت پرونده</th>
                <th className="py-3 px-4 text-center">اقدام</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {pendingClaims.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-400">
                    هیچ پرونده‌ای در صف بررسی وجود ندارد.
                  </td>
                </tr>
              ) : (
                pendingClaims.slice(0, 5).map((claim) => (
                  <tr 
                    key={claim.id} 
                    className="hover:bg-slate-50/80 transition-colors h-12"
                  >
                    <td className="py-3 px-4 font-mono font-bold text-slate-900">
                      {claim.id}
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-medium text-slate-900">{claim.patientName}</div>
                      <div className="text-[10px] text-slate-400 font-mono">{claim.patientNationalId}</div>
                    </td>
                    <td className="py-3 px-4 text-slate-600">
                      {claim.pharmacyName}
                    </td>
                    <td className="py-3 px-4">
                      {claim.specialDisease !== 'NONE' ? (
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-teal-50 text-teal-800 border border-teal-200">
                          بیمار خاص
                        </span>
                      ) : (
                        <span className="text-slate-400 text-[10px]">عادی</span>
                      )}
                    </td>
                    <td className="py-3 px-4 font-mono font-bold text-slate-800">
                      {formatToman(claim.totalGrossPrice)}
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2.5 py-1 rounded-md text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200 inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        در انتظار بررسی
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <button
                        type="button"
                        onClick={() => onSelectClaim(claim)}
                        className="px-3 py-1 bg-teal-700 hover:bg-teal-800 text-white rounded-lg font-bold text-xs transition-colors cursor-pointer shadow-2xs"
                      >
                        ارزیابی سند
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
