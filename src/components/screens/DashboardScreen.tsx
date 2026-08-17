import React, { useState } from 'react';
import { 
  PlusCircle, Pill, Stethoscope, Truck, Clock, ShieldCheck, 
  ChevronLeft, AlertCircle, HeartPulse, Activity, Plus, Trash2, CheckCircle2, ArrowRight
} from 'lucide-react';
import { UserProfileData, OrderRecord, MedicalRecord, MainTab } from '../../types';

interface DashboardScreenProps {
  userProfile: UserProfileData;
  activeOrder?: OrderRecord;
  medicalRecord: MedicalRecord;
  onUpdateMedicalRecord: (record: MedicalRecord) => void;
  onNavigateTab: (tab: MainTab) => void;
}

export const DashboardScreen: React.FC<DashboardScreenProps> = ({
  userProfile,
  activeOrder,
  medicalRecord,
  onUpdateMedicalRecord,
  onNavigateTab,
}) => {
  const [newMed, setNewMed] = useState('');
  const [newAllergy, setNewAllergy] = useState('');
  const [newCondition, setNewCondition] = useState('');
  const [showAddMed, setShowAddMed] = useState(false);
  const [showAddAllergy, setShowAddAllergy] = useState(false);

  const handleAddMedication = () => {
    if (!newMed.trim()) return;
    onUpdateMedicalRecord({
      ...medicalRecord,
      activeMedications: [...medicalRecord.activeMedications, newMed.trim()],
    });
    setNewMed('');
    setShowAddMed(false);
  };

  const handleRemoveMedication = (index: number) => {
    const updated = [...medicalRecord.activeMedications];
    updated.splice(index, 1);
    onUpdateMedicalRecord({ ...medicalRecord, activeMedications: updated });
  };

  const handleAddAllergy = () => {
    if (!newAllergy.trim()) return;
    onUpdateMedicalRecord({
      ...medicalRecord,
      allergies: [...medicalRecord.allergies, newAllergy.trim()],
    });
    setNewAllergy('');
    setShowAddAllergy(false);
  };

  const handleRemoveAllergy = (index: number) => {
    const updated = [...medicalRecord.allergies];
    updated.splice(index, 1);
    onUpdateMedicalRecord({ ...medicalRecord, allergies: updated });
  };

  return (
    <div id="dashboard-screen" className="space-y-4 text-right">
      {/* 1. ACTIVE ORDER HERO CARD (COMPACT STATE) */}
      {activeOrder && activeOrder.status !== 'DELIVERED' && activeOrder.status !== 'CANCELLED' ? (
        <div className="bg-gradient-to-br from-[#0F766E] to-[#042F2E] text-white p-3.5 rounded-xl shadow-md space-y-2">
          <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
              <span className="text-xs font-bold text-teal-100">سفارش در حال پردازش</span>
              <span className="text-[10px] font-mono bg-white/15 px-1.5 py-0.2 rounded text-teal-200">
                {activeOrder.id}
              </span>
            </div>
            <span className="text-xs font-bold text-teal-300 font-mono">{activeOrder.etaMinutes} دقیقه تا تحویل</span>
          </div>

          <div className="flex items-center justify-between text-xs pt-0.5">
            <div className="truncate pl-2">
              <p className="font-bold text-white text-xs truncate">{activeOrder.pharmacyName}</p>
              <p className="text-[10px] text-teal-100/80 truncate">{activeOrder.doctorName}</p>
            </div>
            <button
              onClick={() => onNavigateTab('order-tracking')}
              className="shrink-0 py-1.5 px-3 bg-white hover:bg-teal-50 text-[#0F766E] font-bold rounded-lg shadow-2xs text-[11px] flex items-center gap-1 cursor-pointer transition-colors"
            >
              <span>پیگیری زنده</span>
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      ) : (
        /* Empty State Banner */
        <div className="bg-gradient-to-r from-teal-50 to-slate-50 border border-teal-200 p-4 rounded-2xl text-slate-800 space-y-2.5 shadow-2xs">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-sm font-extrabold text-slate-900">ثبت نسخه جدید الکترونیک</h3>
              <p className="text-[11px] text-slate-500 mt-0.5">
                با وارد کردن کد پیگیری نسخه، به صورت خودکار قیمت و بیمه استعلام می‌شود.
              </p>
            </div>
            <div className="w-8 h-8 rounded-xl bg-[#0F766E] text-white flex items-center justify-center shrink-0">
              <PlusCircle className="w-5 h-5" />
            </div>
          </div>

          <button
            onClick={() => onNavigateTab('prescription-fetch')}
            className="w-full py-2.5 px-4 bg-[#0F766E] hover:bg-[#115E59] text-white font-bold rounded-xl shadow-md transition-all text-xs flex items-center justify-center gap-2 cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span>استعلام و ثبت کد نسخه الکترونیک</span>
          </button>
        </div>
      )}

      {/* 2. QUICK SERVICES GRID (4 Core Services) */}
      <div>
        <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
          خدمات سریع مدیار:
        </h3>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => onNavigateTab('prescription-fetch')}
            className="p-3 bg-white hover:bg-teal-50/50 border border-slate-200 hover:border-teal-300 rounded-xl text-right transition-all group shadow-2xs cursor-pointer"
          >
            <div className="w-8 h-8 rounded-lg bg-teal-50 text-[#0F766E] flex items-center justify-center mb-1.5 group-hover:scale-105 transition-transform">
              <PlusCircle className="w-4 h-4 text-[#0F766E]" />
            </div>
            <p className="text-xs font-extrabold text-slate-800">نسخه الکترونیک</p>
            <p className="text-[10px] text-slate-500 mt-0.5">استعلام آنلاین بیمه و دارو</p>
          </button>

          <button
            onClick={() => alert('بخش سفارش داروهای بدون نسخه (OTC) به زودی فعال می‌شود.')}
            className="p-3 bg-white hover:bg-teal-50/50 border border-slate-200 hover:border-teal-300 rounded-xl text-right transition-all group shadow-2xs cursor-pointer"
          >
            <div className="w-8 h-8 rounded-lg bg-teal-50 text-[#0F766E] flex items-center justify-center mb-1.5 group-hover:scale-105 transition-transform">
              <Pill className="w-4 h-4 text-[#0F766E]" />
            </div>
            <p className="text-xs font-extrabold text-slate-800">داروهای مکمل و OTC</p>
            <p className="text-[10px] text-slate-500 mt-0.5">مکمل‌ها و لوازم بهداشتی</p>
          </button>

          <button
            onClick={() => alert('خدمات سلامت در محل: نمونه‌گیری و تزریقات در منزل.')}
            className="p-3 bg-white hover:bg-teal-50/50 border border-slate-200 hover:border-teal-300 rounded-xl text-right transition-all group shadow-2xs cursor-pointer"
          >
            <div className="w-8 h-8 rounded-lg bg-teal-50 text-[#0F766E] flex items-center justify-center mb-1.5 group-hover:scale-105 transition-transform">
              <Truck className="w-4 h-4 text-[#0F766E]" />
            </div>
            <p className="text-xs font-extrabold text-slate-800">سلامت در محل</p>
            <p className="text-[10px] text-slate-500 mt-0.5">تزریقات و پرستاری خانگی</p>
          </button>

          <button
            onClick={() => alert('مشاوره دارویی با داروسازان بالینی فعال است.')}
            className="p-3 bg-white hover:bg-teal-50/50 border border-slate-200 hover:border-teal-300 rounded-xl text-right transition-all group shadow-2xs cursor-pointer"
          >
            <div className="w-8 h-8 rounded-lg bg-teal-50 text-[#0F766E] flex items-center justify-center mb-1.5 group-hover:scale-105 transition-transform">
              <Stethoscope className="w-4 h-4 text-[#0F766E]" />
            </div>
            <p className="text-xs font-extrabold text-slate-800">مشاوره داروساز</p>
            <p className="text-[10px] text-slate-500 mt-0.5">ارزیابی تداخل و نحوه مصرف</p>
          </button>
        </div>
      </div>

      {/* 3. MEDICAL HISTORY & ALLERGIES WIDGETS */}
      <div className="space-y-2.5 pt-1">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
            <Activity className="w-4 h-4 text-[#0F766E]" />
            <span>سوابق دارویی و حساسیت‌ها</span>
          </h3>
        </div>

        {/* Active Medications Widget */}
        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-slate-800">
            <span className="flex items-center gap-1 text-[#0F766E]">
              <Pill className="w-3.5 h-3.5" />
              داروهای مصرفی فعال
            </span>
            <button
              type="button"
              onClick={() => setShowAddMed(!showAddMed)}
              className="text-[#0F766E] text-[11px] hover:underline flex items-center gap-0.5 font-bold cursor-pointer"
            >
              <Plus className="w-3 h-3" />
              افزودن دارو
            </button>
          </div>

          {showAddMed && (
            <div className="flex items-center gap-1.5 pt-1">
              <input
                type="text"
                placeholder="نام داروی جدید..."
                value={newMed}
                onChange={(e) => setNewMed(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddMedication()}
                className="flex-1 px-2.5 py-1 bg-white border border-slate-300 rounded-lg text-xs outline-none focus:border-[#0F766E]"
              />
              <button
                type="button"
                onClick={handleAddMedication}
                className="px-2.5 py-1 bg-[#0F766E] text-white rounded-lg text-xs font-bold cursor-pointer"
              >
                ثبت
              </button>
            </div>
          )}

          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {(medicalRecord?.activeMedications || []).map((med, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1 px-2 py-0.5 bg-white border border-slate-200 rounded-md text-[11px] text-slate-700 font-medium"
              >
                <span>{med}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveMedication(idx)}
                  className="text-slate-400 hover:text-red-600 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-2.5 h-2.5" />
                </button>
              </span>
            ))}
          </div>
        </div>

        {/* Drug Allergies & Chronic Conditions Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {/* Allergies */}
          <div className="p-3 bg-amber-50/60 rounded-xl border border-amber-200 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-amber-900">
              <span className="flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 text-amber-700" />
                حساسیت‌های دارویی
              </span>
              <button
                type="button"
                onClick={() => setShowAddAllergy(!showAddAllergy)}
                className="text-amber-800 text-[11px] hover:underline flex items-center gap-0.5 font-bold cursor-pointer"
              >
                <Plus className="w-3 h-3" />
                افزودن حساسیت
              </button>
            </div>

            {showAddAllergy && (
              <div className="flex items-center gap-1.5 pt-1">
                <input
                  type="text"
                  placeholder="نام داروی حساسیت‌زا..."
                  value={newAllergy}
                  onChange={(e) => setNewAllergy(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddAllergy()}
                  className="flex-1 px-2 py-1 bg-white border border-amber-300 rounded-lg text-xs outline-none focus:border-amber-600"
                />
                <button
                  type="button"
                  onClick={handleAddAllergy}
                  className="px-2.5 py-1 bg-amber-700 text-white rounded-lg text-xs font-bold cursor-pointer"
                >
                  ثبت
                </button>
              </div>
            )}

            <div className="flex flex-wrap gap-1 pt-0.5">
              {(!medicalRecord?.allergies || medicalRecord.allergies.length === 0) ? (
                <span className="text-[11px] text-amber-700/80 italic">حساسیت دارویی ثبت نشده است</span>
              ) : (
                (medicalRecord.allergies || []).map((allergy, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1 px-2 py-0.5 bg-white border border-amber-200 text-amber-900 rounded-md text-[11px] font-medium"
                  >
                    <span>{allergy}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveAllergy(idx)}
                      className="text-amber-400 hover:text-red-600 cursor-pointer font-bold"
                    >
                      ×
                    </button>
                  </span>
                ))
              )}
            </div>
          </div>

          {/* Chronic Conditions */}
          <div className="p-3 bg-teal-50/60 rounded-xl border border-teal-200 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-teal-900">
              <span className="flex items-center gap-1">
                <HeartPulse className="w-3.5 h-3.5 text-[#0F766E]" />
                بیماری‌های مزمن
              </span>
            </div>
            <div className="flex flex-wrap gap-1">
              {(medicalRecord?.chronicConditions || []).map((cond, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1 px-2 py-0.5 bg-white border border-teal-200 text-teal-900 rounded-md text-[11px] font-medium"
                >
                  <span>{cond}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
