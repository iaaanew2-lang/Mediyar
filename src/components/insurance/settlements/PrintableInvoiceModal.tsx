import React from 'react';
import { 
  X, 
  Printer, 
  CheckCircle2, 
  ShieldCheck, 
  Building2, 
  Receipt, 
  FileText 
} from 'lucide-react';
import { SettlementRecord } from '../../../types/insurance';
import { formatRial, formatToman, toFarsiDigits } from '../../../lib/insuranceFormatters';

interface PrintableInvoiceModalProps {
  settlement: SettlementRecord;
  onClose: () => void;
}

export const PrintableInvoiceModal: React.FC<PrintableInvoiceModalProps> = ({
  settlement,
  onClose,
}) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div id="invoice-modal-backdrop" className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 dir-rtl font-['Vazirmatn'] overflow-y-auto">
      <div id="invoice-modal-card" className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col my-8">
        
        {/* Header Bar */}
        <div className="p-4 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800 print:hidden">
          <div className="flex items-center gap-2">
            <Receipt className="w-5 h-5 text-teal-400" />
            <h3 className="font-bold text-sm text-slate-100">صورتحساب مالی و تاییدیه تسویه‌حساب بیمه‌ای</h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="btn-print-invoice"
              onClick={handlePrint}
              className="px-3.5 py-1.5 bg-teal-600 hover:bg-teal-700 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>چاپ صورتحساب (Print)</span>
            </button>

            <button
              id="btn-close-invoice"
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Area Content */}
        <div className="p-8 space-y-6 text-slate-900 print:p-0">
          
          {/* Document Header */}
          <div className="flex items-center justify-between border-b-2 border-slate-900 pb-6">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-7 h-7 text-[#0F766E]" />
                <span className="text-xl font-black tracking-tight text-slate-900">سامانه یکپارچه مدیار</span>
              </div>
              <p className="text-xs text-slate-500 font-semibold">صورتحساب رسمی سهم بیمه پایه و تکمیلی اسناد دارویی</p>
            </div>

            <div className="text-left text-xs space-y-1 font-mono">
              <div><strong className="text-slate-600 font-sans">شماره صورتحساب:</strong> {settlement.id}</div>
              <div><strong className="text-slate-600 font-sans">تاریخ صدور:</strong> {settlement.date}</div>
              <div><strong className="text-slate-600 font-sans">کد پیگیری:</strong> {settlement.transactionRef || 'PENDING-PAYA'}</div>
            </div>
          </div>

          {/* Party Details */}
          <div className="grid grid-cols-2 gap-4 text-xs bg-slate-50 p-4 rounded-xl border border-slate-200">
            <div className="space-y-1.5 border-l border-slate-200 pl-4">
              <div className="font-bold text-slate-500 text-[10px] uppercase">مشخصات داروخانه طرف قرارداد:</div>
              <div className="font-bold text-slate-900 text-sm">{settlement.pharmacyName}</div>
              <div>کد نظام پزشکی / شناسایی: <span className="font-mono font-bold">{settlement.pharmacyCode}</span></div>
              <div>شناسه سفارش مرجع: <span className="font-mono font-bold">{settlement.orderId}</span></div>
            </div>

            <div className="space-y-1.5 pr-2">
              <div className="font-bold text-slate-500 text-[10px] uppercase">مشخصات سازمان‌های بیمه‌گر:</div>
              <div className="font-bold text-slate-900">بیمه سلامت ایران / تأمین اجتماعی (پایه)</div>
              <div>بیمه‌گر تکمیلی: <span className="font-bold">بیمه دانا / ایران</span></div>
              <div>وضعیت پرداخت: <span className="font-bold text-emerald-700">تایید شده توسط کارشناس بیمه</span></div>
            </div>
          </div>

          {/* Breakdown Table */}
          <div className="border border-slate-200 rounded-xl overflow-hidden">
            <table className="w-full text-right text-xs border-collapse">
              <thead>
                <tr className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                  <th className="p-3">شرح سهم بیمه‌ای</th>
                  <th className="p-3">مبلغ به ریال</th>
                  <th className="p-3">معادل به تومان</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 font-mono">
                <tr>
                  <td className="p-3 font-sans font-medium text-slate-800">تعهد پرداختی سهم بیمه پایه</td>
                  <td className="p-3 font-bold text-teal-800">{formatRial(settlement.baseShareAmount)}</td>
                  <td className="p-3 font-semibold text-slate-700">{formatToman(settlement.baseShareAmount)}</td>
                </tr>
                <tr>
                  <td className="p-3 font-sans font-medium text-slate-800">تعهد پرداختی سهم بیمه تکمیلی</td>
                  <td className="p-3 font-bold text-blue-800">{formatRial(settlement.supplementaryShareAmount)}</td>
                  <td className="p-3 font-semibold text-slate-700">{formatToman(settlement.supplementaryShareAmount)}</td>
                </tr>
              </tbody>
              <tfoot>
                <tr className="bg-slate-900 text-white font-bold">
                  <td className="p-4 font-sans text-sm">مجموع خالص تعهد پرداختی بیمه:</td>
                  <td className="p-4 text-base text-teal-300 font-mono">{formatRial(settlement.totalCoveredAmount)}</td>
                  <td className="p-4 text-xs text-slate-200 font-sans">{formatToman(settlement.totalCoveredAmount)}</td>
                </tr>
              </tfoot>
            </table>
          </div>

          {/* Official Seals & Footer */}
          <div className="pt-6 border-t border-slate-200 flex items-center justify-between text-xs">
            <div className="space-y-1">
              <div className="font-bold text-slate-800">محل مهر و امضای کارشناس بیمه:</div>
              <div className="text-[10px] text-slate-400">امضای دیجیتال بر اساس گواهی نماد اعتمادسازی مرکز ریشه</div>
            </div>

            <div className="w-28 h-28 border-2 border-dashed border-teal-600 rounded-xl flex flex-col items-center justify-center p-2 text-center text-[10px] text-teal-800 font-bold bg-teal-50">
              <CheckCircle2 className="w-6 h-6 text-teal-600 mb-1" />
              <span>تاییدیه نهایی</span>
              <span>امضای الکترونیک</span>
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 text-center text-xs text-slate-500 print:hidden">
          این صورتحساب توسط سیستم هوشمند تسویه مدیار صادر شده و نیاز به مهر فیزیکی مجدد ندارد.
        </div>

      </div>
    </div>
  );
};
