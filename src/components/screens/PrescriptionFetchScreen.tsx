import React, { useState } from 'react';
import { 
  Search, AlertTriangle, CheckCircle2, ShieldAlert, ArrowLeft, 
  HelpCircle, Sparkles, Check, DollarSign, Pill, Info, RefreshCw
} from 'lucide-react';
import { PrescriptionDrugItem, BrandChoice, MainTab } from '../../types';

interface PrescriptionFetchScreenProps {
  prescriptionItems: PrescriptionDrugItem[];
  onUpdateItems: (items: PrescriptionDrugItem[]) => void;
  onNavigateTab: (tab: MainTab) => void;
}

export const PrescriptionFetchScreen: React.FC<PrescriptionFetchScreenProps> = ({
  prescriptionItems = [],
  onUpdateItems,
  onNavigateTab,
}) => {
  const [refCode, setRefCode] = useState('10203');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [subStep, setSubStep] = useState<'query' | 'items'>('query');

  // FSD v1.1 Error Code Mapping Test Handler
  const handleFetchPrescription = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const cleanedCode = refCode.trim();
    if (!cleanedCode) {
      setErrorMessage('لطفاً کد پیگیری نسخه را وارد نمایید.');
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);

    setTimeout(() => {
      setIsLoading(false);
      switch (cleanedCode) {
        case '00000':
          setErrorMessage('کد نسخه در سامانه پرونده الکترونیک سلامت (سپاس) یافت نشد.');
          setSubStep('query');
          break;
        case '99999':
          setErrorMessage('خطای برقراری ارتباط با سامانه سپاس (Connection Timeout). لطفاً مجدداً تلاش کنید.');
          setSubStep('query');
          break;
        case '22222':
          setErrorMessage('این نسخه قبلاً در سامانه ثبت شده و در حال پردازش می‌باشد.');
          setSubStep('query');
          break;
        case '33333':
          setErrorMessage('تاریخ اعتبار قانونی این نسخه به پایان رسیده است.');
          setSubStep('query');
          break;
        case '44444':
          setErrorMessage('این نسخه متعلق به کد ملی دیگری می‌باشد و امکان ثبت آن برای شما وجود ندارد.');
          setSubStep('query');
          break;
        case '55555':
          setErrorMessage('این نسخه قبلاً تحویل بیمار داده شده است.');
          setSubStep('query');
          break;
        default:
          // Valid Code - Transition to separate items page
          setErrorMessage(null);
          setSubStep('items');
          break;
      }
    }, 800);
  };

  const handleBrandChange = (itemId: string, brand: BrandChoice) => {
    const updated = prescriptionItems.map((item) => {
      if (item.id === itemId) {
        return { ...item, selectedBrand: brand };
      }
      return item;
    });
    onUpdateItems(updated);
  };

  const handleSelectAllIranian = () => {
    const updated = prescriptionItems.map((item) => ({ ...item, selectedBrand: 'iranian' as BrandChoice }));
    onUpdateItems(updated);
  };

  // Calculate Brand Difference Total
  const totalBrandDifference = prescriptionItems.reduce((acc, item) => {
    if (item.selectedBrand === 'foreign') {
      return acc + (item.foreignPrice - item.iranianPrice);
    }
    return acc;
  }, 0);

  return (
    <div id="prescription-fetch-screen" className="space-y-4 text-right">
      {/* Visual Step Progress Bar */}
      <div className="bg-slate-50 border border-slate-200/80 p-2.5 rounded-2xl flex items-center justify-between text-xs font-bold text-slate-600">
        <div className={`flex items-center gap-1.5 ${subStep === 'query' ? 'text-[#0F766E]' : 'text-slate-400'}`}>
          <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono ${subStep === 'query' ? 'bg-[#0F766E] text-white' : 'bg-teal-100 text-[#0F766E]'}`}>
            ۱
          </span>
          <span>استعلام کد</span>
        </div>
        <span className="text-slate-300">←</span>
        <div className={`flex items-center gap-1.5 ${subStep === 'items' ? 'text-[#0F766E]' : 'text-slate-400'}`}>
          <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono ${subStep === 'items' ? 'bg-[#0F766E] text-white' : 'bg-slate-200 text-slate-500'}`}>
            ۲
          </span>
          <span>اقلام و برند</span>
        </div>
        <span className="text-slate-300">←</span>
        <div className="flex items-center gap-1.5 text-slate-400">
          <span className="w-5 h-5 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center text-[10px] font-mono">
            ۳
          </span>
          <span>ارزیابی بالینی</span>
        </div>
      </div>

      {/* PAGE 1: CODE QUERY SCREEN */}
      {subStep === 'query' && (
        <div className="space-y-4">
          {/* Screen Header */}
          <div>
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Search className="w-5 h-5 text-[#0F766E]" />
              مرحله ۱: استعلام کد نسخه الکترونیک
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              کد پیگیری نسخه الکترونیک صادرشده توسط پزشک را وارد نموده و دکمه استعلام را فشار دهید.
            </p>
          </div>

          {/* Code Input Form */}
          <form onSubmit={handleFetchPrescription} className="space-y-3">
            <label className="block text-xs font-bold text-slate-700">
              کد پیگیری نسخه الکترونیک (سپاس / بیمه):
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={refCode}
                onChange={(e) => setRefCode(e.target.value)}
                placeholder="مثال: 10203"
                dir="ltr"
                className="flex-1 px-3.5 py-3 bg-white border border-slate-300 rounded-xl text-sm font-mono font-bold text-slate-800 outline-none focus:border-[#0F766E] focus:ring-2 focus:ring-teal-100 transition-all text-center tracking-wider"
              />
              <button
                type="submit"
                disabled={isLoading}
                className="px-5 py-3 bg-[#0F766E] hover:bg-[#115E59] text-white font-bold rounded-xl shadow-md transition-all text-xs flex items-center justify-center gap-2 shrink-0 cursor-pointer disabled:opacity-50"
              >
                {isLoading ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <Search className="w-4 h-4" />
                    <span>استعلام نسخه</span>
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Error Alert Display */}
          {errorMessage && (
            <div className="p-3.5 bg-red-50 border border-red-200 rounded-xl flex items-start gap-2.5 text-red-900 text-xs">
              <AlertTriangle className="w-4 h-4 text-[#E11D48] shrink-0 mt-0.5" />
              <div className="leading-relaxed font-semibold">{errorMessage}</div>
            </div>
          )}
        </div>
      )}

      {/* PAGE 2: SEPARATE PRESCRIPTION DETAILS & ITEMS SCREEN */}
      {subStep === 'items' && (
        <div className="space-y-3.5">
          {/* Back Button & Header */}
          <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
            <div>
              <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-1.5">
                <Pill className="w-4 h-4 text-[#0F766E]" />
                اقلام نسخه کد {refCode}
              </h2>
              <p className="text-[11px] text-slate-500">پزشک معالج: دکتر محمد علوی (متخصص داخلی)</p>
            </div>
            <button
              type="button"
              onClick={() => setSubStep('query')}
              className="text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
            >
              <span>تغییر کد نسخه</span>
            </button>
          </div>

          <div className="bg-teal-50/80 border border-teal-200 p-2.5 rounded-xl flex items-center justify-between text-xs text-[#0F766E] font-bold">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#0F766E]" />
              اطلاعات نسخه با موفقیت از سامانه سپاس فراخوانی شد
            </span>
            <span className="text-[10px] bg-[#0F766E] text-white px-2 py-0.5 rounded font-mono">
              تعداد: ۳ قلم
            </span>
          </div>

          {/* Header section */}
          <div className="pt-1">
            <span className="text-xs font-extrabold text-slate-800">انتخاب برند داروها:</span>
          </div>

          {/* Price Difference Warning Banner if any foreign brand is selected */}
          {totalBrandDifference > 0 && (
            <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl flex items-center justify-between text-amber-900 text-xs">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
                <span>مابه‌التفاوت برند خارجی:</span>
              </div>
              <span className="font-bold font-mono">
                +{totalBrandDifference.toLocaleString('fa-IR')} تومان پرداختی بیمار
              </span>
            </div>
          )}

          {/* Prescription Items */}
          <div className="space-y-3">
            {prescriptionItems.map((item) => {
              const isIranian = item.selectedBrand === 'iranian';

              return (
                <div
                  key={item.id}
                  className="p-3.5 bg-white border border-slate-200 rounded-2xl space-y-3 shadow-2xs hover:border-slate-300 transition-all"
                >
                  {/* Drug Info */}
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-sm font-extrabold text-slate-900">{item.name}</h4>
                      <p className="text-[11px] text-slate-400 font-mono">{item.genericName}</p>
                      <p className="text-xs text-slate-600 mt-1 font-medium">
                        دوز و تعداد: <span className="font-bold text-slate-800">{item.quantity} عدد</span> | {item.dosage}
                      </p>
                    </div>
                    <span className="px-2 py-0.5 bg-slate-100 border border-slate-200 text-slate-600 text-[10px] font-bold rounded-md">
                      تعداد: {item.quantity}
                    </span>
                  </div>

                  {/* Brand Choice Toggle Cards (Iranian vs Foreign) */}
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    {/* Iranian Brand Option (DEFAULT & CHEAPEST) */}
                    <button
                      type="button"
                      onClick={() => handleBrandChange(item.id, 'iranian')}
                      className={`p-2.5 rounded-xl border text-right transition-all cursor-pointer relative ${
                        isIranian
                          ? 'bg-teal-50/80 border-[#0F766E] shadow-2xs'
                          : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] font-bold text-teal-800 bg-teal-100 px-1.5 py-0.2 rounded">
                          برند تولید داخل (پوشش کامل بیمه)
                        </span>
                        {isIranian && <Check className="w-4 h-4 text-[#0F766E]" />}
                      </div>
                      <p className="text-xs font-bold text-slate-800">{item.iranianBrandName}</p>
                      <p className="text-[11px] text-slate-600 font-mono mt-0.5">
                        {item.iranianPrice.toLocaleString('fa-IR')} تومان
                      </p>
                    </button>

                    {/* Foreign Brand Option */}
                    <button
                      type="button"
                      onClick={() => handleBrandChange(item.id, 'foreign')}
                      className={`p-2.5 rounded-xl border text-right transition-all cursor-pointer relative ${
                        !isIranian
                          ? 'bg-amber-50/80 border-amber-600 shadow-2xs'
                          : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] font-bold text-amber-800 bg-amber-100 px-1.5 py-0.2 rounded">
                          برند خارجی
                        </span>
                        {!isIranian && <Check className="w-4 h-4 text-amber-700" />}
                      </div>
                      <p className="text-xs font-bold text-slate-800">{item.foreignBrandName}</p>
                      <p className="text-[11px] text-amber-800 font-mono font-bold mt-0.5">
                        {item.foreignPrice.toLocaleString('fa-IR')} تومان
                      </p>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Submit Button to Proceed to Clinical Gate */}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => onNavigateTab('clinical-review')}
              className="w-full py-3.5 px-4 bg-[#0F766E] hover:bg-[#115E59] text-white font-bold rounded-xl shadow-lg shadow-teal-700/20 flex items-center justify-center gap-2 transition-all cursor-pointer text-sm"
            >
              <span>بررسی تداخلات و ارزیابی بالینی</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
