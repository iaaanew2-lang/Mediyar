import React, { useState } from 'react';
import {
  X,
  Snowflake,
  ShieldCheck,
  Send,
  Lock,
  ChevronDown,
  RotateCcw
} from 'lucide-react';
import { PrescriptionOrder, MedicineItem } from '@/src/types/pharmacy';
import { getTtacDrugInfo } from '@/src/services/ttacCatalog';

interface PrescriptionReviewModalProps {
  order: PrescriptionOrder | null;
  onClose: () => void;
  onSubmitAvailability: (updatedOrder: PrescriptionOrder) => void;
}

export const PrescriptionReviewModal: React.FC<PrescriptionReviewModalProps> = ({
  order,
  onClose,
  onSubmitAvailability
}) => {
  if (!order) return null;

  // Local state initialized with locked official prices
  const [itemsState, setItemsState] = useState<MedicineItem[]>(
    order.items.map((it) => {
      const drugInfo = getTtacDrugInfo(it.id);
      return {
        ...it,
        approvedUnitPrice: it.approvedUnitPrice || drugInfo.officialPrice
      };
    })
  );

  // Helper to toggle availability
  const handleToggleAvailable = (itemId: string, available: boolean) => {
    setItemsState((prev) =>
      prev.map((item) =>
        item.id === itemId
          ? {
              ...item,
              isAvailable: available,
              isSubstituted: available ? item.isSubstituted : false,
              substituteBrandFa: available ? item.substituteBrandFa : undefined,
              substitutePriceDiff: available ? item.substitutePriceDiff : undefined,
              brandOrigin: available ? item.brandOrigin : undefined
            }
          : item
      )
    );
  };

  // Helper to apply substitute brand from dropdown selection
  const handleSelectSubstitute = (itemId: string, substituteId: string) => {
    const item = itemsState.find((i) => i.id === itemId);
    if (!item) return;

    if (!substituteId) {
      // Revert to base generic / original
      const drugInfo = getTtacDrugInfo(item.id);
      setItemsState((prev) =>
        prev.map((it) =>
          it.id === itemId
            ? {
                ...it,
                isSubstituted: false,
                substituteBrandFa: undefined,
                substitutePriceDiff: undefined,
                brandOrigin: undefined,
                approvedUnitPrice: drugInfo.officialPrice
              }
            : it
        )
      );
      return;
    }

    const drugInfo = getTtacDrugInfo(item.id);
    const selectedSub = drugInfo.substitutes.find((s) => s.id === substituteId);
    if (!selectedSub) return;

    setItemsState((prev) =>
      prev.map((it) =>
        it.id === itemId
          ? {
              ...it,
              isAvailable: true,
              isSubstituted: true,
              substituteBrandFa: selectedSub.brandFa,
              substitutePriceDiff: selectedSub.priceDiff,
              brandOrigin: selectedSub.origin,
              approvedUnitPrice: selectedSub.ttacUnitPrice
            }
          : it
      )
    );
  };

  const handleRemoveSubstitute = (itemId: string) => {
    handleSelectSubstitute(itemId, '');
  };

  // Financial calculations
  const calculateTotals = () => {
    let total = 0;
    let availableCount = 0;
    let hasSubstitution = false;

    itemsState.forEach((item) => {
      if (item.isAvailable) {
        availableCount++;
        total += item.approvedUnitPrice * item.quantity;
        if (item.isSubstituted) hasSubstitution = true;
      }
    });

    let baseInsRatio = 0.7;
    let suppInsRatio = 0.15;

    if (order.insuranceType === 'SALAMAT') {
      baseInsRatio = 0.7;
      suppInsRatio = 0;
    } else if (order.insuranceType === 'NONE') {
      baseInsRatio = 0;
      suppInsRatio = 0;
    }

    const baseInsurance = Math.round(total * baseInsRatio);
    const suppInsurance = order.supplementaryInsurance ? Math.round(total * suppInsRatio) : 0;
    const patient = Math.max(0, total - baseInsurance - suppInsurance);

    return {
      total,
      patient,
      baseInsurance,
      suppInsurance,
      availableCount,
      hasSubstitution
    };
  };

  const totals = calculateTotals();

  const handleSubmit = () => {
    const anyAvailable = itemsState.some((i) => i.isAvailable);
    if (!anyAvailable) {
      alert('حداقل باید یک قلم داروی موجود داشته باشید تا اعلام موجودی ثبت گردد.');
      return;
    }

    const nextStatus = totals.hasSubstitution
      ? 'SUBSTITUTION_PENDING'
      : 'QUOTED';

    const updatedOrder: PrescriptionOrder = {
      ...order,
      items: itemsState,
      totalAmount: totals.total,
      patientShare: totals.patient,
      baseInsuranceShare: totals.baseInsurance,
      supplementaryInsuranceShare: totals.suppInsurance,
      status: nextStatus,
      softHoldRemainingSeconds: 900
    };

    onSubmitAvailability(updatedOrder);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 dir-rtl text-right font-['Vazirmatn',sans-serif]">
      <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh] animate-in fade-in zoom-in-95 duration-150">
        
        {/* Modal Top Header Bar */}
        <div className="bg-white text-slate-900 p-4 sm:p-5 flex items-center justify-between border-b border-slate-200">
          <div className="flex items-center space-x-3 space-x-reverse">
            <div className="w-10 h-10 rounded-xl bg-[#0F766E] text-white flex items-center justify-center shrink-0 shadow-xs">
              <ShieldCheck className="w-5 h-5 text-teal-100" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-sm sm:text-base font-extrabold text-slate-900">
                  اعلام موجودی و بررسی اقلام نسخه (شناسه: {order.prescriptionCode})
                </h2>
                {order.hasColdChain && (
                  <span className="px-2 py-0.5 bg-sky-50 text-sky-800 border border-sky-200 rounded text-[11px] font-bold flex items-center gap-1">
                    <Snowflake className="w-3.5 h-3.5 text-sky-600" />
                    زنجیره سرد (۲-۸°C)
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                بررسی اقلام تجویزشده، اعلام وضعیت موجودی و در صورت لزوم انتخاب برند جایگزین دارویی.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Patient & Insurance Details Summary Bar */}
        <div className="bg-slate-50 border-b border-slate-200 px-5 sm:px-6 py-3 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div>
            <span className="text-slate-500 block text-[11px]">کد رهگیری:</span>
            <span className="font-bold text-slate-800 dir-ltr text-right block mt-0.5 font-mono">
              {order.patientCode}
            </span>
          </div>

          <div>
            <span className="text-slate-500 block text-[11px]">کد ملی:</span>
            <span className="font-bold text-slate-800 dir-ltr text-right block mt-0.5 font-mono">
              {order.patientMaskedNationalId}
            </span>
          </div>

          <div>
            <span className="text-slate-500 block text-[11px]">محدوده تحویل:</span>
            <span className="font-semibold text-slate-800 block mt-0.5">
              {order.patientRegion}
            </span>
          </div>

          <div>
            <span className="text-slate-500 block text-[11px]">پوشش بیمه‌ای:</span>
            <span className="font-bold text-[#0F766E] block mt-0.5">
              {order.insuranceName}
            </span>
          </div>
        </div>

        {/* Prescription Items List with Availability Toggle & Dropdown Brand Substitution */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-3">
          {itemsState.map((item, idx) => {
            const drugInfo = getTtacDrugInfo(item.id);
            const currentSub = drugInfo.substitutes.find((s) => s.brandFa === item.substituteBrandFa);

            return (
              <div
                key={item.id}
                className={`p-4 rounded-xl border transition-all ${
                  item.isAvailable
                    ? item.isSubstituted
                      ? 'bg-blue-50/40 border-blue-200'
                      : 'bg-white border-slate-200 shadow-2xs'
                    : 'bg-rose-50/40 border-rose-200 opacity-80'
                }`}
              >
                {/* Top Row: Name, Quantity, Cold Chain & Availability Toggles */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-700 text-[11px] font-bold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <h4 className="font-extrabold text-sm text-slate-950">{item.nameFa}</h4>
                      {item.requiresColdChain && (
                        <span className="px-2 py-0.5 bg-sky-100 text-sky-800 rounded text-[10px] font-bold border border-sky-200 flex items-center gap-1">
                          <Snowflake className="w-3 h-3 text-sky-600" />
                          یخچالی (۲-۸°C)
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-slate-500 flex flex-wrap items-center gap-2 pr-7">
                      <span>نام ژنریک: <strong className="font-normal text-slate-700">{item.genericName}</strong></span>
                      <span>•</span>
                      <span>تعداد: <strong className="font-mono text-slate-800">{item.quantity} {item.unit || 'عدد'}</strong></span>
                      {item.dosage && (
                        <>
                          <span>•</span>
                          <span className="text-slate-600">{item.dosage}</span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Available / Unavailable Toggle Buttons */}
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleToggleAvailable(item.id, true)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                        item.isAvailable
                          ? 'bg-emerald-600 text-white shadow-sm border-transparent'
                          : 'bg-slate-100 text-slate-600 border border-slate-200 hover:bg-slate-200'
                      }`}
                    >
                      موجود در داروخانه
                    </button>

                    <button
                      type="button"
                      onClick={() => handleToggleAvailable(item.id, false)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                        !item.isAvailable
                          ? 'bg-rose-50 text-rose-700 border-rose-300'
                          : 'bg-slate-100 text-slate-600 border border-slate-200 hover:bg-slate-200'
                      }`}
                    >
                      عدم موجودی
                    </button>
                  </div>
                </div>

                {/* Bottom Row: Read-Only Approved Price & Dropdown Brand Substitution */}
                {item.isAvailable && (
                  <div className="pt-3 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                    
                    {/* 1. Official Unit Price (Read-only) */}
                    <div className="md:col-span-5 space-y-1">
                      <label className="block text-[11px] font-bold text-slate-700">
                        مبلغ مصوب واحد:
                      </label>
                      <div className="flex items-center justify-between px-3 py-2 bg-slate-100/90 rounded-lg border border-slate-200 text-xs">
                        <div className="flex items-center gap-1.5 text-slate-800 font-bold font-mono">
                          <Lock className="w-3.5 h-3.5 text-slate-400" />
                          <span>{item.approvedUnitPrice.toLocaleString('fa-IR')} تومان</span>
                        </div>
                        <span className="text-[10px] text-slate-500 font-semibold font-mono">
                          جمع: {(item.approvedUnitPrice * item.quantity).toLocaleString('fa-IR')} تومان
                        </span>
                      </div>
                    </div>

                    {/* 2. Certified Brand Substitution Dropdown */}
                    <div className="md:col-span-7 space-y-1">
                      <label className="block text-[11px] font-bold text-slate-700">
                        پیشنهاد برند جایگزین:
                      </label>

                      <div className="flex items-center gap-2">
                        <div className="relative flex-1">
                          <select
                            value={currentSub?.id || ''}
                            onChange={(e) => handleSelectSubstitute(item.id, e.target.value)}
                            className="w-full bg-white border border-slate-300 rounded-lg pr-3 pl-8 py-2 text-xs font-semibold text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-teal-500/20 focus:border-[#0F766E] transition-all appearance-none cursor-pointer"
                          >
                            <option value="">
                              -- برند پیش‌فرض نسخه ({drugInfo.officialPrice.toLocaleString('fa-IR')} تومان) --
                            </option>
                            {drugInfo.substitutes.map((sub) => {
                              const diffText =
                                sub.priceDiff === 0
                                   ? 'بدون اختلاف قیمت'
                                  : sub.priceDiff > 0
                                  ? `+${sub.priceDiff.toLocaleString('fa-IR')} ت مابه‌التفاوت`
                                  : `${sub.priceDiff.toLocaleString('fa-IR')} ت کمتر`;
                              return (
                                <option key={sub.id} value={sub.id}>
                                  {sub.brandFa} — قیمت واحد: {sub.ttacUnitPrice.toLocaleString('fa-IR')} ت ({diffText})
                                </option>
                              );
                            })}
                          </select>
                          <ChevronDown className="w-4 h-4 text-slate-400 absolute left-2.5 top-2.5 pointer-events-none" />
                        </div>

                        {item.isSubstituted && (
                          <button
                            type="button"
                            onClick={() => handleRemoveSubstitute(item.id)}
                            className="px-2.5 py-2 bg-slate-100 hover:bg-rose-50 hover:text-rose-700 text-slate-600 rounded-lg text-xs font-bold border border-slate-200 transition-colors shrink-0 cursor-pointer"
                            title="بازگشت به برند پیش‌فرض"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>

                      {item.isSubstituted && (
                        <div className="text-[10px] text-blue-800 bg-blue-50 px-2 py-1 rounded-md border border-blue-200/70 mt-1 flex items-center justify-between">
                          <span>
                            برند پیشنهادی: <strong>{item.substituteBrandFa}</strong> ({item.brandOrigin === 'FOREIGN' ? 'وارداتی' : 'تولید داخل'})
                          </span>
                          <span className="font-mono font-bold">
                            مابه‌التفاوت: {item.substitutePriceDiff! >= 0 ? '+' : ''}{item.substitutePriceDiff?.toLocaleString('fa-IR')} تومان
                          </span>
                        </div>
                      )}
                    </div>

                  </div>
                )}
              </div>
            );
          })}

          {/* Statutory Compliance & Expiry Badges */}
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2 mt-4">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#0F766E] shrink-0 mt-0.5" />
              <div className="text-xs text-slate-800 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold block">
                    انطباق با ضوابط اصالت و انقضای سازمان غذا و دارو:
                  </span>
                  <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded text-[10px] font-bold border border-emerald-200">
                    ضوابط سیستمی احراز شده
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  طبق آیین‌نامه توزیع دارو، تاریخ انقضای تمامی اقلام تحویلی معادل حداقل «دوره مصرف نسخه + ۳ ماه» ثبت گردیده و کنترل اصالت از طریق سامانه TTAC در زمان بسته‌بندی اعمال می‌گردد.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Bottom Calculations & Action Footer */}
        <div className="bg-slate-50 text-slate-900 p-4.5 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Financial Breakdown Summary */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs w-full md:w-auto">
            <div className="bg-white p-2.5 rounded-xl border border-slate-200">
              <span className="text-slate-500 text-[10px] block">جمع کل اقلام موجود:</span>
              <span className="font-extrabold text-slate-900 text-sm block mt-0.5 font-mono">
                {totals.total.toLocaleString('fa-IR')} تومان
              </span>
            </div>

            <div className="bg-teal-50/50 p-2.5 rounded-xl border border-teal-200">
              <span className="text-[#0F766E] text-[10px] font-bold block">سهم پرداختی بیمار:</span>
              <span className="font-extrabold text-[#0F766E] text-sm block mt-0.5 font-mono">
                {totals.patient.toLocaleString('fa-IR')} تومان
              </span>
            </div>

            <div className="bg-white p-2.5 rounded-xl border border-slate-200">
              <span className="text-slate-500 text-[10px] block">سهم بیمه پایه (۷۰٪):</span>
              <span className="font-extrabold text-slate-800 text-sm block mt-0.5 font-mono">
                {totals.baseInsurance.toLocaleString('fa-IR')} تومان
              </span>
            </div>

            <div className="bg-sky-50/50 p-2.5 rounded-xl border border-sky-200">
              <span className="text-sky-800 text-[10px] font-bold block">سهم بیمه تکمیلی:</span>
              <span className="font-extrabold text-sky-800 text-sm block mt-0.5 font-mono">
                {totals.suppInsurance.toLocaleString('fa-IR')} تومان
              </span>
            </div>
          </div>

          {/* Primary Action Button */}
          <div className="flex items-center gap-2.5 w-full md:w-auto justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-200/60 transition-colors cursor-pointer"
            >
              انصراف
            </button>

            <button
              type="button"
              onClick={handleSubmit}
              className="px-5 py-2.5 bg-[#0F766E] hover:bg-teal-800 text-white font-bold text-xs rounded-xl shadow-2xs transition-all flex items-center gap-2 shrink-0 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>
                {totals.hasSubstitution ? 'ارسال پیشنهاد جایگزینی به بیمار' : 'اعلام موجودی و ثبت در سامانه'}
              </span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
