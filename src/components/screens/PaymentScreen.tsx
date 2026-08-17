import React, { useState, useEffect, useRef } from 'react';
import { 
  CreditCard, Wallet, Clock, Lock, ShieldCheck, ArrowLeft, 
  CheckCircle2, AlertCircle, RotateCcw, AlertTriangle, ArrowRight,
  Sparkles, Store, Building2, Check, RefreshCw, XCircle, ArrowUpRight, CheckCheck
} from 'lucide-react';
import { UserProfileData, PharmacyPackage, MainTab, OrderLifecycleState, LegState } from '../../types';

interface PaymentScreenProps {
  userProfile: UserProfileData;
  selectedPackage: PharmacyPackage;
  payableAmount: number;
  onPaymentSuccess: (paymentMethod: 'wallet' | 'gateway') => void;
  onNavigateTab: (tab: MainTab) => void;
}

export const PaymentScreen: React.FC<PaymentScreenProps> = ({
  userProfile,
  selectedPackage,
  payableAmount,
  onPaymentSuccess,
  onNavigateTab,
}) => {
  const [paymentMethod, setPaymentMethod] = useState<'wallet' | 'gateway'>('gateway');
  
  // Payment Flow Step: 'review' (قبل از پرداخت) | 'gateway_session' (در حال پرداخت و رزرو فعال)
  const [paymentStage, setPaymentStage] = useState<'review' | 'gateway_session'>('review');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccessAnim, setPaymentSuccessAnim] = useState(false);

  // FSD v1.1 State Machine: Soft-Hold deferred reservation states
  const [orderLifecycleState, setOrderLifecycleState] = useState<OrderLifecycleState>('PRICED');
  const [legState, setLegState] = useState<LegState>('PENDING_HOLD');

  // 15:00 Soft-Hold TTL Countdown (900 seconds) - Only runs in 'gateway_session'
  const INITIAL_TTL_SECONDS = 900;
  const [timeLeft, setTimeLeft] = useState<number>(INITIAL_TTL_SECONDS);
  const [isExpired, setIsExpired] = useState<boolean>(false);
  const timerRef = useRef<any>(null);

  // Soft-Hold Countdown starts ONLY when user enters 'gateway_session' (clicks Pay)
  useEffect(() => {
    if (paymentStage === 'gateway_session' && !isExpired) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            handleTimeoutExpiry();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [paymentStage, isExpired]);

  // Trigger Soft-Hold when clicking Pay button
  const handleInitiatePayment = () => {
    if (paymentMethod === 'wallet' && userProfile.walletBalance < payableAmount) {
      alert('موجودی کیف پول شما کافی نیست. لطفاً درگاه پرداخت شتابی را انتخاب کرده یا کیف پول خود را شارژ فرمایید.');
      return;
    }

    // Emit softHold() action: PRICED -> PAYMENT_PENDING, PENDING_HOLD -> HELD
    setOrderLifecycleState('PAYMENT_PENDING');
    setLegState('HELD');
    setTimeLeft(INITIAL_TTL_SECONDS);
    setIsExpired(false);
    setPaymentStage('gateway_session');
  };

  // Handler for 15-Minute Expiration (release action)
  const handleTimeoutExpiry = () => {
    setIsExpired(true);
    setOrderLifecycleState('EXPIRED');
    setLegState('RELEASED');
    if (timerRef.current) clearInterval(timerRef.current);
  };

  // Immediate Timeout Simulation for testing
  const handleSimulateExpiry = () => {
    setTimeLeft(0);
    handleTimeoutExpiry();
  };

  const handleResetTimer = () => {
    setIsExpired(false);
    setTimeLeft(INITIAL_TTL_SECONDS);
    setOrderLifecycleState('PAYMENT_PENDING');
    setLegState('HELD');
  };

  const handleCancelGateway = () => {
    // Cancel Soft-Hold and return to review
    if (timerRef.current) clearInterval(timerRef.current);
    setOrderLifecycleState('PRICED');
    setLegState('PENDING_HOLD');
    setPaymentStage('review');
  };

  const formatTimer = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const progressPercent = Math.max(0, Math.min(100, (timeLeft / INITIAL_TTL_SECONDS) * 100));

  // Final Payment Confirmation Execution
  const handleConfirmFinalPayment = () => {
    if (isExpired) return;

    setIsProcessing(true);

    if (timerRef.current) clearInterval(timerRef.current);

    setTimeout(() => {
      setIsProcessing(false);
      setPaymentSuccessAnim(true);
      setOrderLifecycleState('PAID');
      setLegState('CONFIRMED');

      setTimeout(() => {
        onPaymentSuccess(paymentMethod);
        onNavigateTab('order-tracking');
      }, 1000);
    }, 1200);
  };

  return (
    <div id="payment-screen" className="space-y-4 text-right">
      
      {/* EXPIRED MODAL / BANNER (When payment timer expires) */}
      {isExpired && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full border border-slate-200 shadow-2xl space-y-4 text-right animate-in fade-in zoom-in-95 duration-200">
            <div className="w-14 h-14 bg-rose-100 text-rose-600 rounded-2xl flex items-center justify-center mx-auto shadow-inner">
              <AlertTriangle className="w-7 h-7 text-rose-600" />
            </div>

            <div className="text-center space-y-1">
              <h3 className="text-base font-black text-slate-900">
                مهلت پرداخت به پایان رسید
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed pt-1">
                به منظور حفظ گردش موجودی داروها، رزرو اقلام نسخه منقضی گردید. لطفاً برای ثبت مجدد سفارش روی دکمه زیر کلیک فرمایید.
              </p>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigateTab('fulfillment')}
                className="w-full py-3.5 px-4 bg-[#0F766E] hover:bg-[#115E59] text-white font-bold rounded-xl shadow-md transition-all cursor-pointer text-xs flex items-center justify-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                <span>استعلام مجدد و انتخاب بسته تأمین</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Screen Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-1.5">
            <CreditCard className="w-5 h-5 text-[#0F766E]" />
            {paymentStage === 'gateway_session' ? 'درگاه امن پرداخت و رزرو فعال دارو' : 'تسویه حساب و پرداخت نهایی نسخه'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {paymentStage === 'gateway_session' 
              ? 'رزرو موقت نسخه در داروخانه فعال گردید • تکمیل تراکنش بانکی'
              : 'انتخاب درگاه بانکی شتابی یا کیف پول جهت پرداخت'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            if (paymentStage === 'gateway_session') {
              handleCancelGateway();
            } else {
              onNavigateTab('fulfillment');
            }
          }}
          className="text-xs font-bold text-slate-600 hover:text-slate-900 flex items-center gap-1 cursor-pointer bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-xl transition-colors"
        >
          <span>{paymentStage === 'gateway_session' ? 'انصراف' : 'تغییر بسته'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* ========================================================================= */}
      {/* STAGE 1: PRE-PAYMENT REVIEW                                               */}
      {/* ========================================================================= */}
      {paymentStage === 'review' && (
        <div className="space-y-4">
          {/* ORDER SUMMARY & PROVIDER BOX */}
          <div className="bg-white border border-slate-200 rounded-3xl p-4 space-y-3 shadow-2xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <div className="flex items-center gap-1.5">
                <Store className="w-4 h-4 text-[#0F766E]" />
                <span className="text-xs font-bold text-slate-700">بسته و مرکز تخصیص‌یافته:</span>
              </div>
            </div>

            <div className="space-y-1">
              <h4 className="text-sm font-black text-slate-900">
                {selectedPackage.title || selectedPackage.maskedName || selectedPackage.pharmacyName}
              </h4>
            </div>

            <div className="border-t border-slate-100 pt-3 flex justify-between items-center text-xs">
              <span className="text-slate-600 font-bold">مبلغ نهایی قابل پرداخت سهم بیمار:</span>
              <div className="text-left font-mono">
                <span className="text-lg font-black text-[#0F766E]">
                  {payableAmount.toLocaleString('fa-IR')}
                </span>
                <span className="text-[11px] text-slate-500 font-sans mr-1">تومان</span>
              </div>
            </div>
          </div>

          {/* PAYMENT METHOD SELECTOR */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-black text-slate-800">
              روش پرداخت را انتخاب فرمایید:
            </h3>

            {/* Option 1: Direct Bank Gateway (Shaparak / Shetab) */}
            <div
              onClick={() => setPaymentMethod('gateway')}
              className={`p-3.5 rounded-2xl border-2 flex items-center justify-between cursor-pointer transition-all ${
                paymentMethod === 'gateway'
                  ? 'bg-teal-50/70 border-[#0F766E] shadow-sm ring-2 ring-[#0F766E]/15'
                  : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/50'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-teal-100 text-[#0F766E] flex items-center justify-center shrink-0 shadow-2xs">
                  <CreditCard className="w-5 h-5 text-[#0F766E]" />
                </div>
                <div className="space-y-0.5">
                  <p className="text-xs font-black text-slate-900">درگاه پرداخت اینترنتی شتابی (شاپرک)</p>
                  <p className="text-[10px] text-slate-500">پرداخت امن با تمامی کارت‌های بانکی عضو شتاب</p>
                </div>
              </div>
              
              <div
                className={`w-5 h-5 rounded-full flex items-center justify-center transition-all ${
                  paymentMethod === 'gateway'
                    ? 'bg-[#0F766E] text-white shadow-sm ring-2 ring-teal-600/30'
                    : 'border-2 border-slate-300 bg-white'
                }`}
              >
                {paymentMethod === 'gateway' && <Check className="w-3 h-3 stroke-[3]" />}
              </div>
            </div>

            {/* Option 2: Internal Mediyar Wallet */}
            <div
              onClick={() => setPaymentMethod('wallet')}
              className={`p-3.5 rounded-2xl border-2 flex items-center justify-between cursor-pointer transition-all ${
                paymentMethod === 'wallet'
                  ? 'bg-teal-50/70 border-[#0F766E] shadow-sm ring-2 ring-[#0F766E]/15'
                  : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/50'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-teal-100 text-[#0F766E] flex items-center justify-center shrink-0 shadow-2xs">
                  <Wallet className="w-5 h-5 text-[#0F766E]" />
                </div>
                <div className="space-y-0.5">
                  <p className="text-xs font-black text-slate-900">اعتبار کیف پول سلامت مدیار</p>
                  <p className="text-[10px] text-slate-500 font-mono">
                    موجودی فعلی حساب: <strong className="text-slate-800">{userProfile.walletBalance.toLocaleString('fa-IR')} تومان</strong>
                  </p>
                </div>
              </div>

              <div
                className={`w-5 h-5 rounded-full flex items-center justify-center transition-all ${
                  paymentMethod === 'wallet'
                    ? 'bg-[#0F766E] text-white shadow-sm ring-2 ring-teal-600/30'
                    : 'border-2 border-slate-300 bg-white'
                }`}
              >
                {paymentMethod === 'wallet' && <Check className="w-3 h-3 stroke-[3]" />}
              </div>
            </div>
          </div>

          {/* SECURITY NOTICE */}
          <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500 pt-1">
            <ShieldCheck className="w-4 h-4 text-[#0F766E]" />
            <span>تراکنش امن تحت پروتکل شاپرک بانک مرکزی جمهوری اسلامی ایران</span>
          </div>

          {/* INITIAL TRIGGER BUTTON (Starts Soft-Hold) */}
          <div className="pt-2">
            <button
              type="button"
              onClick={handleInitiatePayment}
              className="w-full py-4 px-4 bg-[#0F766E] hover:bg-[#115E59] text-white font-bold rounded-2xl shadow-lg shadow-teal-700/20 flex items-center justify-center gap-2 transition-all cursor-pointer text-sm"
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>
                تأیید و پرداخت {payableAmount.toLocaleString('fa-IR')} تومان
              </span>
            </button>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* STAGE 2: ACTIVE PAYMENT & LIVE SOFT-HOLD (فقط بعد از زدن دکمه پرداخت)        */}
      {/* ========================================================================= */}
      {paymentStage === 'gateway_session' && (
        <div className="space-y-4 animate-in fade-in zoom-in-95 duration-200">
          
          {/* 15-MINUTE PAYMENT COUNTDOWN BANNER */}
          <div className={`p-3.5 rounded-2xl border transition-all shadow-xs ${
            timeLeft < 180 
              ? 'bg-rose-50/90 border-rose-300 text-rose-950 ring-2 ring-rose-500/20' 
              : 'bg-teal-50/80 border-teal-200 text-teal-950'
          }`}>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center shadow-2xs ${
                  timeLeft < 180 ? 'bg-rose-200 text-rose-800' : 'bg-teal-100 text-teal-800'
                }`}>
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-bold block">
                    مهلت پرداخت و ثبت قطعی سفارش
                  </span>
                  <span className="text-[10px] text-slate-500 font-medium">
                    اقلام نسخه برای شما نگهداری شده است.
                  </span>
                </div>
              </div>

              {/* Countdown Clock Display */}
              <div className="text-left shrink-0">
                <div className={`px-2.5 py-1 rounded-lg font-mono font-bold text-sm shadow-2xs border ${
                  timeLeft < 180 
                    ? 'bg-rose-100 text-rose-800 border-rose-300' 
                    : 'bg-white text-teal-900 border-teal-200'
                }`}>
                  {formatTimer(timeLeft)}
                </div>
              </div>
            </div>

            {/* Dynamic Progress Bar */}
            <div className="w-full bg-slate-200/80 h-1.5 rounded-full overflow-hidden mt-2.5 shadow-inner">
              <div 
                className={`h-full transition-all duration-1000 ${
                  timeLeft < 180 ? 'bg-rose-500' : 'bg-[#0F766E]'
                }`}
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* SIMULATED GATEWAY / WALLET CONFIRMATION CARD */}
          <div className="bg-white border-2 border-slate-200 rounded-3xl p-5 space-y-4 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-teal-100 text-[#0F766E] flex items-center justify-center">
                  {paymentMethod === 'gateway' ? <CreditCard className="w-4 h-4" /> : <Wallet className="w-4 h-4" />}
                </div>
                <div>
                  <h4 className="text-xs font-black text-slate-900">
                    {paymentMethod === 'gateway' ? 'درگاه امن پرداخت اینترنتی شاپرک' : 'تأیید پرداخت از موجودی کیف پول'}
                  </h4>
                  <span className="text-[10px] text-slate-400 font-mono">شناسه پرداخت: TRX-{Math.floor(100000 + Math.random() * 900000)}</span>
                </div>
              </div>

              <div className="text-left font-mono">
                <span className="text-base font-black text-[#0F766E]">
                  {payableAmount.toLocaleString('fa-IR')}
                </span>
                <span className="text-[10px] text-slate-500 font-sans mr-1">تومان</span>
              </div>
            </div>

            {paymentMethod === 'gateway' ? (
              <div className="space-y-3 text-xs">
                <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between text-slate-700">
                    <span>پذیرنده:</span>
                    <strong className="text-slate-900">سامانه هوشمند سلامت مدیار</strong>
                  </div>
                  <div className="flex items-center justify-between text-slate-700">
                    <span>شماره ترمینال شاپرک:</span>
                    <span className="font-mono font-bold text-slate-800">۹۸۲۱۴۷۶۳</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-700">
                    <span>کارت مبدا:</span>
                    <span className="font-mono text-slate-600">۶۰۳۷-۹۹**-****-۴۸۲۱</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 space-y-2 text-xs">
                <div className="flex items-center justify-between text-slate-700">
                  <span>موجودی فعلی کیف پول:</span>
                  <span className="font-mono font-bold text-slate-900">{userProfile.walletBalance.toLocaleString('fa-IR')} تومان</span>
                </div>
                <div className="flex items-center justify-between text-slate-700">
                  <span>موجودی پس از پرداخت:</span>
                  <span className="font-mono font-bold text-[#0F766E]">{(userProfile.walletBalance - payableAmount).toLocaleString('fa-IR')} تومان</span>
                </div>
              </div>
            )}

            {/* ACTION BUTTONS (Confirm or Cancel) */}
            <div className="pt-2 space-y-2">
              <button
                type="button"
                disabled={isProcessing || isExpired}
                onClick={handleConfirmFinalPayment}
                className="w-full py-4 px-4 bg-[#0F766E] hover:bg-[#115E59] text-white font-bold rounded-2xl shadow-lg shadow-teal-700/20 flex items-center justify-center gap-2 transition-all cursor-pointer text-sm disabled:opacity-50"
              >
                {isProcessing ? (
                  <span className="flex items-center gap-2">
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>در حال ثبت قطعی در سامانه داروخانه...</span>
                  </span>
                ) : paymentSuccessAnim ? (
                  <span className="flex items-center gap-2 text-emerald-200">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>تراکنش موفق • در حال انتقال به رهگیری</span>
                  </span>
                ) : (
                  <>
                    <CheckCheck className="w-5 h-5" />
                    <span>
                      {paymentMethod === 'gateway' ? 'پرداخت نهایی در درگاه بانکی' : 'تأیید کسر از موجودی کیف پول'}
                    </span>
                  </>
                )}
              </button>

              <button
                type="button"
                disabled={isProcessing}
                onClick={handleCancelGateway}
                className="w-full py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 font-bold rounded-xl transition-all cursor-pointer text-xs flex items-center justify-center gap-1.5"
              >
                <XCircle className="w-4 h-4" />
                <span>انصراف و بازگشت</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
