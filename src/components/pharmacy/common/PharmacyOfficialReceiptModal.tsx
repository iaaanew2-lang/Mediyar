import React, { useState } from 'react';
import {
  X,
  Printer,
  ShieldCheck,
  CheckCircle2,
  Snowflake,
  Building2,
  UserCheck,
  Stamp,
  KeyRound
} from 'lucide-react';
import { PrescriptionOrder, PharmacyProfile } from '@/src/types/pharmacy';

interface PharmacyOfficialReceiptModalProps {
  order: PrescriptionOrder | null;
  profile?: PharmacyProfile;
  isOpen: boolean;
  onClose: () => void;
  onStampDocument?: (orderId: string) => void;
}

export const PharmacyOfficialReceiptModal: React.FC<PharmacyOfficialReceiptModalProps> = ({
  order,
  profile = {
    id: 'PHARM-7721',
    nameFa: 'داروخانه شبانه‌روزی دکتر صادقی',
    licenseNumber: 'P-984210',
    managerName: 'دکتر محمدحسین صادقی',
    nationalId: '0071234567',
    medicalCouncilCode: 'م-۴۵۸۹۲',
    addressFa: 'تهران، خیابان ولیعصر، بالاتر از میدان ونک، خیابان خددامی، پلاک ۲۴',
    city: 'تهران',
    zone: 'منطقه ۳',
    phone: '۰۲۱-۸۸۷۷۶۶۵۵',
    operatingHours: '۲۴ ساعته شبانه‌روزی',
    isNightShift: true,
    hasColdChainCapability: true,
    iban: 'IR920170000000012345678901',
    bankName: 'بانک ملت',
    isApprovedByAdmin: true,
    activeContracts: []
  },
  isOpen,
  onClose,
  onStampDocument
}) => {
  if (!isOpen || !order) return null;

  const [isLocallyStamped, setIsLocallyStamped] = useState(
    order.isDeliveryDocumentStamped || false
  );
  const [stampedTime, setStampedTime] = useState(
    order.deliveryDocumentStampedAt ||
      new Date().toLocaleDateString('fa-IR') + ' - ' + new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' })
  );

  const handleApplyStamp = () => {
    setIsLocallyStamped(true);
    const nowStr =
      new Date().toLocaleDateString('fa-IR') + ' - ' + new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' });
    setStampedTime(nowStr);
    if (onStampDocument) {
      onStampDocument(order.id);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const trackingId = `#MED-${order.id.replace(/\D/g, '') || '9821'}`;
  const totalSubDiff = order.items.reduce((acc, it) => acc + ((it.substitutePriceDiff || 0) * it.quantity), 0);

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto dir-rtl text-right font-['Vazirmatn',sans-serif]">
      <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-150 max-h-[92vh] flex flex-col">
        
        {/* Modal Top Control Bar (Hidden on Print) */}
        <div className="bg-teal-900 text-white px-5 py-3.5 flex items-center justify-between shrink-0 print:hidden">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-teal-800 flex items-center justify-center border border-teal-700">
              <Printer className="w-4 h-4 text-teal-200" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm text-white">
                فیش رسمی و سند تحویل داروخانه
              </h3>
              <span className="text-[11px] text-teal-200 block">
                چاپ صورتحساب نسخه، مهر مسئول فنی و الصاق داخل بسته داروها
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="px-3.5 py-1.5 bg-teal-800 hover:bg-teal-700 text-white rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer border border-teal-600/60 shadow-2xs"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>چاپ فیش</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 text-teal-200 hover:text-white hover:bg-teal-800 rounded-lg transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Official POS Receipt Paper Area */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-5 text-slate-800 text-xs bg-white print:p-0 print:m-0 print:overflow-visible">
          
          {/* POS Receipt Card Container */}
          <div className="border border-slate-300 rounded-xl p-5 sm:p-6 space-y-5 bg-white shadow-xs print:border-none print:shadow-none print:p-2">
            
            {/* 1. Header: Pharmacy Branding & Identifiers */}
            <div className="border-b-2 border-slate-800 pb-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                
                {/* Pharmacy Information */}
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-teal-700 shrink-0"></span>
                    <h1 className="font-extrabold text-base sm:text-lg text-slate-950">
                      {profile.nameFa || 'داروخانه شبانه‌روزی دکتر صادقی'}
                    </h1>
                  </div>
                  <div className="text-[11px] text-slate-600 flex flex-wrap items-center gap-x-3 gap-y-0.5">
                    <span>پروانه تأسیس: <strong className="font-mono text-slate-900">{profile.licenseNumber || 'P-984210'}</strong></span>
                    <span>•</span>
                    <span>مسئول فنی: <strong className="text-slate-900">{profile.managerName || 'دکتر محمدحسین صادقی'}</strong></span>
                    <span>•</span>
                    <span>نظام پزشکی: <strong className="font-mono text-slate-900">{profile.medicalCouncilCode || 'م-۴۵۸۹۲'}</strong></span>
                  </div>
                  <div className="text-[10px] text-slate-500">
                    نشانی: {profile.addressFa || 'تهران، خیابان ولیعصر، بالاتر از میدان ونک، پلاک ۲۴'} — تلفن: {profile.phone || '۰۲۱-۸۸۷۷۶۶۵۵'}
                  </div>
                </div>

                {/* Tracking ID & Date */}
                <div className="text-left sm:border-r sm:pr-4 sm:border-slate-200 flex flex-col items-start sm:items-end justify-center text-[11px] space-y-1 shrink-0">
                  <div className="bg-slate-100 border border-slate-200 px-2.5 py-1 rounded text-slate-900 font-mono font-extrabold text-xs">
                    {trackingId}
                  </div>
                  <div className="text-[10px] text-slate-500 font-mono">
                    شناسه نسخه: <strong className="text-slate-900">{order.prescriptionCode}</strong>
                  </div>
                  <div className="text-[10px] text-slate-500">
                    تاریخ صدور: <span className="font-mono font-bold text-slate-700">{stampedTime}</span>
                  </div>
                </div>

              </div>
            </div>

            {/* 2. Patient & Prescription Information Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs">
              <div>
                <span className="text-slate-500 text-[10px] block">کد پیگیری نسخه:</span>
                <span className="font-bold font-mono text-slate-900 block mt-0.5">{order.prescriptionCode}</span>
              </div>

              <div>
                <span className="text-slate-500 text-[10px] block">بیمار / کد ملی:</span>
                <span className="font-bold text-slate-900 block mt-0.5">
                  {order.patientCode} ({order.patientMaskedNationalId})
                </span>
              </div>

              <div>
                <span className="text-slate-500 text-[10px] block">پزشک معالج:</span>
                <span className="font-semibold text-slate-900 block mt-0.5">دکتر محمد علوی (متخصص داخلی)</span>
              </div>

              <div>
                <span className="text-slate-500 text-[10px] block">پوشش بیمه:</span>
                <span className="font-bold text-teal-800 block mt-0.5">{order.insuranceName}</span>
              </div>
            </div>

            {/* 3. Itemized Medicines Table */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-bold text-slate-900 px-1">
                <span>ریز اقلام نسخه دارویی:</span>
                {order.hasColdChain && (
                  <span className="text-[10px] bg-sky-50 text-sky-800 border border-sky-200 px-2 py-0.5 rounded font-bold flex items-center gap-1">
                    <Snowflake className="w-3 h-3 text-sky-600" />
                    حاوی داروی یخچالی (۲-۸°C)
                  </span>
                )}
              </div>

              <div className="border border-slate-200 rounded-xl overflow-hidden">
                <table className="w-full text-right text-xs border-collapse">
                  <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                    <tr>
                      <th className="py-2.5 px-3">ردیف</th>
                      <th className="py-2.5 px-3">نام فرآورده و مشخصات ژنریک</th>
                      <th className="py-2.5 px-3 text-center">تعداد / واحد</th>
                      <th className="py-2.5 px-3 text-left">مبلغ واحد (تومان)</th>
                      <th className="py-2.5 px-3 text-left">مبلغ کل (تومان)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {order.items.map((item, idx) => (
                      <tr key={item.id} className="hover:bg-slate-50/60">
                        <td className="py-2.5 px-3 font-mono text-slate-400 text-[11px]">{idx + 1}</td>
                        <td className="py-2.5 px-3">
                          <div className="font-bold text-slate-900">{item.nameFa}</div>
                          <div className="text-[10px] text-slate-500 flex items-center gap-2 mt-0.5">
                            <span>ژنریک: {item.genericName}</span>
                            {item.dosage && <span>• دوز: {item.dosage}</span>}
                            {item.isSubstituted && (
                              <span className="px-1.5 py-0.2 rounded bg-blue-50 text-blue-800 font-bold border border-blue-200 text-[9px]">
                                برند جایگزین: {item.substituteBrandFa}
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="py-2.5 px-3 text-center font-mono font-bold text-slate-800">
                          {item.quantity} {item.unit || 'عدد'}
                        </td>
                        <td className="py-2.5 px-3 text-left font-mono font-semibold text-slate-800">
                          {item.approvedUnitPrice.toLocaleString('fa-IR')}
                        </td>
                        <td className="py-2.5 px-3 text-left font-mono font-bold text-slate-950">
                          {(item.approvedUnitPrice * item.quantity).toLocaleString('fa-IR')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 4. Financial Calculations Breakdown */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
              <div className="font-bold text-slate-900 text-xs flex items-center justify-between border-b border-slate-200/80 pb-2">
                <span>صورتحساب مالی و محاسبات بیمه:</span>
                <span className="text-[10px] text-slate-500 font-mono">محاسبه تعرفه رسمی</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
                <div className="p-2.5 bg-white rounded-lg border border-slate-200">
                  <span className="text-slate-500 text-[10px] block">جمع کل بهای داروها:</span>
                  <span className="font-mono font-bold text-slate-900 text-sm block mt-1">
                    {order.totalAmount.toLocaleString('fa-IR')} <span className="text-[10px] font-normal text-slate-500">تومان</span>
                  </span>
                </div>

                <div className="p-2.5 bg-white rounded-lg border border-slate-200">
                  <span className="text-slate-500 text-[10px] block">سهم بیمه پایه (۷۰٪):</span>
                  <span className="font-mono font-bold text-slate-800 text-sm block mt-1">
                    {order.baseInsuranceShare.toLocaleString('fa-IR')} <span className="text-[10px] font-normal text-slate-500">تومان</span>
                  </span>
                </div>

                <div className="p-2.5 bg-white rounded-lg border border-slate-200">
                  <span className="text-slate-500 text-[10px] block">سهم بیمه تکمیلی:</span>
                  <span className="font-mono font-bold text-teal-800 text-sm block mt-1">
                    {order.supplementaryInsuranceShare.toLocaleString('fa-IR')} <span className="text-[10px] font-normal text-slate-500">تومان</span>
                  </span>
                </div>

                <div className="p-2.5 bg-white rounded-lg border border-slate-200">
                  <span className="text-slate-500 text-[10px] block">مابه‌التفاوت برند:</span>
                  <span className="font-mono font-bold text-slate-800 text-sm block mt-1">
                    {totalSubDiff > 0 ? `+${totalSubDiff.toLocaleString('fa-IR')}` : '۰'} <span className="text-[10px] font-normal text-slate-500">تومان</span>
                  </span>
                </div>

                <div className="p-2.5 bg-teal-50/80 rounded-lg border border-teal-300">
                  <span className="text-teal-900 text-[10px] font-bold block">پرداختی نهایی بیمار:</span>
                  <span className="font-mono font-black text-teal-900 text-sm block mt-1">
                    {order.patientShare.toLocaleString('fa-IR')} <span className="text-[10px] font-bold text-teal-800">تومان</span>
                  </span>
                </div>
              </div>
            </div>

            {/* 5. Courier Handover & Pharmacist Physical Stamp Box */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 pt-2">
              
              {/* Courier Handover Code */}
              <div className="sm:col-span-6 bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-2">
                <div className="font-bold text-slate-800 text-xs flex items-center gap-1.5">
                  <KeyRound className="w-4 h-4 text-teal-800" />
                  <span>مشخصات تحویل به سفیر پیک:</span>
                </div>
                <div className="text-[11px] text-slate-600 space-y-1">
                  <div>سفیر: <strong className="text-slate-900">{order.courierDetails?.name || 'رضا کریمی'}</strong></div>
                  <div>شماره پلاک نقلیه: <strong className="font-mono text-slate-900">{order.courierDetails?.vehiclePlate || '۴۴-۷۸۲ ج ۳۱'}</strong></div>
                </div>
                <div className="pt-2 border-t border-slate-200 flex items-center justify-between">
                  <span className="text-[11px] text-slate-600 font-semibold">کد امنیتی ۴ رقمی تحویل به سفیر:</span>
                  <span className="px-3 py-1 bg-slate-900 text-amber-300 rounded font-mono font-black text-sm tracking-widest">
                    {order.courierDetails?.securityCode || '۷۴۸۲'}
                  </span>
                </div>
              </div>

              {/* Physical Stamp & Signature placeholder box */}
              <div className="sm:col-span-6 flex flex-col items-center justify-center p-3.5 bg-teal-50/40 rounded-xl border border-teal-200 text-center relative overflow-hidden">
                {isLocallyStamped ? (
                  <div className="space-y-1 flex flex-col items-center">
                    <div className="w-52 py-2 px-3 rounded-full border-2 border-teal-800 text-teal-900 bg-teal-50 shadow-xs flex flex-col items-center justify-center transform -rotate-1">
                      <div className="text-[10px] font-extrabold">ممهور به مهر رسمی داروخانه</div>
                      <div className="text-[11px] font-black text-teal-950 mt-0.5">{profile.nameFa}</div>
                      <div className="text-[8px] font-semibold text-teal-800 font-mono mt-0.5">
                        پروانه: {profile.licenseNumber} • نظام: {profile.medicalCouncilCode}
                      </div>
                      <div className="text-[8px] text-slate-600 font-mono mt-0.5">
                        تاریخ: {stampedTime}
                      </div>
                    </div>
                    <div className="text-[10px] font-bold text-emerald-700 flex items-center gap-1 mt-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>مهر و امضای مسئول فنی ثبت شد</span>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2 py-1">
                    <div className="text-xs font-bold text-slate-800">محل مهر و امضای مسئول فنی داروخانه</div>
                    <button
                      type="button"
                      onClick={handleApplyStamp}
                      className="px-4 py-2 bg-teal-800 hover:bg-teal-900 text-white rounded-xl text-xs font-bold shadow-2xs transition-all flex items-center gap-1.5 mx-auto cursor-pointer"
                    >
                      <Stamp className="w-4 h-4" />
                      <span>اعمال مهر رسمی داروخانه</span>
                    </button>
                  </div>
                )}
              </div>

            </div>

            {/* Legal Footnote */}
            <div className="text-[10px] text-slate-400 text-center border-t border-slate-100 pt-3 leading-relaxed">
              این فیش به عنوان سند رسمی تحویل دارو صادر گردیده و نسخه فیزیکی آن همراه با داروها تحویل بیمار می‌گردد.
            </div>

          </div>
        </div>

        {/* Modal Bottom Actions Bar (Hidden on Print) */}
        <div className="bg-slate-50 p-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0 print:hidden">
          <div className="text-xs text-slate-600">
            {isLocallyStamped ? (
              <span className="text-emerald-700 font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                سند ممهور شد و آماده چاپ رسمی است.
              </span>
            ) : (
              <span className="text-amber-800 font-medium">
                پیش از چاپ، توصیه می‌شود سند را به مهر دیجیتال ممهور فرمایید.
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            {!isLocallyStamped && (
              <button
                type="button"
                onClick={handleApplyStamp}
                className="px-4 py-2 bg-teal-800 hover:bg-teal-900 text-white font-bold text-xs rounded-xl shadow-2xs transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Stamp className="w-3.5 h-3.5" />
                <span>مهر و امضای سند</span>
              </button>
            )}

            <button
              type="button"
              onClick={handlePrint}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs rounded-xl shadow-2xs transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>چاپ فیش رسمی</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-white hover:bg-slate-100 text-slate-700 font-semibold text-xs rounded-xl border border-slate-200 transition-colors cursor-pointer"
            >
              بستن
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
