import React, { useState, useEffect } from 'react';
import { 
  Building2, Clock, MapPin, Phone, ShieldCheck, CheckCircle2, 
  Truck, Lock, ChevronRight, Store, QrCode, Copy, Check, Navigation, 
  ExternalLink, Info, Play, Pause, RotateCcw, AlertCircle, 
  Thermometer, User, Package, MessageSquare, ArrowRight, Sparkles, CheckCheck, Star
} from 'lucide-react';
import { OrderRecord, MainTab } from '../../types';

interface OrderTrackingScreenProps {
  order: OrderRecord;
  onNavigateTab: (tab: MainTab) => void;
}

// 6 Sequential Operational Phases based on FSD v1.1 State Machine
export type TrackingPhaseId = 1 | 2 | 3 | 4 | 5 | 6;

interface TrackingPhaseConfig {
  id: TrackingPhaseId;
  title: string;
  shortLabel: string;
  badgeLabel: string;
  simulatedTime: string;
  description: string;
  courierPositionPercent: number; // 0 to 100 on the route
  etaMinutes: number;
}

const TRACKING_PHASES: TrackingPhaseConfig[] = [
  {
    id: 1,
    title: 'تأیید نسخه در داروخانه',
    shortLabel: 'تأیید نسخه',
    badgeLabel: 'تأیید مسئول فنی',
    simulatedTime: '۱۰:۴۲',
    description: 'نسخه بررسی و آماده‌سازی اقلام آغاز شد.',
    courierPositionPercent: 0,
    etaMinutes: 35,
  },
  {
    id: 2,
    title: 'بسته‌بندی و کنترل کیفیت',
    shortLabel: 'بسته‌بندی',
    badgeLabel: 'کنترل کیفیت و زنجیره سرد',
    simulatedTime: '۱۰:۴۶',
    description: 'اقلام پلمپ و برچسب اصالت الصاق گردید.',
    courierPositionPercent: 0,
    etaMinutes: 28,
  },
  {
    id: 3,
    title: 'تخصیص سفیر سلامت',
    shortLabel: 'تخصیص سفیر',
    badgeLabel: 'سفیر در داروخانه',
    simulatedTime: '۱۰:۵۰',
    description: 'سفیر در داروخانه حاضر و بسته را تحویل گرفت.',
    courierPositionPercent: 8,
    etaMinutes: 22,
  },
  {
    id: 4,
    title: 'خروج از داروخانه',
    shortLabel: 'خروج مرسوله',
    badgeLabel: 'بارگیری شد',
    simulatedTime: '۱۰:۵۴',
    description: 'مرسوله جهت ارسال به نشانی شما بارگیری شد.',
    courierPositionPercent: 20,
    etaMinutes: 18,
  },
  {
    id: 5,
    title: 'در مسیر تحویل به شما',
    shortLabel: 'در مسیر',
    badgeLabel: 'پیک در مسیر',
    simulatedTime: '۱۰:۵۸',
    description: 'سفیر در حال حرکت به سمت آدرس شماست.',
    courierPositionPercent: 65,
    etaMinutes: 9,
  },
  {
    id: 6,
    title: 'رسیدن سفیر و تحویل نهایی',
    shortLabel: 'تحویل نهایی',
    badgeLabel: 'مقصد',
    simulatedTime: '۱۱:۰۸',
    description: 'سفیر در محل حاضر است؛ کد تحویل را ارائه فرمایید.',
    courierPositionPercent: 100,
    etaMinutes: 0,
  },
];

export const OrderTrackingScreen: React.FC<OrderTrackingScreenProps> = ({
  order,
  onNavigateTab,
}) => {
  const isPickup = order.deliveryMode === 'pickup' || (order.deliveryFee ?? 0) === 0;
  const [currentPhaseId, setCurrentPhaseId] = useState<TrackingPhaseId>(5); // Default to live in-transit
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [copiedCode, setCopiedCode] = useState<boolean>(false);
  const [activeViewMode, setActiveViewMode] = useState<'courier' | 'pickup'>(
    isPickup ? 'pickup' : 'courier'
  );

  useEffect(() => {
    setActiveViewMode(isPickup ? 'pickup' : 'courier');
  }, [order.deliveryMode, order.deliveryFee, isPickup]);

  // Auto simulation timer
  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentPhaseId((prev) => {
          if (prev >= 6) {
            setIsPlaying(false);
            return 6;
          }
          return (prev + 1) as TrackingPhaseId;
        });
      }, 3500);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const currentPhase = TRACKING_PHASES.find((p) => p.id === currentPhaseId) || TRACKING_PHASES[4];

  // Resolved Pharmacy Details (Unmasked post-payment)
  const pharmacyRealName = order.pharmacyDetails?.realName || order.pharmacyName || 'داروخانه شبانه‌روزی دکتر صادقی';
  const pharmacyFullAddress = order.pharmacyDetails?.fullAddress || 'تهران، میدان ونک، ابتدای خیابان ملاصدرا، پلاک ۲۴، واحد ۱';
  const pharmacyPhone = order.pharmacyDetails?.phone || '۰۲۱-۸۸۷۶۵۴۳۲';
  const pharmacyHours = order.pharmacyDetails?.operatingHours || 'ساعات کاری: شبانه‌روزی (۲۴ ساعته)';

  const courierInfo = order.courier || {
    name: 'رضا مرادی',
    phone: '۰۹۱۲۳۴۵۶۷۸۹',
    vehicle: 'موتورسیکلت هوندا ۱۲۵ (سفیر سلامت)',
    plate: '۵۲۸ / ۷۴۹۱۵',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    rating: 4.9,
  };

  const handleCopyCode = () => {
    navigator.clipboard?.writeText(order.deliveryCode || '۷۴۸۲');
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const openNavigationApp = (app: 'neshan' | 'google' | 'waze') => {
    const lat = order.pharmacyDetails?.lat || 35.7592;
    const lng = order.pharmacyDetails?.lng || 51.4083;
    
    let url = '';
    if (app === 'neshan') {
      url = `https://nishan.ir?lat=${lat}&lng=${lng}`;
    } else if (app === 'waze') {
      url = `https://waze.com/ul?ll=${lat},${lng}&navigate=yes`;
    } else {
      url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
    }
    window.open(url, '_blank');
  };

  // Interpolated position for map simulation
  const progressPercent = currentPhase.courierPositionPercent;
  // Calculate SVG curve coordinates (Origin: 40, 140 -> Mid: 170, 45 -> Dest: 300, 110)
  const courierX = 40 + (progressPercent / 100) * (300 - 40);
  const courierY = 140 - Math.sin((progressPercent / 100) * Math.PI) * 85;

  return (
    <div id="order-tracking-screen" className="space-y-4 text-right">
      
      {/* SCREEN HEADER */}
      <div className="flex items-center justify-between">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-600"></span>
            </span>
            <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-1.5">
              {activeViewMode === 'pickup' ? (
                <Store className="w-5 h-5 text-[#0F766E]" />
              ) : (
                <Truck className="w-5 h-5 text-[#0F766E]" />
              )}
              <span>{activeViewMode === 'pickup' ? 'کارت تحویل حضوری نسخه' : 'پیگیری زنده و ارسال نسخه'}</span>
            </h2>
          </div>
          <p className="text-xs text-slate-500">
            شناسه پیگیری سفارش: <span className="font-mono font-bold text-slate-800">{order.id || '#MED-98214'}</span>
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigateTab('dashboard')}
          className="text-xs font-bold text-slate-600 hover:text-slate-900 flex items-center gap-1 cursor-pointer bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-xl transition-colors"
        >
          <span>داشبورد</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* ========================================================================= */}
      {/* COURIER DELIVERY REAL-TIME INTERACTIVE VIEW                                */}
      {/* ========================================================================= */}
      {activeViewMode === 'courier' && (
        <div className="space-y-4">
          
          {/* INTERACTIVE LIVE VECTOR MAP (TOP HALF) */}
          <div className="relative bg-slate-900 rounded-3xl border border-slate-700/60 overflow-hidden shadow-lg h-64 text-white">
            
            {/* Vector Map Grid & Roads Background */}
            <svg className="absolute inset-0 w-full h-full opacity-35" width="100%" height="100%">
              <defs>
                <pattern id="city-grid" width="30" height="30" patternUnits="userSpaceOnUse">
                  <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#64748B" strokeWidth="0.5" />
                </pattern>
                <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#10B981" />
                  <stop offset="50%" stopColor="#14B8A6" />
                  <stop offset="100%" stopColor="#0F766E" />
                </linearGradient>
              </defs>
              <rect width="100%" height="100%" fill="url(#city-grid)" />
              {/* Secondary city streets */}
              <path d="M 0 60 L 380 60" stroke="#475569" strokeWidth="1.5" />
              <path d="M 0 170 L 380 170" stroke="#475569" strokeWidth="1.5" />
              <path d="M 110 0 L 110 250" stroke="#475569" strokeWidth="1.5" />
              <path d="M 240 0 L 240 250" stroke="#475569" strokeWidth="1.5" />
              <path d="M 0 210 Q 180 160 380 220" stroke="#334155" strokeWidth="2" fill="none" />
            </svg>

            {/* Simulated Live Route Path */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 340 200" preserveAspectRatio="none">
              {/* Background Route Line */}
              <path 
                d="M 40 140 Q 170 45 300 110" 
                stroke="#334155" 
                strokeWidth="6" 
                strokeLinecap="round" 
                fill="none" 
              />
              {/* Active Completed Polyline */}
              <path 
                d="M 40 140 Q 170 45 300 110" 
                stroke="url(#routeGradient)" 
                strokeWidth="5" 
                strokeDasharray="6,4"
                strokeLinecap="round" 
                fill="none" 
                className="animate-pulse"
              />
            </svg>

            {/* 1. ORIGIN PIN: Pharmacy (Left side in SVG coords) */}
            <div className="absolute left-[12%] bottom-[20%] -translate-x-1/2 flex flex-col items-center z-10">
              <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-lg border-2 border-slate-900 ring-2 ring-emerald-400/40">
                <Store className="w-4 h-4" />
              </div>
              <div className="bg-slate-900/90 backdrop-blur-xs border border-slate-700 px-2 py-0.5 rounded-md mt-1 text-[9px] font-bold text-emerald-300 shadow">
                مبدا: داروخانه
              </div>
            </div>

            {/* 2. DESTINATION PIN: Patient Home (Right side in SVG coords) */}
            <div className="absolute right-[12%] top-[45%] -translate-y-1/2 flex flex-col items-center z-10">
              <div className="w-8 h-8 rounded-full bg-[#0F766E] text-white flex items-center justify-center shadow-lg border-2 border-slate-900 ring-2 ring-teal-400/40 animate-pulse">
                <MapPin className="w-4 h-4" />
              </div>
              <div className="bg-slate-900/90 backdrop-blur-xs border border-slate-700 px-2 py-0.5 rounded-md mt-1 text-[9px] font-bold text-teal-300 shadow">
                مقصد: منزل شما
              </div>
            </div>

            {/* 3. DYNAMIC MOVING COURIER MARKER */}
            <div 
              className="absolute z-20 transition-all duration-700 ease-out flex flex-col items-center pointer-events-none"
              style={{
                left: `${courierX}px`,
                top: `${courierY}px`,
                transform: 'translate(-50%, -50%)',
              }}
            >
              {/* Radar pulse wave */}
              <div className="absolute w-12 h-12 bg-teal-400/20 rounded-full animate-ping pointer-events-none" />
              
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#0F766E] to-teal-400 text-white flex items-center justify-center shadow-2xl border-2 border-white ring-4 ring-teal-500/30">
                <Truck className="w-5 h-5 drop-shadow" />
              </div>

              <div className="bg-white text-slate-900 font-extrabold text-[10px] px-2 py-0.5 rounded-full shadow-lg border border-slate-200 mt-1 whitespace-nowrap flex items-center gap-1 font-mono">
                <span>سفیر در موقعیت</span>
                <span className="text-[#0F766E]">({progressPercent}%)</span>
              </div>
            </div>

            {/* FLOATING TOP ETA BADGE */}
            <div className="absolute top-3 right-3 z-10 bg-slate-900/90 backdrop-blur-md border border-slate-700 px-3 py-1.5 rounded-2xl shadow-lg flex items-center gap-2">
              <div className="w-7 h-7 rounded-xl bg-teal-500/20 flex items-center justify-center text-teal-300">
                <Clock className="w-4 h-4 animate-spin duration-3000" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block font-medium">زمان تخمینی تحویل:</span>
                <span className="text-xs font-black text-teal-300 font-mono">
                  {currentPhase.etaMinutes === 0 ? 'هم‌اکنون در محل شما' : `${currentPhase.etaMinutes.toLocaleString('fa-IR')} دقیقه`}
                </span>
              </div>
            </div>

            {/* FLOATING BOTTOM STATUS CHIP */}
            <div className="absolute bottom-3 left-3 z-10 bg-slate-900/90 backdrop-blur-md border border-slate-700 px-2.5 py-1 rounded-xl text-[11px] font-bold text-slate-200 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>مرحله فعلی: {currentPhase.title}</span>
            </div>
          </div>

          {/* DYNAMIC VERTICAL TIMELINE STEPPER (6 PHASES) */}
          <div className="bg-white border border-slate-200 rounded-3xl p-4 space-y-3.5 shadow-2xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <h3 className="text-xs font-black text-slate-900 flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#0F766E]" />
                <span>مراحل عملیاتی پردازش و تحویل نسخه:</span>
              </h3>
              <span className="text-[10px] font-bold text-[#0F766E] bg-teal-50 border border-teal-200 px-2 py-0.5 rounded-lg">
                گام {currentPhaseId} از ۶
              </span>
            </div>

            <div className="space-y-3 relative pr-2">
              {/* Stepper Vertical Connecting Line */}
              <div className="absolute top-3 bottom-3 right-4.5 w-0.5 bg-slate-200 -z-0" />
              <div 
                className="absolute top-3 right-4.5 w-0.5 bg-[#0F766E] transition-all duration-500 -z-0"
                style={{ height: `${((currentPhaseId - 1) / (TRACKING_PHASES.length - 1)) * 92}%` }}
              />

              {TRACKING_PHASES.map((phase) => {
                const isCompleted = phase.id < currentPhaseId;
                const isCurrent = phase.id === currentPhaseId;
                const isUpcoming = phase.id > currentPhaseId;

                return (
                  <div 
                    key={phase.id} 
                    onClick={() => setCurrentPhaseId(phase.id)}
                    className={`flex items-start gap-3 relative z-10 transition-all cursor-pointer p-2 rounded-2xl ${
                      isCurrent 
                        ? 'bg-teal-50/80 border border-teal-200/80 shadow-2xs' 
                        : 'hover:bg-slate-50'
                    }`}
                  >
                    {/* Stepper Dot */}
                    <div 
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 transition-all ${
                        isCompleted 
                          ? 'bg-[#0F766E] text-white shadow-sm' 
                          : isCurrent 
                            ? 'bg-[#0F766E] text-white ring-4 ring-teal-500/20 shadow' 
                            : 'bg-white border-2 border-slate-300 text-slate-400'
                      }`}
                    >
                      {isCompleted ? (
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      ) : (
                        <span className="text-[10px] font-mono">{phase.id}</span>
                      )}
                    </div>

                    {/* Step Content */}
                    <div className="flex-1 space-y-0.5">
                      <div className="flex items-center justify-between">
                        <span className={`text-xs font-extrabold ${isCurrent ? 'text-[#0F766E]' : isCompleted ? 'text-slate-800' : 'text-slate-400'}`}>
                          {phase.title}
                        </span>
                        <span className="text-[10px] font-mono font-bold text-slate-400">
                          {phase.simulatedTime}
                        </span>
                      </div>

                      <p className={`text-[11px] leading-relaxed ${isCurrent ? 'text-slate-700 font-medium' : isUpcoming ? 'text-slate-400' : 'text-slate-500'}`}>
                        {phase.description}
                      </p>

                      {/* Special Phase Details */}
                      {isCurrent && phase.id === 2 && (
                        <div className="mt-2 bg-white p-2 rounded-xl border border-teal-100 flex items-center justify-between text-[10px] text-teal-900 font-bold">
                          <span className="flex items-center gap-1">
                            <Thermometer className="w-3.5 h-3.5 text-teal-600" />
                            <span>کنترل زنجیره سرد (۲ الی ۸ درجه سانتی‌گراد):</span>
                          </span>
                          <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded">
                            تأیید شد
                          </span>
                        </div>
                      )}

                      {isCurrent && phase.id === 4 && (
                        <div className="mt-2 bg-white p-2 rounded-xl border border-teal-100 flex items-center justify-between text-[10px] text-teal-900 font-bold">
                          <span className="flex items-center gap-1">
                            <ShieldCheck className="w-3.5 h-3.5 text-[#0F766E]" />
                            <span>پلمپ امنیتی و بارکد رهگیری بسته:</span>
                          </span>
                          <span className="bg-teal-100 text-teal-800 px-2 py-0.5 rounded font-mono">
                            #SEC-8491
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* HIGH-VISIBILITY 4-DIGIT SECURITY DELIVERY CODE BOX */}
          <div className="bg-gradient-to-br from-[#0F766E] via-[#0D6E66] to-[#042F2E] text-white p-4.5 rounded-3xl shadow-md border border-teal-600/30 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[10px] font-bold text-teal-200 uppercase tracking-wider block">
                  احراز هویت تحویل مرسوله سلامت:
                </span>
                <h4 className="text-sm font-extrabold text-white mt-0.5">
                  کد ۴ رقمی تحویل به سفیر سلامت
                </h4>
              </div>
              <div className="w-10 h-10 bg-white/10 rounded-xl border border-white/20 flex items-center justify-center text-teal-200 shrink-0">
                <Lock className="w-5 h-5 text-teal-200" />
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-3 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-teal-200 font-medium block">کد امنیتی یکبارمصرف:</span>
                <span className="text-2xl font-mono font-black tracking-widest text-white drop-shadow-sm">
                  {order.deliveryCode || '۷۴۸۲'}
                </span>
              </div>

              <button
                type="button"
                onClick={handleCopyCode}
                className="px-3 py-2 bg-white/20 hover:bg-white/30 rounded-xl text-white transition-all text-xs font-bold flex items-center gap-1 cursor-pointer shrink-0"
              >
                {copiedCode ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
                <span className="text-[10px]">{copiedCode ? 'کپی شد' : 'کپی کد'}</span>
              </button>
            </div>

            <p className="text-[10px] text-teal-100/90 leading-relaxed">
              توجه: این کد را تنها پس از تحویل‌گرفتن و بررسی سلامت ظاهری بسته به سفیر ارائه فرمایید.
            </p>
          </div>

          {/* COURIER PROFILE & ACTIONS BOTTOM CARD */}
          <div className="bg-white border border-slate-200 rounded-3xl p-4 space-y-3 shadow-2xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-3">
                <img
                  src={courierInfo.avatarUrl}
                  alt={courierInfo.name}
                  className="w-12 h-12 rounded-2xl object-cover border border-slate-200 shadow-2xs"
                />
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="text-sm font-black text-slate-900">{courierInfo.name}</h4>
                    <span className="text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200 px-1.5 py-0.5 rounded font-mono flex items-center gap-0.5">
                      <Star className="w-2.5 h-2.5 fill-amber-500 text-amber-500" />
                      <span>{courierInfo.rating}</span>
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">{courierInfo.vehicle}</p>
                  
                  {/* Standard Iranian Motorcycle National License Plate Badge */}
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className="text-[11px] font-bold text-slate-600">پلاک:</span>
                    <div 
                      dir="ltr"
                      className="inline-flex items-stretch bg-white border border-slate-800 rounded-md overflow-hidden shadow-2xs text-slate-950 select-none"
                      title="پلاک ملی موتورسیکلت ایران"
                    >
                      {/* Iranian Blue Vertical Stripe on Left */}
                      <div className="bg-[#003399] text-white px-1 py-0.5 flex flex-col items-center justify-between min-w-[20px]">
                        {/* Iran Mini Flag */}
                        <div className="w-3 h-2 rounded-[1px] overflow-hidden flex flex-col border-[0.5px] border-white/50 shadow-xs">
                          <div className="bg-[#239f40] h-1/3 w-full" />
                          <div className="bg-white h-1/3 w-full" />
                          <div className="bg-[#da0000] h-1/3 w-full" />
                        </div>
                        <span className="text-[6px] font-mono font-bold tracking-tighter uppercase leading-none mt-0.5 text-blue-100">
                          I.R.
                        </span>
                        <span className="text-[5.5px] font-mono font-extrabold tracking-tighter uppercase leading-none text-blue-200">
                          IRAN
                        </span>
                      </div>

                      {/* Motorcycle 2-tier Persian Numbers (Top 3 digits, Bottom 5 digits) */}
                      <div className="px-2 py-0.5 flex flex-col items-center justify-center font-black leading-tight border-l border-slate-300 min-w-[54px] bg-slate-50/50">
                        <span className="text-xs text-slate-950 font-black tracking-wider -mb-0.5">
                          {courierInfo.plate.split(/[/\\-]/)[0]?.trim() || '۵۲۸'}
                        </span>
                        <div className="w-full h-[0.5px] bg-slate-300 my-0.5" />
                        <span className="text-xs text-slate-950 font-black tracking-widest -mt-0.5">
                          {courierInfo.plate.split(/[/\\-]/)[1]?.trim() || '۷۴۹۱۵'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <a
                  href={`tel:${courierInfo.phone}`}
                  className="px-3 py-2 bg-[#0F766E] hover:bg-[#115E59] text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1 transition-colors shadow-2xs"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>تماس با سفیر</span>
                </a>
              </div>
            </div>

            {/* Pharmacy Origin Summary */}
            <div className="flex items-center justify-between text-xs bg-slate-50 p-2.5 rounded-xl border border-slate-100">
              <span className="text-slate-600 font-medium">مبدا ارسال مرسوله:</span>
              <span className="font-bold text-slate-900 flex items-center gap-1">
                <Store className="w-3.5 h-3.5 text-[#0F766E]" />
                <span>{pharmacyRealName}</span>
              </span>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* IN-PERSON PICKUP VIEW (FOR USERS WHO SELECTED PICKUP)                     */}
      {/* ========================================================================= */}
      {activeViewMode === 'pickup' && (
        <div className="space-y-4">
          {/* Main Pickup Security Box */}
          <div className="bg-gradient-to-br from-[#0F766E] via-[#0D6E66] to-[#042F2E] text-white p-5 rounded-3xl shadow-lg border border-teal-600/30 space-y-4 relative overflow-hidden">
            <div className="flex items-start justify-between gap-3 relative z-10">
              <div>
                <span className="bg-emerald-400/20 text-emerald-200 border border-emerald-400/30 text-[10px] px-2.5 py-0.5 rounded-full font-bold flex items-center gap-1 inline-flex">
                  <Store className="w-3 h-3 text-emerald-300" />
                  تحویل حضوری از داروخانه
                </span>
                <h3 className="text-base font-extrabold text-white mt-2">
                  کد ۴ رقمی تحویل حضوری به متصدی داروخانه
                </h3>
                <p className="text-xs text-teal-100/90 mt-1 leading-relaxed">
                  این کد را هنگام مراجعه حضوری به مسئول فنی داروخانه اعلام فرمایید.
                </p>
              </div>
              
              <div className="w-12 h-12 bg-white/10 rounded-2xl border border-white/20 flex items-center justify-center text-teal-200 shrink-0 shadow-inner">
                <QrCode className="w-7 h-7 text-teal-200" />
              </div>
            </div>

            {/* Verification Code Container */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 text-center space-y-3 relative z-10">
              <span className="text-[11px] text-teal-200 font-bold block">
                کد اختصاصی تأیید تحویل:
              </span>
              
              <div className="flex items-center justify-center gap-3">
                <span className="text-3xl font-mono font-black tracking-widest text-white drop-shadow-sm">
                  {order.deliveryCode || '۷۴۸۲'}
                </span>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="p-2 bg-white/20 hover:bg-white/30 rounded-xl text-white transition-all text-xs font-bold flex items-center gap-1 cursor-pointer shrink-0"
                >
                  {copiedCode ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
                  <span className="text-[10px]">{copiedCode ? 'کپی شد' : 'کپی'}</span>
                </button>
              </div>

              {/* Digital Barcode Scanner Representation */}
              <div className="bg-white p-2.5 rounded-xl flex flex-col items-center justify-center shadow-inner max-w-xs mx-auto">
                <svg className="w-full h-10 text-slate-900" viewBox="0 0 200 40">
                  <rect x="0" y="0" width="4" height="40" fill="currentColor" />
                  <rect x="6" y="0" width="2" height="40" fill="currentColor" />
                  <rect x="12" y="0" width="6" height="40" fill="currentColor" />
                  <rect x="22" y="0" width="2" height="40" fill="currentColor" />
                  <rect x="28" y="0" width="8" height="40" fill="currentColor" />
                  <rect x="40" y="0" width="4" height="40" fill="currentColor" />
                  <rect x="48" y="0" width="2" height="40" fill="currentColor" />
                  <rect x="54" y="0" width="6" height="40" fill="currentColor" />
                  <rect x="64" y="0" width="4" height="40" fill="currentColor" />
                  <rect x="72" y="0" width="2" height="40" fill="currentColor" />
                  <rect x="78" y="0" width="8" height="40" fill="currentColor" />
                  <rect x="90" y="0" width="4" height="40" fill="currentColor" />
                  <rect x="98" y="0" width="2" height="40" fill="currentColor" />
                  <rect x="104" y="0" width="6" height="40" fill="currentColor" />
                  <rect x="114" y="0" width="2" height="40" fill="currentColor" />
                  <rect x="120" y="0" width="8" height="40" fill="currentColor" />
                  <rect x="132" y="0" width="4" height="40" fill="currentColor" />
                  <rect x="140" y="0" width="2" height="40" fill="currentColor" />
                  <rect x="146" y="0" width="6" height="40" fill="currentColor" />
                  <rect x="156" y="0" width="4" height="40" fill="currentColor" />
                  <rect x="164" y="0" width="2" height="40" fill="currentColor" />
                  <rect x="170" y="0" width="8" height="40" fill="currentColor" />
                  <rect x="182" y="0" width="4" height="40" fill="currentColor" />
                  <rect x="190" y="0" width="4" height="40" fill="currentColor" />
                  <rect x="196" y="0" width="2" height="40" fill="currentColor" />
                </svg>
                <span className="font-mono text-[10px] text-slate-500 font-bold tracking-wider mt-1">
                  *{order.deliveryCode || '۷۴۸۲'}*
                </span>
              </div>
            </div>
          </div>

          {/* Disclosed Pharmacy Info & Directions */}
          <div className="bg-white border border-slate-200 rounded-3xl p-4 space-y-3.5 shadow-2xs">
            <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-3">
              <div>
                <span className="text-[10px] font-bold text-[#0F766E] uppercase tracking-wider block">
                  داروخانه منتخب جهت مراجعه:
                </span>
                <h4 className="text-base font-extrabold text-slate-900 mt-0.5 flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-[#0F766E]" />
                  {pharmacyRealName}
                </h4>
              </div>

              <span className="text-[11px] bg-teal-50 border border-teal-200 text-teal-800 font-bold px-2.5 py-1 rounded-xl flex items-center gap-1 shrink-0">
                <Clock className="w-3.5 h-3.5 text-[#0F766E]" />
                <span>{pharmacyHours}</span>
              </span>
            </div>

            {/* Address & Direct Phone */}
            <div className="space-y-2 text-xs">
              <div className="flex items-start gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                <MapPin className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                <div className="leading-relaxed">
                  <span className="font-bold text-slate-800 block">نشانی پستی دقیق:</span>
                  <span className="text-slate-600">{pharmacyFullAddress}</span>
                </div>
              </div>

              <div className="flex items-center justify-between bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#0F766E] shrink-0" />
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold block">شماره تماس مستقیم داروخانه:</span>
                    <span className="font-mono font-bold text-slate-800">{pharmacyPhone}</span>
                  </div>
                </div>

                <a
                  href={`tel:${pharmacyPhone.replace(/[^0-9]/g, '')}`}
                  className="px-3 py-1.5 bg-[#0F766E] hover:bg-[#115E59] text-white rounded-xl text-xs font-bold flex items-center gap-1 transition-colors"
                >
                  <Phone className="w-3 h-3" />
                  <span>تماس تلفنی</span>
                </a>
              </div>
            </div>

            {/* Navigation App Shortcuts */}
            <div className="pt-2 border-t border-slate-100 space-y-2">
              <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <Navigation className="w-4 h-4 text-[#0F766E]" />
                <span>مسیریابی با نرم‌افزارهای نقشه:</span>
              </span>

              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => openNavigationApp('neshan')}
                  className="py-2.5 px-2 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#0F766E]" />
                  <span>نشان</span>
                </button>

                <button
                  type="button"
                  onClick={() => openNavigationApp('waze')}
                  className="py-2.5 px-2 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-sky-600" />
                  <span>Waze</span>
                </button>

                <button
                  type="button"
                  onClick={() => openNavigationApp('google')}
                  className="py-2.5 px-2 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <MapPin className="w-3.5 h-3.5 text-rose-600" />
                  <span>گوگل مپ</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
