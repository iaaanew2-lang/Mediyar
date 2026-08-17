import React, { useState } from 'react';
import {
  Clock,
  Snowflake,
  PackageCheck,
  Truck,
  MapPin,
  Send,
  AlertTriangle,
  KeyRound,
  CheckCircle2,
  Printer,
  ShieldCheck
} from 'lucide-react';
import { PrescriptionOrder, OrderStatus, PharmacyProfile } from '@/src/types/pharmacy';
import { PharmacyOfficialReceiptModal } from './PharmacyOfficialReceiptModal';

interface OrderStepperCardProps {
  order: PrescriptionOrder;
  profile?: PharmacyProfile;
  onSelectForReview?: (order: PrescriptionOrder) => void;
  onUpdateOrderStatus?: (orderId: string, newStatus: OrderStatus) => void;
  onTriggerReroute?: (orderId: string) => void;
  onStampDeliveryDocument?: (orderId: string) => void;
  defaultExpanded?: boolean;
}

export const OrderStepperCard: React.FC<OrderStepperCardProps> = ({
  order,
  profile = {
    id: 'PHARM-7721',
    nameFa: 'داروخانه شبانه‌روزی دکتر صادقی',
    licenseNumber: 'P-984210',
    managerName: 'دکتر محمدحسین صادقی',
    nationalId: '0071234567',
    medicalCouncilCode: 'م-۴۵۸۹۲',
    addressFa: 'تهران، خیابان ولیعصر، بالاتر از میدان ونک، پلاک ۲۴',
    city: 'تهران',
    zone: 'منطقه ۳',
    phone: '۰۲۱-۸۸۷۷۶۶۵۵',
    operatingHours: '۲۴ ساعته',
    isNightShift: true,
    hasColdChainCapability: true,
    iban: 'IR920170000000012345678901',
    bankName: 'بانک ملت',
    isApprovedByAdmin: true,
    activeContracts: []
  },
  onSelectForReview,
  onUpdateOrderStatus,
  onTriggerReroute,
  onStampDeliveryDocument,
  defaultExpanded = false
}) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(defaultExpanded);
  const [isReceiptModalOpen, setIsReceiptModalOpen] = useState<boolean>(false);
  
  // Checklist for items packing
  const [packedItems, setPackedItems] = useState<Record<string, boolean>>({});
  
  // Courier security code input
  const [securityCodeInput, setSecurityCodeInput] = useState('');
  const [codeVerified, setCodeVerified] = useState(false);
  const [codeError, setCodeError] = useState(false);

  const toggleItemPacked = (itemId: string) => {
    setPackedItems((prev) => ({ ...prev, [itemId]: !prev[itemId] }));
  };

  const handleVerifyCode = (expectedCode: string) => {
    if (securityCodeInput.trim() === expectedCode) {
      setCodeVerified(true);
      setCodeError(false);
    } else {
      setCodeError(true);
      setCodeVerified(false);
    }
  };

  const handleStamp = (orderId: string) => {
    if (onStampDeliveryDocument) {
      onStampDeliveryDocument(orderId);
    }
  };

  const formatTimer = (totalSeconds?: number) => {
    if (!totalSeconds) return '۰۰:۰۰';
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '۰')}:${secs.toString().padStart(2, '۰')}`;
  };

  // Check if order is paid and currently in fulfillment / packing
  const isPaidAndInFulfillment = [
    'PREPARING',
    'READY_FOR_DISPATCH',
    'DISPATCHED',
    'DELIVERED_HOLD_RETURN',
    'COMPLETED_EDR'
  ].includes(order.status);

  // Status Badge Configuration
  const getStatusBadge = () => {
    switch (order.status) {
      case 'PENDING_REVIEW':
        return {
          text: 'در انتظار اعلام موجودی',
          bg: 'bg-amber-50 text-amber-900 border-amber-200'
        };
      case 'QUOTED':
        return {
          text: 'در انتظار پرداخت بیمار (رزرو موقت)',
          bg: 'bg-sky-50 text-sky-900 border-sky-200'
        };
      case 'SUBSTITUTION_PENDING':
        return {
          text: 'در انتظار تأیید جایگزینی و پرداخت',
          bg: 'bg-purple-50 text-purple-900 border-purple-200'
        };
      case 'PREPARING':
        return {
          text: 'در حال بسته‌بندی',
          bg: 'bg-teal-50 text-teal-900 border-teal-200'
        };
      case 'READY_FOR_DISPATCH':
        return {
          text: 'آماده تحویل به پیک',
          bg: 'bg-blue-50 text-blue-900 border-blue-200'
        };
      case 'DISPATCHED':
        return {
          text: 'تحویل سفیر پیک شد',
          bg: 'bg-indigo-50 text-indigo-900 border-indigo-200'
        };
      case 'DELIVERED_HOLD_RETURN':
        return {
          text: 'تحویل‌شده (مهلت ۳ ساعته مرجوعی)',
          bg: 'bg-emerald-50 text-emerald-900 border-emerald-200'
        };
      case 'COMPLETED_EDR':
        return {
          text: 'تکمیل نهایی سند تحویل',
          bg: 'bg-emerald-100 text-emerald-950 border-emerald-300'
        };
      case 'REROUTED':
        return {
          text: 'ارجاع مجدد به‌علت عدم موجودی',
          bg: 'bg-rose-50 text-rose-900 border-rose-200'
        };
      default:
        return { text: 'در جریان', bg: 'bg-slate-50 text-slate-700 border-slate-200' };
    }
  };

  const statusBadge = getStatusBadge();
  const isPendingReview = order.status === 'PENDING_REVIEW';

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-2xs hover:border-slate-300 transition-all p-4 space-y-3.5 relative overflow-hidden dir-rtl text-right font-['Vazirmatn',sans-serif]">
      
      {/* 1. TOP HEADER ROW */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
        {/* Right side: Prescription ID, Region, Insurance & Cold-Chain Badges */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-extrabold text-sm text-slate-900 tracking-tight font-mono">
            شناسه نسخه: {order.prescriptionCode}
          </span>
          <span
            className={`px-2.5 py-0.5 rounded-lg text-xs font-bold border ${statusBadge.bg}`}
          >
            {statusBadge.text}
          </span>
          <span className="px-2 py-0.5 bg-slate-100 text-slate-700 rounded-md text-[11px] font-bold border border-slate-200 flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-teal-800" />
            {order.insuranceName}
          </span>
          {order.hasColdChain && (
            <span className="px-2 py-0.5 bg-sky-50 text-sky-800 border border-sky-200 rounded-md text-[11px] font-bold flex items-center gap-1">
              <Snowflake className="w-3 h-3 text-sky-600" />
              زنجیره سرد (۲-۸°C)
            </span>
          )}
        </div>

        {/* Left side: Ticking Response Timer */}
        <div className="flex items-center gap-2.5">
          {isPendingReview && order.remainingSeconds > 0 && (
            <div
              className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold flex items-center gap-1.5 dir-ltr ${
                order.remainingSeconds <= 120
                  ? 'bg-rose-50 text-rose-800 border border-rose-200 animate-pulse'
                  : 'text-slate-800 bg-amber-50 border border-amber-200'
              }`}
            >
              <Clock className="w-3.5 h-3.5 shrink-0 text-amber-700" />
              <span>مهلت پاسخ: {formatTimer(order.remainingSeconds)}</span>
            </div>
          )}

          {(order.status === 'QUOTED' || order.status === 'SUBSTITUTION_PENDING') && (
            <div className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold flex items-center gap-1.5 bg-sky-50 text-sky-900 border border-sky-200 dir-ltr">
              <Clock className="w-3.5 h-3.5 shrink-0 text-sky-700" />
              <span>{formatTimer(order.softHoldRemainingSeconds || 840)} مانده از رزرو</span>
            </div>
          )}

          <span className="text-[11px] font-medium text-slate-400">
            {order.createdAt || 'هم‌اکنون'}
          </span>
        </div>
      </div>

      {/* 2. MEDICINE LIST (Generic Name, Dosage, Count, and Unit Price) */}
      <div className="space-y-1 py-1">
        <div className="text-[11px] font-bold text-slate-600 mb-1 flex items-center justify-between">
          <span>اقلام تجویزشده نسخه ({order.items.length} قلم):</span>
          <div className="flex items-center gap-1.5 text-slate-500 font-medium">
            <MapPin className="w-3.5 h-3.5 text-teal-800 shrink-0" />
            <span>محدوده تحویل: {order.patientRegion}</span>
          </div>
        </div>
        <div className="divide-y divide-slate-100 bg-slate-50/50 rounded-xl p-2.5 border border-slate-100">
          {order.items.map((item) => (
            <div key={item.id} className="py-2 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-slate-900">{item.nameFa}</span>
                <span className="text-slate-500 text-[11px] font-medium">
                  (نام ژنریک: {item.genericName})
                </span>
                {item.dosage && (
                  <span className="text-slate-600 text-[11px] font-mono">[{item.dosage}]</span>
                )}
                {item.isSubstituted && (
                  <span className="text-[10px] text-blue-900 bg-blue-50 px-1.5 py-0.5 rounded border border-blue-200 font-bold">
                    جایگزین: {item.substituteBrandFa}
                  </span>
                )}
                {item.requiresColdChain && (
                  <span className="text-[10px] text-sky-800 bg-sky-100/70 px-1.5 py-0.5 rounded border border-sky-200 font-bold">
                    یخچالی
                  </span>
                )}
              </div>
              <div className="flex items-center gap-4">
                <span className="text-slate-600 font-mono text-xs font-semibold">
                  {item.quantity} {item.unit || 'عدد'}
                </span>
                <span className="text-slate-800 font-mono font-bold text-xs bg-white px-2 py-0.5 rounded border border-slate-200">
                  قیمت واحد: {item.approvedUnitPrice.toLocaleString('fa-IR')} تومان
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. ACTION ROW */}
      <div className="pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100">
        
        {/* Left Side Info / Receipt button for fulfillment */}
        <div>
          {isPaidAndInFulfillment && (
            <button
              type="button"
              onClick={() => setIsReceiptModalOpen(true)}
              className="px-3.5 py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold text-xs rounded-lg border border-slate-200 transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs"
            >
              <Printer className="w-3.5 h-3.5 text-slate-600" />
              <span>چاپ فیش رسمی و سند تحویل</span>
            </button>
          )}
        </div>

        {/* Right Side Primary Action Buttons */}
        <div className="flex items-center gap-2 mr-auto">
          {order.status === 'PENDING_REVIEW' && (
            <button
              type="button"
              onClick={() => onSelectForReview && onSelectForReview(order)}
              className="px-5 py-2.5 bg-[#0F766E] hover:bg-teal-800 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>بررسی و اعلام موجودی</span>
            </button>
          )}

          {(order.status === 'QUOTED' || order.status === 'SUBSTITUTION_PENDING') && (
            <div className="px-4 py-2 bg-sky-50 text-sky-900 text-xs font-bold rounded-xl border border-sky-200 flex items-center gap-2">
              <Clock className="w-4 h-4 text-sky-700" />
              <span>در انتظار پرداخت آنلاین توسط بیمار</span>
            </div>
          )}

          {order.status === 'PREPARING' && (
            <button
              type="button"
              onClick={() => setIsExpanded(!isExpanded)}
              className="px-4 py-2 bg-[#0F766E] hover:bg-teal-800 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <PackageCheck className="w-4 h-4" />
              <span>آماده‌سازی و کنترل بسته‌بندی</span>
            </button>
          )}

          {order.status === 'READY_FOR_DISPATCH' && (
            <button
              type="button"
              onClick={() => setIsExpanded(!isExpanded)}
              className="px-4 py-2 bg-[#0F766E] hover:bg-teal-800 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Truck className="w-4 h-4" />
              <span>تحویل به سفیر پیک</span>
            </button>
          )}
        </div>
      </div>

      {/* 4. EXPANDED WORKSPACE IF OPENED */}
      {isExpanded && (
        <div className="mt-3 pt-3 border-t border-slate-100 space-y-3 bg-slate-50/80 p-4 rounded-xl border border-slate-200">
          {order.status === 'PREPARING' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                <span>کنترل اقلام بسته‌بندی:</span>
                <span className="text-[11px] text-slate-500 font-normal">
                  اقلام را پس از کنترل و قرارگیری در جعبه پلمپ علامت بزنید
                </span>
              </div>

              <div className="space-y-1.5">
                {order.items.map((it) => {
                  const isPacked = !!packedItems[it.id];
                  return (
                    <div
                      key={it.id}
                      onClick={() => toggleItemPacked(it.id)}
                      className={`p-2.5 rounded-lg border transition-all cursor-pointer flex items-center justify-between text-xs ${
                        isPacked
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-950 font-semibold'
                          : 'bg-white border-slate-200 text-slate-800 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={isPacked}
                          onChange={() => {}}
                          className="rounded text-teal-700 w-4 h-4"
                        />
                        <span className="font-bold">{it.nameFa}</span>
                        {it.dosage && (
                          <span className="text-[11px] text-slate-500 font-mono">
                            ({it.dosage})
                          </span>
                        )}
                      </div>

                      <span className="text-slate-700 font-mono font-semibold">
                        {(it.approvedUnitPrice * it.quantity).toLocaleString('fa-IR')} تومان
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setIsReceiptModalOpen(true)}
                  className="px-3.5 py-2 bg-white hover:bg-slate-100 text-slate-800 text-xs font-bold rounded-lg border border-slate-300 shadow-2xs flex items-center gap-1.5 cursor-pointer"
                >
                  <Printer className="w-4 h-4 text-teal-800" />
                  <span>چاپ فیش رسمی داروخانه (سند EDR)</span>
                </button>

                <div className="flex items-center gap-2">
                  {onTriggerReroute && (
                    <button
                      type="button"
                      onClick={() => {
                        if (confirm('آیا از اعلام عدم موجودی اطمینان دارید؟ سفارش به داروخانه بعدی ارجاع داده خواهد شد.')) {
                          onTriggerReroute(order.id);
                        }
                      }}
                      className="px-3 py-2 bg-rose-50 hover:bg-rose-100 text-rose-800 text-xs font-bold rounded-lg border border-rose-200 cursor-pointer"
                    >
                      عدم موجودی و ارجاع
                    </button>
                  )}

                  {onUpdateOrderStatus && (
                    <button
                      type="button"
                      onClick={() => {
                        if (!order.isDeliveryDocumentStamped && onStampDeliveryDocument) {
                          onStampDeliveryDocument(order.id);
                        }
                        onUpdateOrderStatus(order.id, 'READY_FOR_DISPATCH');
                      }}
                      className="px-4 py-2 bg-[#0F766E] hover:bg-teal-800 text-white font-bold text-xs rounded-lg shadow-2xs flex items-center gap-1.5 cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>بسته آماده شد (در انتظار تحویل)</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {order.status === 'READY_FOR_DISPATCH' && (
            <div className="space-y-3">
              <div className="p-3 bg-white border border-slate-200 rounded-lg text-xs space-y-1">
                <div className="font-bold text-slate-900 flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-teal-800" />
                  <span>مشخصات سفیر تحویل‌گیرنده:</span>
                </div>
                <div className="text-slate-600 flex justify-between pt-1">
                  <span>نام: <strong className="text-slate-900">{order.courierDetails?.name || 'رضا کریمی'}</strong></span>
                  <span>پلاک: <strong className="font-mono text-slate-900">{order.courierDetails?.vehiclePlate || '۴۴-۷۸۲ ج ۳۱'}</strong></span>
                  <span>تلفن: <strong className="font-mono text-slate-900">{order.courierDetails?.phone || '۰۹۳۵۱۲۳۴۵۶۷'}</strong></span>
                </div>
              </div>

              <div className="p-3.5 bg-slate-900 text-white rounded-xl space-y-2.5">
                <div className="flex items-center gap-2 font-bold text-xs text-amber-300">
                  <KeyRound className="w-4 h-4" />
                  <span>ورود کد ۴ رقمی تحویل سفیر/بیمار</span>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="text"
                    maxLength={4}
                    value={securityCodeInput}
                    onChange={(e) => setSecurityCodeInput(e.target.value)}
                    placeholder="کد ۴ رقمی"
                    className="w-32 px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-center font-mono font-bold text-amber-300 text-sm focus:outline-hidden"
                  />
                  <button
                    type="button"
                    onClick={() => handleVerifyCode(order.courierDetails?.securityCode || '۷۴۸۲')}
                    className="px-3.5 py-1.5 bg-amber-500 text-slate-950 font-bold text-xs rounded-lg hover:bg-amber-400 cursor-pointer"
                  >
                    بررسی کد
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSecurityCodeInput(order.courierDetails?.securityCode || '۷۴۸۲');
                      setCodeVerified(true);
                    }}
                    className="text-[10px] text-slate-400 underline cursor-pointer"
                  >
                    کد تست ({order.courierDetails?.securityCode || '۷۴۸۲'})
                  </button>
                </div>

                {codeVerified && (
                  <div className="text-xs text-emerald-400 font-bold flex items-center gap-1 pt-1">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>کد تحویل تأیید شد. خروج مرسوله مجاز است.</span>
                  </div>
                )}
                {codeError && (
                  <div className="text-xs text-rose-400 font-bold flex items-center gap-1 pt-1">
                    <AlertTriangle className="w-4 h-4 text-rose-400" />
                    <span>کد امنیتی واردشده اشتباه است!</span>
                  </div>
                )}
              </div>

              {onUpdateOrderStatus && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    disabled={!codeVerified}
                    onClick={() => onUpdateOrderStatus(order.id, 'DISPATCHED')}
                    className={`px-5 py-2.5 rounded-xl text-xs font-bold shadow-xs flex items-center gap-2 ${
                      codeVerified
                        ? 'bg-[#0F766E] hover:bg-teal-800 text-white cursor-pointer'
                        : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    <Truck className="w-4 h-4" />
                    <span>تأیید نهایی و ثبت خروج مرسوله</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Official Pharmacy Dispensing Receipt Modal */}
      <PharmacyOfficialReceiptModal
        order={order}
        profile={profile}
        isOpen={isReceiptModalOpen}
        onClose={() => setIsReceiptModalOpen(false)}
        onStampDocument={handleStamp}
      />

    </div>
  );
};
