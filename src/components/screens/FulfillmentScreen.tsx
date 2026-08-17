import React, { useState, useEffect } from 'react';
import { 
  Building2, MapPin, Clock, Truck, ShieldCheck, ArrowLeft, 
  Receipt, Lock, CheckCircle2, AlertCircle, Layers, Store, ArrowRight, QrCode, Edit3, EyeOff, Sparkles, Navigation, DollarSign, Check, Package
} from 'lucide-react';
import { PrescriptionDrugItem, PharmacyPackage, MainTab, DeliveryAddress, DeliveryMode } from '../../types';
import { MOCK_COURIER_PACKAGES, MOCK_PICKUP_PACKAGES } from '../../data/mockData';

interface FulfillmentScreenProps {
  prescriptionItems: PrescriptionDrugItem[];
  deliveryAddress?: DeliveryAddress;
  initialDeliveryMode?: DeliveryMode;
  onSelectPackageAndProceed: (selectedPackage: PharmacyPackage, invoiceSummary: {
    basePrice: number;
    baseInsurance: number;
    compInsurance: number;
    brandDiff: number;
    patientShare: number;
    deliveryFee: number;
  }) => void;
  onNavigateTab: (tab: MainTab) => void;
}

export const FulfillmentScreen: React.FC<FulfillmentScreenProps> = ({
  prescriptionItems = [],
  deliveryAddress,
  initialDeliveryMode = 'courier',
  onSelectPackageAndProceed,
  onNavigateTab,
}) => {
  const [deliveryMode, setDeliveryMode] = useState<DeliveryMode>(initialDeliveryMode);
  const [selectedPackageId, setSelectedPackageId] = useState<string>(
    initialDeliveryMode === 'pickup' ? 'PKG-PICKUP-1' : 'PKG-1'
  );
  const [currentStep, setCurrentStep] = useState<'packages' | 'invoice'>('packages');

  // Sync state when upstream initialDeliveryMode changes
  useEffect(() => {
    setDeliveryMode(initialDeliveryMode);
    const packages = initialDeliveryMode === 'pickup' ? MOCK_PICKUP_PACKAGES : MOCK_COURIER_PACKAGES;
    if (packages && packages.length > 0) {
      setSelectedPackageId(packages[0].id);
    }
  }, [initialDeliveryMode]);

  const packagesList = deliveryMode === 'pickup' ? MOCK_PICKUP_PACKAGES : MOCK_COURIER_PACKAGES;

  const handleDeliveryModeChange = (mode: 'courier' | 'pickup') => {
    setDeliveryMode(mode);
    const newPackages = mode === 'pickup' ? MOCK_PICKUP_PACKAGES : MOCK_COURIER_PACKAGES;
    if (newPackages && newPackages.length > 0) {
      setSelectedPackageId(newPackages[0].id);
    }
  };

  // Compute Line-by-Line Calculations
  const invoiceLines = (prescriptionItems || []).map((item) => {
    const isForeign = item.selectedBrand === 'foreign';
    const originalPrice = isForeign ? item.foreignPrice : item.iranianPrice;
    const baseInsDeduction = item.baseInsuranceCoverage;
    const compInsDeduction = item.compInsuranceCoverage;
    const brandDiff = isForeign ? item.foreignPrice - item.iranianPrice : 0;

    // Out-of-pocket for this item = (originalPrice - baseIns - compIns) + brandDiff
    const netItemPrice = Math.max(0, originalPrice - baseInsDeduction - compInsDeduction);

    return {
      ...item,
      originalPrice,
      baseInsDeduction,
      compInsDeduction,
      brandDiff,
      netItemPrice,
    };
  });

  const totalBasePrice = invoiceLines.reduce((acc, line) => acc + line.originalPrice, 0);
  const totalBaseInsurance = invoiceLines.reduce((acc, line) => acc + line.baseInsDeduction, 0);
  const totalCompInsurance = invoiceLines.reduce((acc, line) => acc + line.compInsDeduction, 0);
  const totalBrandDiff = invoiceLines.reduce((acc, line) => acc + line.brandDiff, 0);

  const totalDrugsPatientShare = invoiceLines.reduce((acc, line) => acc + line.netItemPrice, 0);

  const currentPackage = packagesList.find((p) => p.id === selectedPackageId) || packagesList[0];
  const effectiveDeliveryFee = deliveryMode === 'pickup' ? 0 : currentPackage.deliveryFee;
  const finalPayableTotal = totalDrugsPatientShare + effectiveDeliveryFee;

  const handleConfirmPackageShowInvoice = () => {
    setCurrentStep('invoice');
  };

  const handleProceedToPayment = () => {
    onSelectPackageAndProceed(
      {
        ...currentPackage,
        deliveryFee: effectiveDeliveryFee,
      },
      {
        basePrice: totalBasePrice,
        baseInsurance: totalBaseInsurance,
        compInsurance: totalCompInsurance,
        brandDiff: totalBrandDiff,
        patientShare: totalDrugsPatientShare,
        deliveryFee: effectiveDeliveryFee,
      }
    );
    onNavigateTab('payment');
  };

  return (
    <div id="fulfillment-screen" className="space-y-4 text-right">
      {/* Screen Progress Bar Header */}
      <div className="bg-slate-50 border border-slate-200/80 p-2.5 rounded-2xl flex items-center justify-between text-xs font-bold text-slate-600">
        <div className={`flex items-center gap-1.5 ${currentStep === 'packages' ? 'text-[#0F766E]' : 'text-slate-400'}`}>
          <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono ${currentStep === 'packages' ? 'bg-[#0F766E] text-white' : 'bg-teal-100 text-[#0F766E]'}`}>
            ۱
          </span>
          <span>انتخاب بسته پیشنهادی تأمین</span>
        </div>
        <span className="text-slate-300">←</span>
        <div className={`flex items-center gap-1.5 ${currentStep === 'invoice' ? 'text-[#0F766E]' : 'text-slate-400'}`}>
          <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono ${currentStep === 'invoice' ? 'bg-[#0F766E] text-white' : 'bg-slate-200 text-slate-500'}`}>
            ۲
          </span>
          <span>فاکتور شفاف و درگاه پرداخت</span>
        </div>
      </div>

      {/* Selected Delivery Address & Location Bar */}
      {deliveryAddress && (
        <div className="p-3 bg-teal-50/70 border border-teal-200/80 rounded-2xl flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <MapPin className="w-4 h-4 text-[#0F766E] shrink-0" />
            <div className="truncate">
              <span className="font-bold text-slate-800">
                {deliveryMode === 'pickup' ? 'موقعیت مبنای محاسبه فاصله: ' : 'نشانی تحویل با پیک: '}
              </span>
              <span className="text-slate-600 font-medium">
                {deliveryAddress.title} ({deliveryAddress.neighborhood || deliveryAddress.fullAddress.substring(0, 35)}...)
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('delivery-address')}
            className="text-[11px] font-bold text-[#0F766E] hover:text-[#115E59] bg-white border border-teal-200 px-2.5 py-1 rounded-xl shrink-0 transition-colors flex items-center gap-1 cursor-pointer"
          >
            <Edit3 className="w-3 h-3" />
            <span>تغییر آدرس</span>
          </button>
        </div>
      )}

      {/* STEP 1: PACKAGES & DELIVERY SELECTION */}
      {currentStep === 'packages' && (
        <div className="space-y-4">
          <div>
            <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-1.5">
              <Truck className="w-5 h-5 text-[#0F766E]" />
              انتخاب روش و بسته تأمین نسخه
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              بر اساس اولویت زمانی، هزینه ارسال و پوشش کامل اقلام نسخه
            </p>
          </div>

          {/* Delivery Method Segmented Control */}
          <div className="bg-slate-100 p-1.5 rounded-2xl grid grid-cols-2 gap-1.5 border border-slate-200">
            <button
              type="button"
              onClick={() => handleDeliveryModeChange('courier')}
              className={`py-2.5 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                deliveryMode === 'courier'
                  ? 'bg-white text-[#0F766E] shadow-sm border border-slate-200/80'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Truck className={`w-4 h-4 ${deliveryMode === 'courier' ? 'text-[#0F766E]' : 'text-slate-400'}`} />
              <span>ارسال با پیک به آدرس شما</span>
            </button>

            <button
              type="button"
              onClick={() => handleDeliveryModeChange('pickup')}
              className={`py-2.5 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                deliveryMode === 'pickup'
                  ? 'bg-white text-[#0F766E] shadow-sm border border-slate-200/80'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Store className={`w-4 h-4 ${deliveryMode === 'pickup' ? 'text-[#0F766E]' : 'text-slate-400'}`} />
              <span>دریافت حضوری از داروخانه (رایگان)</span>
            </button>
          </div>

          {/* Candidate Packages List */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-slate-700">
                {deliveryMode === 'pickup' 
                  ? 'بسته‌های پیشنهادی تحویل حضوری (بر اساس زمان آماده‌سازی):' 
                  : 'بسته‌های تخصیص نسخه (طبقه‌بندی بر اساس زمان و هزینه):'}
              </h3>
              <span className="text-[10px] text-slate-400 font-medium font-mono">
                {packagesList.length} بسته در دسترس
              </span>
            </div>

            {packagesList.map((pkg) => {
              const isSelected = pkg.id === selectedPackageId;
              const displayFee = deliveryMode === 'pickup' ? 0 : pkg.deliveryFee;

              // Package-specific style presets (ZERO EMOJIS, pure Lucide icons)
              let badgeColorClass = 'text-teal-900 bg-teal-100/80 border-teal-200';
              let IconComponent = Sparkles;

              if (pkg.packageType === 'economical') {
                badgeColorClass = 'text-emerald-900 bg-emerald-100/80 border-emerald-200';
                IconComponent = DollarSign;
              } else if (pkg.packageType === 'split_order') {
                badgeColorClass = 'text-indigo-900 bg-indigo-100/80 border-indigo-200';
                IconComponent = Layers;
              } else if (pkg.packageType === 'pickup') {
                badgeColorClass = 'text-cyan-900 bg-cyan-100/80 border-cyan-200';
                IconComponent = Store;
              }

              return (
                <div
                  key={pkg.id}
                  onClick={() => setSelectedPackageId(pkg.id)}
                  className={`p-4 rounded-2xl border-2 transition-all cursor-pointer space-y-3 relative ${
                    isSelected
                      ? 'bg-teal-50/70 border-[#0F766E] shadow-md ring-2 ring-[#0F766E]/15'
                      : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/50 shadow-2xs'
                  }`}
                >
                  {/* Top Header: Package Type, Title, Badge & Active Checkmark */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1.5 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <div className="w-6 h-6 rounded-lg bg-teal-100 flex items-center justify-center text-[#0F766E] shrink-0">
                          <IconComponent className="w-3.5 h-3.5" />
                        </div>
                        <h4 className="text-sm font-black text-slate-900">
                          {pkg.title}
                        </h4>
                        <span className={`inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${badgeColorClass}`}>
                          {pkg.badgeText}
                        </span>
                      </div>

                      {/* Natural Provider Badge */}
                      <p className="text-[11px] text-slate-500 font-medium flex items-center gap-1">
                        <Store className="w-3.5 h-3.5 text-teal-700" />
                        <span>{pkg.maskedName}</span>
                      </p>
                    </div>

                    {/* Radio / Active Selection Indicator */}
                    <div className="shrink-0 pt-0.5">
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                          isSelected
                            ? 'bg-[#0F766E] text-white shadow-sm ring-2 ring-teal-600/30'
                            : 'border-2 border-slate-300 bg-white'
                        }`}
                      >
                        {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>
                    </div>
                  </div>

                  {/* 3 DISTINCT COMPARISON PILL METRICS (FSD v1.1) */}
                  <div className="grid grid-cols-3 gap-2 pt-1">
                    {/* 1. ETA Clock Metric */}
                    <div className="bg-white p-2 rounded-xl border border-slate-200 flex flex-col items-center justify-center text-center shadow-2xs">
                      <div className="flex items-center gap-1 text-slate-500 text-[10px] font-bold">
                        <Clock className="w-3 h-3 text-[#0F766E]" />
                        <span>زمان تخمینی</span>
                      </div>
                      <span className="text-[11px] font-extrabold text-slate-800 mt-0.5">
                        {pkg.packageType === 'pickup' 
                          ? 'آماده در ۱۵ دقیقه' 
                          : (pkg.packageType === 'recommended_fast' 
                              ? '~۳۰ دقیقه' 
                              : (pkg.packageType === 'economical' 
                                  ? '~۶۰ دقیقه' 
                                  : '۲۵ الی ۵۰ دقیقه'))}
                      </span>
                    </div>

                    {/* 2. Courier Fee Metric */}
                    <div className="bg-white p-2 rounded-xl border border-slate-200 flex flex-col items-center justify-center text-center shadow-2xs">
                      <div className="flex items-center gap-1 text-slate-500 text-[10px] font-bold">
                        <DollarSign className="w-3 h-3 text-[#0F766E]" />
                        <span>هزینه ارسال</span>
                      </div>
                      <span className="text-[11px] font-extrabold text-slate-800 mt-0.5 font-mono">
                        {displayFee === 0 ? (
                          <span className="text-emerald-700 font-sans">رایگان</span>
                        ) : (
                          `${displayFee.toLocaleString('fa-IR')} ت`
                        )}
                      </span>
                    </div>

                    {/* 3. Fulfillment Structure Metric */}
                    <div className="bg-white p-2 rounded-xl border border-slate-200 flex flex-col items-center justify-center text-center shadow-2xs">
                      <div className="flex items-center gap-1 text-slate-500 text-[10px] font-bold">
                        <Layers className="w-3 h-3 text-[#0F766E]" />
                        <span>نحوه تأمین</span>
                      </div>
                      <span className="text-[11px] font-extrabold text-slate-800 mt-0.5">
                        {pkg.isSinglePharmacy ? 'تأمین یکجا' : 'ارسال ۲ مرحله‌ای'}
                      </span>
                    </div>
                  </div>

                  {/* SPECIAL SECTION: Split-Order / 2-Leg Detailed Item Breakdown */}
                  {pkg.packageType === 'split_order' && pkg.splitLegs && (
                    <div className="bg-indigo-50/70 border border-indigo-200 rounded-xl p-2.5 space-y-2 text-xs">
                      <div className="flex items-center justify-between text-indigo-900 font-extrabold text-[11px]">
                        <span className="flex items-center gap-1">
                          <Package className="w-3.5 h-3.5 text-indigo-700" />
                          <span>تفکیک اقلام در ۲ زیرسفارش:</span>
                        </span>
                        <span className="text-[10px] bg-indigo-200/70 text-indigo-900 px-2 py-0.5 rounded font-bold">
                          تأمین ۱۰۰٪ کامل
                        </span>
                      </div>

                      <div className="space-y-1.5 pt-0.5">
                        {pkg.splitLegs.map((leg) => (
                          <div key={leg.legNumber} className="bg-white p-2 rounded-lg border border-indigo-100 text-[11px] flex items-center justify-between">
                            <div>
                              <span className="font-bold text-slate-800 block">
                                زیرسفارش {leg.legNumber} ({leg.pharmacyMasked}):
                              </span>
                              <span className="text-slate-500 text-[10px]">{leg.itemsSummary}</span>
                            </div>
                            <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 px-2 py-1 rounded border border-indigo-100 shrink-0 font-mono">
                              ~{leg.etaMinutes} دقیقه
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Highlights Bullet Summary */}
                  {pkg.partnerPharmacies && pkg.packageType !== 'split_order' && (
                    <div className="text-[11px] text-slate-700 bg-slate-50/80 p-2.5 rounded-xl border border-slate-200/80 space-y-1">
                      {pkg.partnerPharmacies.map((partner, pIdx) => (
                        <div key={pIdx} className="flex items-center gap-1.5 text-slate-600">
                          <CheckCircle2 className="w-3 h-3 text-[#0F766E] shrink-0" />
                          <span>{partner}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleConfirmPackageShowInvoice}
            className="w-full mt-2 py-3.5 px-4 bg-[#0F766E] hover:bg-[#115E59] text-white font-bold rounded-xl shadow-lg shadow-teal-700/20 flex items-center justify-center gap-2 transition-all cursor-pointer text-sm"
          >
            <span>تایید بسته و مشاهده پیش‌فاکتور</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* STEP 2: TRANSPARENT LINE-BY-LINE INVOICE DISPLAY */}
      {currentStep === 'invoice' && (
        <div className="space-y-3.5">
          {/* Header & Back to Package Selection Button */}
          <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
            <div>
              <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-1.5">
                <Receipt className="w-5 h-5 text-[#0F766E]" />
                پیش‌فاکتور و ریز محاسبات پوشش بیمه
              </h2>
              <p className="text-[11px] text-slate-500 mt-0.5">
                بسته انتخابی: <span className="font-bold text-slate-800">{currentPackage.maskedName}</span>
              </p>
            </div>
            <button
              type="button"
              onClick={() => setCurrentStep('packages')}
              className="text-xs font-bold text-[#0F766E] bg-teal-50 hover:bg-teal-100 border border-teal-200 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
            >
              <ArrowRight className="w-3.5 h-3.5" />
              <span>تغییر بسته</span>
            </button>
          </div>

          {/* Provider Badge in Invoice */}
          <div className="p-2.5 bg-slate-50 border border-slate-200/80 rounded-xl flex items-center justify-between text-xs text-slate-600">
            <span className="flex items-center gap-1.5">
              <Store className="w-3.5 h-3.5 text-[#0F766E]" />
              <span>ارائه‌دهنده تخصیص‌یافته:</span>
              <span className="font-bold text-slate-800">{currentPackage.maskedName}</span>
            </span>
          </div>

          {/* Invoice Table Container */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3 shadow-2xs">
            {/* Line Items Table */}
            <div className="space-y-2.5 divide-y divide-slate-100 text-xs">
              {invoiceLines.map((line) => (
                <div key={line.id} className="pt-2.5 first:pt-0 space-y-1">
                  <div className="flex items-center justify-between font-bold text-slate-800">
                    <span>
                      {line.name} ({line.selectedBrand === 'iranian' ? line.iranianBrandName : line.foreignBrandName})
                    </span>
                    <span className="font-mono">{line.originalPrice.toLocaleString('fa-IR')} تومان</span>
                  </div>

                  <div className="grid grid-cols-2 gap-1 text-[11px] text-slate-500 font-medium">
                    <div>کاهش بیمه پایه: <span className="text-teal-700 font-mono font-bold">-{line.baseInsDeduction.toLocaleString('fa-IR')}</span></div>
                    <div>کاهش بیمه تکمیلی: <span className="text-teal-700 font-mono font-bold">-{line.compInsDeduction.toLocaleString('fa-IR')}</span></div>
                  </div>

                  {line.brandDiff > 0 && (
                    <p className="text-[10px] text-amber-700 font-bold">
                      + مابه‌التفاوت برند خارجی: {line.brandDiff.toLocaleString('fa-IR')} تومان
                    </p>
                  )}
                </div>
              ))}
            </div>

            {/* Totals Summary Breakdown */}
            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200/80 space-y-2 text-xs pt-3">
              <div className="flex justify-between text-slate-600">
                <span>مجموع قیمت مصوب داروها:</span>
                <span className="font-mono">{totalBasePrice.toLocaleString('fa-IR')} تومان</span>
              </div>
              <div className="flex justify-between text-teal-800 font-semibold">
                <span>سهم پرداختی بیمه پایه:</span>
                <span className="font-mono">-{totalBaseInsurance.toLocaleString('fa-IR')} تومان</span>
              </div>
              <div className="flex justify-between text-teal-800 font-semibold">
                <span>سهم پرداختی بیمه تکمیلی:</span>
                <span className="font-mono">-{totalCompInsurance.toLocaleString('fa-IR')} تومان</span>
              </div>
              {totalBrandDiff > 0 && (
                <div className="flex justify-between text-amber-800 font-semibold">
                  <span>مابه‌التفاوت برند انتخابی بیمار:</span>
                  <span className="font-mono">+{totalBrandDiff.toLocaleString('fa-IR')} تومان</span>
                </div>
              )}
              <div className="flex justify-between text-slate-600">
                <span>هزینه خدمات تحویل / ارسال:</span>
                <span className="font-mono font-bold">
                  {currentPackage.deliveryFee === 0 ? 'رایگان (تحویل حضوری)' : `+${currentPackage.deliveryFee.toLocaleString('fa-IR')} تومان`}
                </span>
              </div>

              <div className="border-t border-slate-300 pt-2.5 flex justify-between items-center font-extrabold text-[#0F766E] text-sm">
                <span>مبلغ نهایی قابل پرداخت بیمار:</span>
                <span className="font-mono text-base">{finalPayableTotal.toLocaleString('fa-IR')} تومان</span>
              </div>
            </div>
          </div>

          {/* Payment CTA */}
          <button
            type="button"
            onClick={handleProceedToPayment}
            className="w-full py-3.5 px-4 bg-[#0F766E] hover:bg-[#115E59] text-white font-bold rounded-xl shadow-lg shadow-teal-700/20 flex items-center justify-center gap-2 transition-all cursor-pointer text-sm"
          >
            <span>تایید پیش‌فاکتور و ورود به درگاه پرداخت</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};

