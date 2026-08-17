import React, { useState, useRef, useEffect } from 'react';
import { AppStep, RegisterErrorType } from '../types';
import { 
  Sliders, 
  WifiOff, 
  RefreshCw, 
  Smartphone, 
  Building2,
  User,
  ShieldCheck,
  ShieldAlert,
  Zap,
  History,
  X,
  AlertTriangle,
  PackageX,
  Radio,
  CheckCircle2,
  ChevronRight,
  Sparkles,
  KeyRound
} from 'lucide-react';
import { PortalMode, useEcosystem } from '../context/EcosystemContext';
import { SupportNavTab, AdminNavTab } from '../types/fsd';

interface DevControlToolbarProps {
  currentStep: AppStep;
  onNavigate: (step: AppStep) => void;
  isOffline: boolean;
  onToggleOffline: () => void;
  registerError: RegisterErrorType;
  onSetRegisterError: (error: RegisterErrorType) => void;
  hasActiveSession: boolean;
  onToggleActiveSession: () => void;
  otpAttempts: number;
  onSetOtpAttempts: (count: number) => void;
  onResetLockout: () => void;
  activePortal?: PortalMode;
  onSwitchPortal?: (portal: PortalMode) => void;
  pharmacyActiveTab?: string;
  onNavigatePharmacyTab?: (tab: string) => void;
  insuranceActiveTab?: string;
  onNavigateInsuranceTab?: (tab: string) => void;
  adminActiveSupportTab?: SupportNavTab;
  onNavigateAdminSupportTab?: (tab: SupportNavTab) => void;
  adminActiveAdminTab?: AdminNavTab;
  onNavigateAdminTab?: (tab: AdminNavTab) => void;
  onRunScenario?: (scenario: 'new_request' | 'priced_ready' | 'paid_preparing' | 'ready_dispatch' | 'completed_edr' | 'claim_approved' | 'settled_insurance' | 'admin_refund_exception' | 'admin_verify_pharmacy') => void;
}

export const DevControlToolbar: React.FC<DevControlToolbarProps> = ({
  currentStep,
  onNavigate,
  isOffline,
  onToggleOffline,
  registerError,
  onSetRegisterError,
  hasActiveSession,
  onToggleActiveSession,
  otpAttempts,
  onSetOtpAttempts,
  onResetLockout,
  activePortal = 'patient',
  onSwitchPortal,
  pharmacyActiveTab = 'dashboard',
  onNavigatePharmacyTab,
  insuranceActiveTab = 'dashboard',
  onNavigateInsuranceTab,
  adminActiveSupportTab = 'SUPPORT_DASHBOARD',
  onNavigateAdminSupportTab,
  adminActiveAdminTab = 'ADMIN_PIPELINE',
  onNavigateAdminTab,
  onRunScenario
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [showAuditModal, setShowAuditModal] = useState<boolean>(false);
  const [feedbackToast, setFeedbackToast] = useState<string | null>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  const { 
    auditEvents, 
    adminCurrentUser, 
    triggerGhostStockReroute, 
    activeOrder,
    cancelPatientOrder
  } = useEcosystem();

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const showToast = (msg: string) => {
    setFeedbackToast(msg);
    setTimeout(() => {
      setFeedbackToast(null);
    }, 2800);
  };

  const steps: { key: AppStep; label: string }[] = [
    { key: 'landing', label: 'اصلی' },
    { key: 'login', label: 'ورود' },
    { key: 'register-step1', label: 'ثبت‌نام' },
    { key: 'otp', label: 'کد OTP' },
    { key: 'locked', label: 'مسدود' },
    { key: 'fetching', label: 'استعلام' },
    { key: 'profile-review', label: 'پروفایل' },
    { key: 'dashboard', label: 'داشبورد' },
    { key: 'prescription-fetch', label: 'ثبت نسخه' },
    { key: 'clinical-review', label: 'گیت بالینی' },
    { key: 'delivery-address', label: 'آدرس' },
    { key: 'fulfillment', label: 'تامین و فاکتور' },
    { key: 'payment', label: 'پرداخت' },
    { key: 'order-tracking', label: 'پیگیری زنده' },
    { key: 'orders-history', label: 'تاریخچه' },
    { key: 'wallet', label: 'کیف پول' },
    { key: 'profile', label: 'حساب کاربر' },
  ];

  const pharmacyTabs: { key: string; label: string }[] = [
    { key: 'dashboard', label: 'داشبورد داروخانه' },
    { key: 'new-requests', label: 'درخواست‌های ورودی' },
    { key: 'fulfillment', label: 'بسته‌بندی و EDR' },
    { key: 'finance', label: 'مالی و تسویه' },
    { key: 'profile', label: 'پروفایل و شیفت' },
  ];

  const insuranceTabs: { key: string; label: string }[] = [
    { key: 'dashboard', label: 'داشبورد بیمه' },
    { key: 'claims', label: 'کارتابل ارزیابی' },
    { key: 'settlement', label: 'گزارش تسویه' },
    { key: 'servers', label: 'سلامت درگاه‌ها' },
    { key: 'tickets', label: 'تیکت‌های پشتیبانی' },
    { key: 'profile', label: 'پروفایل کارشناس' },
  ];

  const supportTabs: { key: SupportNavTab; label: string }[] = [
    { key: 'SUPPORT_DASHBOARD', label: 'عملیات زنده' },
    { key: 'EXCEPTIONS_CANCELLATIONS', label: 'لغو و استرداد' },
    { key: 'RETURNS_DISPUTES', label: 'مرجوعی ۳h' },
    { key: 'UNIFIED_TICKETS', label: 'تیکتینگ یکپارچه' },
  ];

  const superAdminTabs: { key: AdminNavTab; label: string }[] = [
    { key: 'ADMIN_PIPELINE', label: 'جریان کلان' },
    { key: 'PHARMACY_VERIFICATION', label: 'احراز داروخانه' },
    { key: 'INSURANCE_EXPERTS', label: 'کارشناسان بیمه' },
    { key: 'INSURANCE_HEALTH', label: 'سلامت درگاه‌ها' },
    { key: 'SYSTEM_CONFIG', label: 'تنظیمات کلان' },
    { key: 'GLOBAL_AUDIT_TRAIL', label: 'ردپای رویدادها' },
  ];

  const getPortalName = () => {
    switch (activePortal) {
      case 'pharmacy':
        return 'داروخانه';
      case 'insurance':
        return 'بیمه';
      case 'admin':
        return 'مدیریت';
      default:
        return 'بیمار';
    }
  };

  return (
    <>
      {/* Toast Feedback */}
      {feedbackToast && (
        <div className="fixed bottom-14 left-4 z-50 bg-slate-900/95 text-teal-300 text-xs px-3 py-2 rounded-xl border border-teal-500/40 shadow-2xl backdrop-blur animate-in fade-in slide-in-from-bottom-2 duration-200">
          {feedbackToast}
        </div>
      )}

      {/* Floating Trigger & Popover Container */}
      <div 
        ref={popoverRef}
        id="dev-dock-root"
        className="fixed bottom-4 left-4 z-50 font-sans dir-rtl text-right"
      >
        {/* 1. COLLAPSED PILL TRIGGER (Ultra-Compact & Non-Intrusive) */}
        {!isOpen && (
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="h-8 px-2.5 bg-slate-900/85 hover:bg-slate-900 text-slate-300 hover:text-white text-xs rounded-full shadow-lg backdrop-blur-md border border-slate-700/80 flex items-center gap-1.5 cursor-pointer opacity-75 hover:opacity-100 transition-all hover:scale-105"
            title="منوی تست دمو و سناریوها"
          >
            <Sliders className="w-3.5 h-3.5 text-teal-400" />
            <span className="font-semibold text-[11px]">تست دمو</span>
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
          </button>
        )}

        {/* 2. EXPANDED FLYOUT / POPOVER MENU */}
        {isOpen && (
          <div className="w-76 sm:w-80 max-h-[82vh] overflow-y-auto bg-slate-900/98 text-slate-200 text-xs rounded-2xl shadow-2xl p-3 border border-slate-800 space-y-2.5 backdrop-blur-xl animate-in fade-in zoom-in-95 duration-150 custom-scrollbar">
            
            {/* Popover Header */}
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <div className="flex items-center gap-1.5">
                <div className="w-5 h-5 rounded bg-teal-950 border border-teal-700/50 flex items-center justify-center text-teal-400">
                  <Sliders className="w-3 h-3" />
                </div>
                <span className="font-bold text-slate-100 text-xs">میزکار تست دمو</span>
                <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-400 border border-slate-700">
                  {getPortalName()}
                </span>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setShowAuditModal(true)}
                  className="p-1 text-slate-400 hover:text-teal-300 rounded hover:bg-slate-800 cursor-pointer"
                  title="مشاهده لاگ رویدادها"
                >
                  <History className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="p-1 text-slate-400 hover:text-white rounded hover:bg-slate-800 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Group 1: 4 Portals Switcher */}
            <div>
              <p className="text-[10px] font-bold text-slate-400 mb-1">جابه‌جایی سریع پورتال‌ها:</p>
              <div className="grid grid-cols-4 gap-1">
                <button
                  type="button"
                  onClick={() => {
                    onSwitchPortal && onSwitchPortal('patient');
                    showToast('پورتال اپ بیمار فعال شد');
                  }}
                  className={`py-1 px-1 rounded-lg text-[10px] font-bold flex flex-col items-center justify-center gap-0.5 cursor-pointer transition-colors ${
                    activePortal === 'patient'
                      ? 'bg-teal-700 text-white shadow-xs'
                      : 'bg-slate-800/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                  }`}
                >
                  <User className="w-3 h-3" />
                  <span>بیمار</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onSwitchPortal && onSwitchPortal('pharmacy');
                    showToast('سامانه داروخانه فعال شد');
                  }}
                  className={`py-1 px-1 rounded-lg text-[10px] font-bold flex flex-col items-center justify-center gap-0.5 cursor-pointer transition-colors ${
                    activePortal === 'pharmacy'
                      ? 'bg-emerald-700 text-white shadow-xs'
                      : 'bg-slate-800/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                  }`}
                >
                  <Building2 className="w-3 h-3" />
                  <span>داروخانه</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onSwitchPortal && onSwitchPortal('insurance');
                    showToast('پنل بیمه فعال شد');
                  }}
                  className={`py-1 px-1 rounded-lg text-[10px] font-bold flex flex-col items-center justify-center gap-0.5 cursor-pointer transition-colors ${
                    activePortal === 'insurance'
                      ? 'bg-amber-700 text-white shadow-xs'
                      : 'bg-slate-800/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                  }`}
                >
                  <ShieldCheck className="w-3 h-3" />
                  <span>بیمه</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onSwitchPortal && onSwitchPortal('admin');
                    showToast('پنل مدیریت و پشتیبانی فعال شد');
                  }}
                  className={`py-1 px-1 rounded-lg text-[10px] font-bold flex flex-col items-center justify-center gap-0.5 cursor-pointer transition-colors ${
                    activePortal === 'admin'
                      ? 'bg-indigo-700 text-white shadow-xs'
                      : 'bg-slate-800/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                  }`}
                >
                  <ShieldAlert className="w-3 h-3" />
                  <span>مدیریت</span>
                </button>
              </div>
            </div>

            {/* Group 2: End-to-End Scenarios Selector */}
            {onRunScenario && (
              <div className="pt-1 border-t border-slate-800/80">
                <p className="text-[10px] font-bold text-amber-400 mb-1 flex items-center gap-1">
                  <Zap className="w-3 h-3" />
                  <span>سناریوهای زنجیره کامل:</span>
                </p>
                <div className="grid grid-cols-3 gap-1 text-[10px]">
                  <button
                    type="button"
                    onClick={() => {
                      onRunScenario('new_request');
                      showToast('سناریو ۱: نسخه جدید استعلام شد');
                    }}
                    className="p-1 bg-slate-800 hover:bg-slate-700 rounded text-slate-300 font-medium text-right truncate cursor-pointer"
                  >
                    ۱. استعلام نسخه
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onRunScenario('claim_approved');
                      showToast('سناریو ۲: مجوز بیمه صادر شد');
                    }}
                    className="p-1 bg-slate-800 hover:bg-slate-700 rounded text-amber-300 font-medium text-right truncate cursor-pointer"
                  >
                    ۲. تایید بیمه
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onRunScenario('priced_ready');
                      showToast('سناریو ۳: داروخانه قیمت‌گذاری کرد');
                    }}
                    className="p-1 bg-slate-800 hover:bg-slate-700 rounded text-slate-300 font-medium text-right truncate cursor-pointer"
                  >
                    ۳. قیمت داروخانه
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onRunScenario('paid_preparing');
                      showToast('سناریو ۴: پرداخت شد، آماده بسته‌بندی');
                    }}
                    className="p-1 bg-slate-800 hover:bg-slate-700 rounded text-slate-300 font-medium text-right truncate cursor-pointer"
                  >
                    ۴. پرداخت بیمار
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onRunScenario('ready_dispatch');
                      showToast('سناریو ۵: مهر EDR و اعزام پیک');
                    }}
                    className="p-1 bg-slate-800 hover:bg-slate-700 rounded text-slate-300 font-medium text-right truncate cursor-pointer"
                  >
                    ۵. اعزام پیک EDR
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onRunScenario('completed_edr');
                      showToast('سناریو ۶: تحویل با کد ۴ رقمی تکمیل شد');
                    }}
                    className="p-1 bg-slate-800 hover:bg-slate-700 rounded text-teal-300 font-medium text-right truncate cursor-pointer"
                  >
                    ۶. تحویل نهایی
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onRunScenario('settled_insurance');
                      showToast('سناریو ۷: تسویه بیمه انجام شد');
                    }}
                    className="p-1 bg-slate-800 hover:bg-slate-700 rounded text-emerald-300 font-medium text-right truncate cursor-pointer"
                  >
                    ۷. تسویه بیمه
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onRunScenario('admin_refund_exception');
                      showToast('سناریو ۸: کارتابل لغو و استرداد');
                    }}
                    className="p-1 bg-slate-800 hover:bg-slate-700 rounded text-indigo-300 font-medium text-right truncate cursor-pointer"
                  >
                    ۸. استرداد وجه
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onRunScenario('admin_verify_pharmacy');
                      showToast('سناریو ۹: احراز صلاحیت داروخانه');
                    }}
                    className="p-1 bg-slate-800 hover:bg-slate-700 rounded text-indigo-300 font-medium text-right truncate cursor-pointer"
                  >
                    ۹. پروانه داروخانه
                  </button>
                </div>
              </div>
            )}

            {/* Group 3: Error Simulation & Edge Cases */}
            <div className="pt-1 border-t border-slate-800/80">
              <p className="text-[10px] font-bold text-rose-400 mb-1 flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" />
                <span>شبیه‌سازی خطاها و سناریوهای لبه:</span>
              </p>
              <div className="flex flex-wrap gap-1 text-[10px]">
                
                {/* Ghost Stock Reroute */}
                <button
                  type="button"
                  onClick={() => {
                    if (activeOrder) {
                      triggerGhostStockReroute(activeOrder.id);
                      showToast('ناموجودی و بازتوزیع هوشمند سفارش فعال شد');
                    } else {
                      showToast('سفارش فعالی برای ری‌روت وجود ندارد');
                    }
                  }}
                  className="px-1.5 py-1 bg-slate-800 hover:bg-rose-950 text-rose-300 border border-slate-700 hover:border-rose-800 rounded font-medium cursor-pointer flex items-center gap-1"
                >
                  <PackageX className="w-3 h-3" />
                  <span>کد ناموجود (Reroute)</span>
                </button>

                {/* Fill Valid OTP */}
                <button
                  type="button"
                  onClick={() => {
                    onSwitchPortal && onSwitchPortal('patient');
                    onNavigate('otp');
                    showToast('کد OTP تست (123456) آماده ثبت شد');
                  }}
                  className="px-1.5 py-1 bg-slate-800 hover:bg-teal-950 text-teal-300 border border-slate-700 hover:border-teal-800 rounded font-medium cursor-pointer flex items-center gap-1"
                >
                  <KeyRound className="w-3 h-3" />
                  <span>کد تست OTP (123456)</span>
                </button>

                {/* Reset OTP Lockout */}
                <button
                  type="button"
                  onClick={() => {
                    onResetLockout();
                    showToast('قفل کاربر بازنشانی شد');
                  }}
                  className="px-1.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded font-medium cursor-pointer flex items-center gap-1"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>ریست قفل OTP ({otpAttempts}/3)</span>
                </button>

                {/* Clinical Interaction Warning */}
                <button
                  type="button"
                  onClick={() => {
                    onSwitchPortal && onSwitchPortal('patient');
                    onNavigate('clinical-review');
                    showToast('گیت تداخل بالینی باز شد');
                  }}
                  className="px-1.5 py-1 bg-slate-800 hover:bg-amber-950 text-amber-300 border border-slate-700 hover:border-amber-800 rounded font-medium cursor-pointer flex items-center gap-1"
                >
                  <AlertTriangle className="w-3 h-3" />
                  <span>تداخل دارویی بالینی</span>
                </button>

                {/* Toggle Offline */}
                <button
                  type="button"
                  onClick={() => {
                    onToggleOffline();
                    showToast(!isOffline ? 'حالت آفلاین فعال شد' : 'اتصال برقرار شد');
                  }}
                  className={`px-1.5 py-1 rounded font-medium cursor-pointer flex items-center gap-1 border ${
                    isOffline
                      ? 'bg-rose-600 text-white border-rose-500'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
                  }`}
                >
                  <WifiOff className="w-3 h-3" />
                  <span>شبکه آفلاین {isOffline ? '(فعال)' : ''}</span>
                </button>

                {/* Toggle Active Session */}
                <button
                  type="button"
                  onClick={() => {
                    onToggleActiveSession();
                    showToast(!hasActiveSession ? 'سشن فعال روشن شد' : 'سشن خاموش شد');
                  }}
                  className={`px-1.5 py-1 rounded font-medium cursor-pointer flex items-center gap-1 border ${
                    hasActiveSession
                      ? 'bg-teal-600 text-white border-teal-500'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
                  }`}
                >
                  <Smartphone className="w-3 h-3" />
                  <span>سشن قبلی {hasActiveSession ? '(بله)' : '(خیر)'}</span>
                </button>

              </div>
            </div>

            {/* Group 4: Live Order Tracking 6-Phases Scrubber */}
            <div className="pt-1 border-t border-slate-800/80">
              <div className="flex items-center justify-between mb-1">
                <p className="text-[10px] font-bold text-teal-400 flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  <span>کنترل گام‌های رهگیری زنده:</span>
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onSwitchPortal && onSwitchPortal('patient');
                    onNavigate('order-tracking');
                    showToast('انتقال به صفحه رهگیری زنده');
                  }}
                  className="text-[9px] text-slate-400 hover:text-teal-300 underline cursor-pointer"
                >
                  صفحه رهگیری
                </button>
              </div>

              <div className="grid grid-cols-6 gap-1">
                {[
                  { phase: 1, label: 'ثبت' },
                  { phase: 2, label: 'تایید' },
                  { phase: 3, label: 'سفیر' },
                  { phase: 4, label: 'خروج' },
                  { phase: 5, label: 'مسیر' },
                  { phase: 6, label: 'تحویل' }
                ].map((item) => (
                  <button
                    key={item.phase}
                    type="button"
                    onClick={() => {
                      onSwitchPortal && onSwitchPortal('patient');
                      onNavigate('order-tracking');
                      showToast(`رهگیری زنده به گام ${item.phase} (${item.label}) تنظیم شد`);
                    }}
                    className="py-1 px-0.5 bg-slate-800 hover:bg-teal-800 text-slate-300 hover:text-white rounded text-[10px] font-bold text-center border border-slate-700 cursor-pointer"
                  >
                    گام {item.phase}
                  </button>
                ))}
              </div>
            </div>

            {/* Group 5: Active Portal Step/Tab Navigation */}
            <div className="pt-1 border-t border-slate-800/80">
              <p className="text-[10px] font-bold text-slate-400 mb-1">
                صفحات {getPortalName()}:
              </p>

              {activePortal === 'patient' && (
                <div className="grid grid-cols-3 gap-1">
                  {steps.map((step) => (
                    <button
                      key={step.key}
                      type="button"
                      onClick={() => onNavigate(step.key)}
                      className={`px-1 py-0.5 rounded text-[10px] truncate cursor-pointer ${
                        currentStep === step.key
                          ? 'bg-[#0F766E] text-white font-bold'
                          : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                      }`}
                    >
                      {step.label}
                    </button>
                  ))}
                </div>
              )}

              {activePortal === 'pharmacy' && (
                <div className="grid grid-cols-2 gap-1">
                  {pharmacyTabs.map((tab) => (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => onNavigatePharmacyTab && onNavigatePharmacyTab(tab.key)}
                      className={`px-1.5 py-1 rounded text-[10px] font-medium truncate cursor-pointer ${
                        pharmacyActiveTab === tab.key
                          ? 'bg-emerald-700 text-white font-bold'
                          : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              )}

              {activePortal === 'insurance' && (
                <div className="grid grid-cols-2 gap-1">
                  {insuranceTabs.map((tab) => (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => onNavigateInsuranceTab && onNavigateInsuranceTab(tab.key)}
                      className={`px-1.5 py-1 rounded text-[10px] font-medium truncate cursor-pointer ${
                        insuranceActiveTab === tab.key
                          ? 'bg-amber-700 text-white font-bold'
                          : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              )}

              {activePortal === 'admin' && (
                <div className="grid grid-cols-2 gap-1">
                  {adminCurrentUser?.role === 'SUPER_ADMIN' ? (
                    superAdminTabs.map((tab) => (
                      <button
                        key={tab.key}
                        type="button"
                        onClick={() => onNavigateAdminTab && onNavigateAdminTab(tab.key)}
                        className={`px-1.5 py-1 rounded text-[10px] font-medium truncate cursor-pointer ${
                          adminActiveAdminTab === tab.key
                            ? 'bg-indigo-700 text-white font-bold'
                            : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))
                  ) : (
                    supportTabs.map((tab) => (
                      <button
                        key={tab.key}
                        type="button"
                        onClick={() => onNavigateAdminSupportTab && onNavigateAdminSupportTab(tab.key)}
                        className={`px-1.5 py-1 rounded text-[10px] font-medium truncate cursor-pointer ${
                          adminActiveSupportTab === tab.key
                            ? 'bg-indigo-700 text-white font-bold'
                            : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))
                  )}
                </div>
              )}
            </div>

          </div>
        )}
      </div>

      {/* Audit Trail Modal */}
      {showAuditModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-4 dir-rtl font-['Vazirmatn']">
          <div className="bg-slate-900 text-slate-100 border border-slate-700 rounded-2xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
            <div className="p-4 bg-slate-800 border-b border-slate-700 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <History className="w-5 h-5 text-teal-400" />
                <h3 className="font-bold text-sm text-white">دفتر کل و لاگ جامع رویدادهای اکوسیستم ({auditEvents.length})</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAuditModal(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 overflow-y-auto flex-1 space-y-3 font-mono text-xs custom-scrollbar">
              {auditEvents.map((evt) => (
                <div key={evt.id} className="p-3 bg-slate-800/80 rounded-xl border border-slate-700/60 space-y-1.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        evt.category === 'PHARMACY' 
                          ? 'bg-emerald-950 text-emerald-300 border border-emerald-700' 
                          : evt.category === 'INSURANCE'
                          ? 'bg-amber-950 text-amber-300 border border-amber-700'
                          : evt.category === 'PATIENT'
                          ? 'bg-teal-950 text-teal-300 border border-teal-700'
                          : evt.category === 'ADMIN' || evt.category === 'SUPPORT'
                          ? 'bg-indigo-950 text-indigo-300 border border-indigo-700'
                          : evt.category === 'COURIER'
                          ? 'bg-sky-950 text-sky-300 border border-sky-700'
                          : evt.category === 'FINANCE'
                          ? 'bg-yellow-950 text-yellow-300 border border-yellow-700'
                          : 'bg-slate-700 text-slate-200'
                      }`}>
                        {evt.category}
                      </span>
                      <span className="text-teal-300 font-bold">{evt.eventType}</span>
                    </div>
                    <span className="text-slate-400 font-sans">{evt.timestamp}</span>
                  </div>

                  <p className="text-slate-200 font-sans text-xs">{evt.summary}</p>
                  
                  <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1 border-t border-slate-700/40">
                    <span>کنشگر: <strong className="text-slate-300">{evt.actor}</strong></span>
                    {evt.orderId && <span>شناسه سفارش: <strong className="text-teal-400 font-mono">{evt.orderId}</strong></span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
