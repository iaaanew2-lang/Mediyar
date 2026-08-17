import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, AlertTriangle, AlertOctagon, CheckCircle2, 
  ArrowLeft, Lock, FileText, UserCheck, Stethoscope, Search, Loader2, Building2
} from 'lucide-react';
import { ClinicalInteraction, InteractionSeverity, MainTab } from '../../types';
import { INTERACTION_PRESETS } from '../../data/mockData';

interface ClinicalReviewScreenProps {
  onNavigateTab: (tab: MainTab) => void;
  onSetInteractionAcknowledged: (ack: boolean) => void;
  onSetOrderClinicalReview: () => void;
}

export const ClinicalReviewScreen: React.FC<ClinicalReviewScreenProps> = ({
  onNavigateTab,
  onSetInteractionAcknowledged,
  onSetOrderClinicalReview,
}) => {
  const [activePreset, setActivePreset] = useState<InteractionSeverity>('moderate');
  const [isAcknowledged, setIsAcknowledged] = useState(false);
  const [isSearchingPharmacies, setIsSearchingPharmacies] = useState(false);
  const [searchStep, setSearchStep] = useState(1);

  const interactions = INTERACTION_PRESETS[activePreset] || [];

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;
    setIsAcknowledged(checked);
    onSetInteractionAcknowledged(checked);
  };

  const handleProceed = () => {
    if (activePreset === 'severe') {
      onSetOrderClinicalReview();
      alert('نسخه به علت تداخل شدید جهت ارزیابی به داروساز بالینی ارجاع گردید.');
      onNavigateTab('orders-history');
      return;
    }

    if (activePreset === 'moderate' && !isAcknowledged) {
      // Auto-acknowledge or set acknowledged to ensure smooth user flow
      setIsAcknowledged(true);
      onSetInteractionAcknowledged(true);
    }

    // Direct transition to the Delivery Address & Location Selection step
    onNavigateTab('delivery-address');
  };

  if (isSearchingPharmacies) {
    return (
      <div id="searching-pharmacies-screen" className="py-8 px-4 text-center space-y-6 dir-rtl">
        <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border-4 border-teal-100 border-t-[#0F766E] animate-spin" />
          <Building2 className="w-9 h-9 text-[#0F766E] animate-pulse" />
        </div>

        <div className="space-y-2">
          <h3 className="text-lg font-extrabold text-slate-900">
            در حال جستجو و استعلام از داروخانه‌ها...
          </h3>
          <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
            سیستم هوشمند مدیار در حال استعلام موجودی ۳ قلم دارو از ۴۸ مرکز دارویی فعال اطراف شماست.
          </p>
        </div>

        {/* Dynamic Search Steps */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 max-w-sm mx-auto space-y-3 text-right text-xs">
          <div className={`flex items-center justify-between p-2 rounded-xl transition-all ${searchStep >= 1 ? 'bg-teal-50 text-[#0F766E] font-bold border border-teal-200' : 'text-slate-400'}`}>
            <span className="flex items-center gap-2">
              {searchStep > 1 ? <CheckCircle2 className="w-4 h-4 text-[#0F766E]" /> : <Loader2 className="w-4 h-4 animate-spin" />}
              ارتباط با ۴۸ داروخانه شبانه‌روزی شعاع ۵ کیلومتری
            </span>
          </div>

          <div className={`flex items-center justify-between p-2 rounded-xl transition-all ${searchStep >= 2 ? 'bg-teal-50 text-[#0F766E] font-bold border border-teal-200' : 'text-slate-400'}`}>
            <span className="flex items-center gap-2">
              {searchStep > 2 ? <CheckCircle2 className="w-4 h-4 text-[#0F766E]" /> : searchStep === 2 ? <Loader2 className="w-4 h-4 animate-spin" /> : <div className="w-4 h-4 rounded-full bg-slate-200" />}
              تایید موجودی کامل برندهای درخواستی بیمار
            </span>
          </div>

          <div className={`flex items-center justify-between p-2 rounded-xl transition-all ${searchStep >= 3 ? 'bg-teal-50 text-[#0F766E] font-bold border border-teal-200' : 'text-slate-400'}`}>
            <span className="flex items-center gap-2">
              {searchStep >= 3 ? <Loader2 className="w-4 h-4 animate-spin" /> : <div className="w-4 h-4 rounded-full bg-slate-200" />}
              استعلام نرخ پیک و ساخت پکیج‌های پیشنهادی
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div id="clinical-review-screen" className="space-y-4 text-right">
      {/* Screen Header */}
      <div>
        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
          <Stethoscope className="w-5 h-5 text-[#0F766E]" />
          ارزیابی بالینی و تداخلات دارویی
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          پایش هوشمند همزمان تداخلات دارویی، دوز مجاز و آلرژی‌های ثبت‌شده بیمار
        </p>
      </div>

      {/* STATE 1: NO INTERACTION (GREEN) */}
      {activePreset === 'none' && (
        <div className="p-4 bg-teal-50 border border-teal-200 rounded-2xl space-y-2 text-[#0F766E]">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-[#0D9488]" />
            <h3 className="text-sm font-extrabold text-[#0F766E]">
              هیچ‌گونه تداخل دارویی خطرناکی یافت نشد
            </h3>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            نسخه شما با سوابق دارویی و حساسیت‌های ثبت‌شده در پرونده مطابقت کامل دارد و آماده تامین از داروخانه‌های مجاز می‌باشد.
          </p>
        </div>
      )}

      {/* STATE 2: MODERATE INTERACTION (AMBER / WARNING) */}
      {activePreset === 'moderate' && (
        <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl space-y-3">
          <div className="flex items-center gap-2 text-amber-900">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
            <h3 className="text-sm font-extrabold">هشدار تداخل دارویی متوسط</h3>
          </div>

          {interactions.map((item, idx) => (
            <div key={idx} className="bg-white p-3 rounded-xl border border-amber-200 space-y-1 text-xs">
              <p className="font-bold text-slate-800">
                تداخل بین: <span className="text-amber-800">{item.drugA}</span> و <span className="text-amber-800">{item.drugB}</span>
              </p>
              <p className="text-slate-600 leading-relaxed">{item.description}</p>
              <p className="text-amber-800 font-semibold pt-1">توصیه: {item.recommendation}</p>
            </div>
          ))}

          {/* Mandatory Patient Acknowledgment Checkbox (FSD Rule) */}
          <label className="flex items-start gap-2.5 bg-white p-3 rounded-xl border border-amber-300 cursor-pointer pt-2">
            <input
              type="checkbox"
              checked={isAcknowledged}
              onChange={handleCheckboxChange}
              className="mt-0.5 w-4 h-4 rounded text-[#0F766E] focus:ring-[#0F766E] cursor-pointer"
            />
            <span className="text-xs font-bold text-slate-800 leading-relaxed">
              از تداخل متوسط دارویی آگاه هستم و دستورات نحوه مصرف را رعایت خواهم نمود.
            </span>
          </label>
        </div>
      )}

      {/* STATE 3: SEVERE INTERACTION (RED / BLOCKING / CLINICAL GATE) */}
      {activePreset === 'severe' && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-2xl space-y-3">
          <div className="flex items-center gap-2 text-red-900">
            <AlertOctagon className="w-5 h-5 text-[#E11D48] shrink-0" />
            <h3 className="text-sm font-extrabold">هشدار حیاتی: تداخل شدید دارویی</h3>
          </div>

          {interactions.map((item, idx) => (
            <div key={idx} className="bg-white p-3 rounded-xl border border-red-200 space-y-1 text-xs">
              <p className="font-bold text-slate-800">
                تداخل بین: <span className="text-red-700">{item.drugA}</span> و <span className="text-red-700">{item.drugB}</span>
              </p>
              <p className="text-slate-600 leading-relaxed">{item.description}</p>
              <p className="text-red-700 font-bold pt-1">اقدام الزامی: {item.recommendation}</p>
            </div>
          ))}

          <div className="p-3 bg-red-100/70 rounded-xl border border-red-300 text-red-900 text-xs flex items-center gap-2">
            <Lock className="w-4 h-4 text-[#E11D48] shrink-0" />
            <span className="font-bold">
              تامین خودکار مسدود گردید. این سفارش جهت تایید سلامتی به گیت داروساز بالینی ارجاع می‌شود.
            </span>
          </div>
        </div>
      )}

      {/* Action CTA */}
      <div className="pt-2">
        <button
          type="button"
          onClick={handleProceed}
          className={`w-full py-3.5 px-4 font-bold rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all cursor-pointer text-sm text-white ${
            activePreset === 'severe'
              ? 'bg-[#E11D48] hover:bg-red-700 shadow-red-700/20'
              : 'bg-[#0F766E] hover:bg-[#115E59] shadow-teal-700/20'
          }`}
        >
          {activePreset === 'severe' ? (
            <>
              <Stethoscope className="w-4 h-4" />
              <span>ارسال جهت بررسی داروساز بالینی</span>
            </>
          ) : (
            <>
              <span>تأیید ارزیابی و انتخاب آدرس تحویل</span>
              <ArrowLeft className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </div>
  );
};
