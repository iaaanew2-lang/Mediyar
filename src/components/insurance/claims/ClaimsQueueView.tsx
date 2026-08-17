import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  FileText, 
  Eye, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle, 
  Ban, 
  Activity, 
  Download,
  RotateCcw
} from 'lucide-react';
import { ClaimRecord, ClaimStatus } from '../../../types/insurance';
import { formatRial, formatToman, toFarsiDigits } from '../../../lib/insuranceFormatters';

interface ClaimsQueueViewProps {
  claims: ClaimRecord[];
  onSelectClaim: (claim: ClaimRecord) => void;
  initialFilter?: string;
}

export const ClaimsQueueView: React.FC<ClaimsQueueViewProps> = ({
  claims,
  onSelectClaim,
  initialFilter = 'ALL',
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatusTab, setSelectedStatusTab] = useState<string>(initialFilter);
  const [selectedDiseaseFilter, setSelectedDiseaseFilter] = useState<string>('ALL');

  // Filter Logic
  const filteredClaims = claims.filter((claim) => {
    // Search Term Filter
    const matchesSearch =
      claim.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      claim.prescriptionRefCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      claim.patientNationalId.includes(searchTerm) ||
      claim.patientName.includes(searchTerm) ||
      claim.pharmacyName.includes(searchTerm) ||
      claim.orderId.toLowerCase().includes(searchTerm.toLowerCase());

    // Status Filter
    let matchesStatus = true;
    if (selectedStatusTab === 'PENDING') {
      matchesStatus = claim.status === 'PENDING';
    } else if (selectedStatusTab === 'APPROVED') {
      matchesStatus = claim.status === 'APPROVED';
    } else if (selectedStatusTab === 'REJECTED') {
      matchesStatus = claim.status === 'REJECTED' || claim.status === 'VOIDED';
    } else if (selectedStatusTab === 'SPECIAL') {
      matchesStatus = claim.specialDisease !== 'NONE';
    }

    // Special Disease Filter Dropdown
    let matchesDisease = true;
    if (selectedDiseaseFilter !== 'ALL') {
      matchesDisease = claim.specialDisease === selectedDiseaseFilter;
    }

    return matchesSearch && matchesStatus && matchesDisease;
  });

  const getStatusBadge = (status: ClaimStatus) => {
    switch (status) {
      case 'APPROVED':
        return (
          <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-1 rounded-md text-[11px] font-bold inline-flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            تأییدشده
          </span>
        );
      case 'REJECTED':
        return (
          <span className="bg-rose-50 text-rose-700 border border-rose-200 px-2.5 py-1 rounded-md text-[11px] font-bold inline-flex items-center gap-1">
            <XCircle className="w-3.5 h-3.5 text-rose-600" />
            ردشده
          </span>
        );
      case 'VOIDED':
        return (
          <span className="bg-slate-100 text-slate-700 border border-slate-200 px-2.5 py-1 rounded-md text-[11px] font-bold inline-flex items-center gap-1">
            <Ban className="w-3.5 h-3.5 text-slate-500" />
            باطل‌شده
          </span>
        );
      default:
        return (
          <span className="bg-amber-50 text-amber-700 border border-amber-200 px-2.5 py-1 rounded-md text-[11px] font-bold inline-flex items-center gap-1">
            <FileText className="w-3.5 h-3.5 text-amber-600" />
            در انتظار بررسی
          </span>
        );
    }
  };

  return (
    <div id="claims-queue-wrapper" className="space-y-6 dir-rtl font-['Vazirmatn']">
      
      {/* Action & Filter Toolbar */}
      <div className="bg-white p-4 rounded-xl border border-[#E2E8F0] shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Right: Search Input (w-72) */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute right-3 top-2.5 pointer-events-none" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="جستجوی کد ملی، داروخانه، شناسه..."
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pr-9 pl-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600 transition-all font-sans"
          />
        </div>

        {/* Middle: Quick Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto justify-center">
          {[
            { id: 'ALL', label: 'همه پرونده‌ها' },
            { id: 'PENDING', label: 'در انتظار بررسی' },
            { id: 'APPROVED', label: 'تأییدشده' },
            { id: 'REJECTED', label: 'ردشده / باطل' },
            { id: 'SPECIAL', label: 'بیماران خاص' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedStatusTab(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                selectedStatusTab === tab.id
                  ? 'bg-teal-700 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Left: Export Button */}
        <div className="w-full md:w-auto flex justify-end">
          <button
            type="button"
            onClick={() => alert('خروجی اکسل گزارش اسناد بیمه آماده گردید.')}
            className="px-3.5 py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold rounded-xl border border-slate-200 transition-all cursor-pointer text-xs flex items-center gap-1.5 shadow-2xs"
          >
            <Download className="w-3.5 h-3.5 text-slate-500" />
            <span>خروجی اکسل</span>
          </button>
        </div>
      </div>

      {/* Table Container */}
      <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table id="claims-data-table" className="w-full text-right border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-600 font-semibold border-b border-[#E2E8F0]">
                <th className="py-3 px-4">شناسه پرونده</th>
                <th className="py-3 px-4">کد رهگیری سپاس</th>
                <th className="py-3 px-4">بیمار / کد ملی</th>
                <th className="py-3 px-4">داروخانه طرف قرارداد</th>
                <th className="py-3 px-4">سهم پایه (تومان)</th>
                <th className="py-3 px-4">سهم تکمیلی (تومان)</th>
                <th className="py-3 px-4">وضعیت</th>
                <th className="py-3 px-4 text-center">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredClaims.length === 0 ? (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-slate-400">
                    هیچ پرونده‌ای مطابق فیلترهای انتخابی یافت نشد.
                  </td>
                </tr>
              ) : (
                filteredClaims.map((claim) => (
                  <tr 
                    key={claim.id} 
                    className="hover:bg-slate-50/80 transition-colors h-12"
                  >
                    <td className="py-3 px-4 font-mono font-bold text-slate-900">
                      {claim.id}
                    </td>
                    <td className="py-3 px-4 font-mono text-slate-600">
                      {claim.prescriptionRefCode}
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-medium text-slate-900">{claim.patientName}</div>
                      <div className="text-[10px] text-slate-400 font-mono">{claim.patientNationalId}</div>
                    </td>
                    <td className="py-3 px-4 text-slate-700">
                      {claim.pharmacyName}
                    </td>
                    <td className="py-3 px-4 font-mono font-bold text-slate-800">
                      {formatToman(claim.totalBaseShare)}
                    </td>
                    <td className="py-3 px-4 font-mono font-bold text-teal-800">
                      {formatToman(claim.totalSupplementaryShare)}
                    </td>
                    <td className="py-3 px-4">
                      {getStatusBadge(claim.status)}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <button
                        type="button"
                        onClick={() => onSelectClaim(claim)}
                        className="px-3 py-1 bg-teal-700 hover:bg-teal-800 text-white rounded-lg font-bold text-xs transition-colors cursor-pointer shadow-2xs"
                      >
                        ارزیابی پرونده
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
