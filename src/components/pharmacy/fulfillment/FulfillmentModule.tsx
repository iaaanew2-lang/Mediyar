import React, { useState } from 'react';
import {
  PackageCheck,
  Truck,
  CheckCircle2,
  AlertTriangle,
  Snowflake,
  KeyRound,
  Printer,
  ShieldCheck,
  CalendarCheck,
  FileText,
  Clock
} from 'lucide-react';
import { PrescriptionOrder, OrderStatus, PharmacyProfile } from '@/src/types/pharmacy';
import { DeliveryDocumentModal } from './DeliveryDocumentModal';

interface FulfillmentModuleProps {
  orders: PrescriptionOrder[];
  profile?: PharmacyProfile;
  onUpdateOrderStatus: (orderId: string, newStatus: OrderStatus, extraData?: any) => void;
  onTriggerReroute: (orderId: string) => void;
  onStampDeliveryDocument?: (orderId: string) => void;
}

export const FulfillmentModule: React.FC<FulfillmentModuleProps> = ({
  orders,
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
  onUpdateOrderStatus,
  onTriggerReroute,
  onStampDeliveryDocument
}) => {
  // Orders in fulfillment lifecycle
  const activeFulfillmentOrders = orders.filter((o) =>
    ['PREPARING', 'READY_FOR_DISPATCH', 'DISPATCHED', 'DELIVERED_HOLD_RETURN', 'COMPLETED_EDR'].includes(
      o.status
    )
  );

  const preparingOrders = activeFulfillmentOrders.filter((o) => o.status === 'PREPARING');
  const readyOrders = activeFulfillmentOrders.filter((o) =>
    ['READY_FOR_DISPATCH', 'DISPATCHED', 'DELIVERED_HOLD_RETURN', 'COMPLETED_EDR'].includes(o.status)
  );

  const [selectedOrderId, setSelectedOrderId] = useState<string>(
    activeFulfillmentOrders[0]?.id || ''
  );

  // Delivery Document Modal State
  const [isDocModalOpen, setIsDocModalOpen] = useState(false);
  const [docModalOrder, setDocModalOrder] = useState<PrescriptionOrder | null>(null);

  const currentOrder =
    activeFulfillmentOrders.find((o) => o.id === selectedOrderId) || activeFulfillmentOrders[0];

  // Checklist state for items being packed
  const [packedItems, setPackedItems] = useState<Record<string, boolean>>({});
  
  // Cold-chain gel pack confirmation
  const [gelPackConfirmed, setGelPackConfirmed] = useState<Record<string, boolean>>({});

  // Expiry Rule Checkbox: "تأیید شرط انقضا (حداقل مدت مصرف + ۳ ماه)"
  const [expiryRuleConfirmed, setExpiryRuleConfirmed] = useState<Record<string, boolean>>({});

  // Input state for courier security code verification
  const [securityCodeInput, setSecurityCodeInput] = useState('');
  const [codeVerified, setCodeVerified] = useState(false);
  const [codeError, setCodeError] = useState(false);

  const toggleItemPacked = (itemId: string) => {
    setPackedItems((prev) => ({ ...prev, [itemId]: !prev[itemId] }));
  };

  const handleOpenDocModal = (order: PrescriptionOrder) => {
    setDocModalOrder(order);
    setIsDocModalOpen(true);
  };

  const handleStampDocument = (orderId: string) => {
    if (onStampDeliveryDocument) {
      onStampDeliveryDocument(orderId);
    }
  };

  const handleVerifyCourierCode = (expectedCode: string) => {
    if (securityCodeInput.trim() === expectedCode) {
      setCodeVerified(true);
      setCodeError(false);
    } else {
      setCodeError(true);
      setCodeVerified(false);
    }
  };

  return (
    <div className="space-y-6 dir-rtl text-right font-['Vazirmatn',sans-serif]">
      
      {/* 1. TOP HEADER BANNER */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
              <PackageCheck className="w-5 h-5 text-[#0F766E]" />
              <span>ایستگاه آماده‌سازی و تحویل مرسولات (Fulfillment Workstation)</span>
            </h2>
            <span className="px-2.5 py-0.5 rounded-full bg-teal-50 text-[#0F766E] font-extrabold text-xs border border-teal-200">
              {activeFulfillmentOrders.length} سفارش پرداخت‌شده
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            کنترل اقلام، رعایت شرایط زنجیره سرد، تأیید شرط تاریخ انقضا، چاپ فیش رسمی EDR و تحویل مرسوله با کد امنیتی.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-xs font-bold">
            <span className="px-3 py-1 bg-amber-50 text-amber-900 rounded-lg border border-amber-200">
              {preparingOrders.length} در حال بسته‌بندی
            </span>
            <span className="px-3 py-1 bg-teal-50 text-[#0F766E] rounded-lg border border-teal-200">
              {readyOrders.length} آماده تحویل / ارسال
            </span>
          </div>
        </div>
      </div>

      {activeFulfillmentOrders.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center space-y-3 shadow-2xs">
          <div className="w-12 h-12 bg-slate-100 text-slate-400 rounded-2xl flex items-center justify-center mx-auto">
            <PackageCheck className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-sm text-slate-800">هیچ سفارشی در صف آماده‌سازی و تحویل نیست</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            سفارشات جدید پس از اعلام موجودی و پرداخت قطعی آنلاین توسط بیمار، بلافاصله در این بخش جهت بسته‌بندی ظاهر می‌شوند.
          </p>
        </div>
      ) : (
        /* 2. SPLIT-VIEW LAYOUT */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* RIGHT SIDEBAR LIST: Categorized as "در حال بسته‌بندی" and "آماده تحویل" */}
          <div className="lg:col-span-4 space-y-4">
            
            {/* Category 1: در حال بسته‌بندی (In Packing) */}
            <div className="space-y-2">
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-extrabold text-slate-700 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-amber-600" />
                  <span>در حال بسته‌بندی ({preparingOrders.length})</span>
                </span>
              </div>

              {preparingOrders.length === 0 ? (
                <div className="p-3 bg-white rounded-xl border border-slate-200 text-center text-xs text-slate-400">
                  سفارشی در مرحله بسته‌بندی اولیه نیست.
                </div>
              ) : (
                preparingOrders.map((ord) => {
                  const isSelected = currentOrder && currentOrder.id === ord.id;
                  return (
                    <div
                      key={ord.id}
                      onClick={() => {
                        setSelectedOrderId(ord.id);
                        setCodeVerified(false);
                        setSecurityCodeInput('');
                      }}
                      className={`p-3.5 rounded-xl border transition-all cursor-pointer text-xs space-y-2 ${
                        isSelected
                          ? 'bg-teal-50/80 border-[#0F766E] shadow-2xs'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-extrabold text-slate-900 font-mono">
                          نسخه {ord.prescriptionCode}
                        </span>
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-200">
                          در حال بسته‌بندی
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-slate-500 text-[11px]">
                        <span>{ord.items.length} قلم دارو</span>
                        <span className="font-mono font-bold text-slate-800">
                          {ord.totalAmount.toLocaleString('fa-IR')} تومان
                        </span>
                      </div>

                      {ord.hasColdChain && (
                        <div className="text-[10px] text-sky-800 bg-sky-50 px-2 py-0.5 rounded border border-sky-200 flex items-center gap-1">
                          <Snowflake className="w-3 h-3 text-sky-600" />
                          <span>زنجیره سرد دارویی (۲-۸°C)</span>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>

            {/* Category 2: آماده تحویل (Ready for dispatch / dispatched) */}
            <div className="space-y-2 pt-2">
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-extrabold text-slate-700 flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-[#0F766E]" />
                  <span>آماده تحویل به سفیر ({readyOrders.length})</span>
                </span>
              </div>

              {readyOrders.length === 0 ? (
                <div className="p-3 bg-white rounded-xl border border-slate-200 text-center text-xs text-slate-400">
                  سفارشی در صف آماده تحویل نیست.
                </div>
              ) : (
                readyOrders.map((ord) => {
                  const isSelected = currentOrder && currentOrder.id === ord.id;
                  return (
                    <div
                      key={ord.id}
                      onClick={() => {
                        setSelectedOrderId(ord.id);
                        setCodeVerified(false);
                        setSecurityCodeInput('');
                      }}
                      className={`p-3.5 rounded-xl border transition-all cursor-pointer text-xs space-y-2 ${
                        isSelected
                          ? 'bg-teal-50/80 border-[#0F766E] shadow-2xs'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-extrabold text-slate-900 font-mono">
                          نسخه {ord.prescriptionCode}
                        </span>
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-teal-100 text-teal-900 border border-teal-200">
                          {ord.status === 'READY_FOR_DISPATCH' ? 'آماده تحویل' : 'تحویل به سفیر'}
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-slate-500 text-[11px]">
                        <span>سفیر: {ord.courierDetails?.name || 'رضا کریمی'}</span>
                        <span className="font-mono font-bold text-slate-800">
                          کد: {ord.courierDetails?.securityCode || '۷۴۸۲'}
                        </span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

          </div>

          {/* LEFT MAIN CANVAS: Interactive Packing Workstation for the Active Order */}
          {currentOrder && (
            <div className="lg:col-span-8 bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-6">
              
              {/* Top Order Card Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-extrabold text-slate-900 font-mono">
                      نسخه شماره {currentOrder.prescriptionCode}
                    </h3>
                    {currentOrder.hasColdChain && (
                      <span className="px-2.5 py-0.5 bg-sky-100 text-sky-800 border border-sky-200 rounded-lg text-xs font-bold flex items-center gap-1">
                        <Snowflake className="w-3.5 h-3.5 text-sky-600" />
                        بسته دارویی نیازمند زنجیره سرد
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-slate-500 mt-1 flex flex-wrap items-center gap-x-3">
                    <span>کد رهگیری: <strong className="font-mono text-slate-800">#MED-{currentOrder.id.replace(/\D/g, '') || '7721'}</strong></span>
                    <span>•</span>
                    <span>محدوده بیمار: <strong className="text-slate-800">{currentOrder.patientRegion}</strong></span>
                    <span>•</span>
                    <span>پوشش بیمه: <strong className="text-[#0F766E]">{currentOrder.insuranceName}</strong></span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="px-3 py-1.5 bg-emerald-50 text-emerald-900 border border-emerald-300 rounded-xl text-xs font-bold flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>پرداخت آنلاین قطعی بیمار ثبت شده است</span>
                  </span>
                </div>
              </div>

              {/* Phase 1: Preparation / Packing Phase (وضعیت در حال آماده‌سازی و بسته‌بندی) */}
              {currentOrder.status === 'PREPARING' && (
                <div className="space-y-6">
                  {/* 1. Item Packing Checklist & Rules */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                      <span>چک‌لیست تطبیق و قرارگیری اقلام در جعبه پلمپ:</span>
                      <span className="text-[11px] text-slate-500 font-normal">
                        {currentOrder.items.length} قلم دارو
                      </span>
                    </div>

                    <div className="space-y-2">
                      {currentOrder.items.map((item) => {
                        const isPacked = !!packedItems[item.id];
                        return (
                          <div
                            key={item.id}
                            onClick={() => toggleItemPacked(item.id)}
                            className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between text-xs ${
                              isPacked
                                ? 'bg-emerald-50/80 border-emerald-300 text-emerald-950 font-semibold'
                                : 'bg-white border-slate-200 text-slate-800 hover:border-slate-300'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <input
                                type="checkbox"
                                checked={isPacked}
                                onChange={() => {}}
                                className="rounded border-slate-300 text-[#0F766E] w-4 h-4"
                              />
                              <div>
                                <span className="font-bold text-xs block">{item.nameFa}</span>
                                <span className="text-[11px] text-slate-500 block">
                                  ژنریک: {item.genericName} {item.dosage ? `[${item.dosage}]` : ''} • تعداد: {item.quantity} {item.unit || 'عدد'}
                                </span>
                              </div>
                            </div>

                            <div className="flex items-center gap-3">
                              {item.requiresColdChain && (
                                <span className="px-2 py-0.5 bg-sky-100 text-sky-800 text-[10px] font-bold rounded border border-sky-200 flex items-center gap-1">
                                  <Snowflake className="w-3 h-3 text-sky-600" />
                                  نیازمند یخچالی
                                </span>
                              )}
                              <span className="font-mono font-bold text-slate-900">
                                {(item.approvedUnitPrice * item.quantity).toLocaleString('fa-IR')} تومان
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Expiry Rule Checkbox */}
                    <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                      <label className="flex items-center gap-2.5 cursor-pointer text-xs font-bold text-slate-800">
                        <input
                          type="checkbox"
                          checked={!!expiryRuleConfirmed[currentOrder.id]}
                          onChange={(e) =>
                            setExpiryRuleConfirmed({
                              ...expiryRuleConfirmed,
                              [currentOrder.id]: e.target.checked
                            })
                          }
                          className="rounded border-slate-300 text-[#0F766E] w-4 h-4"
                        />
                        <span className="flex items-center gap-1.5">
                          <CalendarCheck className="w-4 h-4 text-[#0F766E]" />
                          <span>تأیید شرط انقضا (حداقل مدت مصرف + ۳ ماه)</span>
                        </span>
                      </label>

                      {/* Cold-Chain Gel-Pack confirmation checkbox if order has cold chain */}
                      {currentOrder.hasColdChain && (
                        <label className="flex items-center gap-2.5 cursor-pointer text-xs font-bold text-sky-900 pt-1">
                          <input
                            type="checkbox"
                            checked={!!gelPackConfirmed[currentOrder.id]}
                            onChange={(e) =>
                              setGelPackConfirmed({
                                ...gelPackConfirmed,
                                [currentOrder.id]: e.target.checked
                              })
                            }
                            className="rounded border-slate-300 text-[#0F766E] w-4 h-4"
                          />
                          <span className="flex items-center gap-1.5">
                            <Snowflake className="w-4 h-4 text-sky-600" />
                            <span>تأیید قرار دادن کیسه ژل یخ مخصوص زنجیره سرد داخل عایق پلمپ</span>
                          </span>
                        </label>
                      )}
                    </div>
                  </div>

                  {/* Actions for Preparation Phase */}
                  <div className="pt-2 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => handleOpenDocModal(currentOrder)}
                      className="px-4 py-2.5 bg-white hover:bg-slate-100 text-slate-800 font-bold text-xs rounded-xl border border-slate-300 shadow-2xs transition-all flex items-center gap-2 cursor-pointer"
                    >
                      <Printer className="w-4 h-4 text-[#0F766E]" />
                      <span>چاپ فیش رسمی داروخانه (سند EDR)</span>
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          if (confirm('آیا از اعلام عدم موجودی و ارجاع سفارش اطمینان دارید؟')) {
                            onTriggerReroute(currentOrder.id);
                          }
                        }}
                        className="px-3.5 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-800 font-bold text-xs rounded-xl border border-rose-200 cursor-pointer"
                      >
                        عدم موجودی و ارجاع
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          if (!currentOrder.isDeliveryDocumentStamped) {
                            handleStampDocument(currentOrder.id);
                          }
                          onUpdateOrderStatus(currentOrder.id, 'READY_FOR_DISPATCH');
                        }}
                        className="px-5 py-2.5 bg-[#0F766E] hover:bg-teal-800 text-white font-bold text-xs rounded-xl shadow-2xs flex items-center gap-2 cursor-pointer"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>تأیید بسته‌بندی و انتقال به صف تحویل</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Phase 2: Dispatch & Courier Handover Phase (وضعیت آماده تحویل به سفیر و ارسال) */}
              {currentOrder.status === 'READY_FOR_DISPATCH' && (
                <div className="space-y-6">
                  {/* Courier & Delivery Summary Card */}
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                    <div>
                      <span className="text-slate-500 block text-[11px]">سفیر پیک تحویل‌گیرنده:</span>
                      <span className="font-bold text-slate-900 block mt-0.5">
                        {currentOrder.courierDetails?.name || 'رضا کریمی'}
                      </span>
                      <span className="text-[11px] text-slate-500 block mt-0.5">
                        پلاک: {currentOrder.courierDetails?.vehiclePlate || '۴۴-۷۸۲ ج ۳۱'}
                      </span>
                    </div>

                    <div>
                      <span className="text-slate-500 block text-[11px]">مشخصات گیرنده و محدوده:</span>
                      <span className="font-semibold text-slate-900 block mt-0.5">
                        {currentOrder.patientRegion}
                      </span>
                      <span className="text-[11px] text-slate-500 block mt-0.5">
                        کد ملی: <strong className="font-mono text-slate-700">{currentOrder.patientMaskedNationalId}</strong>
                      </span>
                    </div>

                    <div>
                      <span className="text-slate-500 block text-[11px]">مبلغ و اقلام پلمپ‌شده:</span>
                      <span className="font-bold text-[#0F766E] block mt-0.5 font-mono">
                        {currentOrder.totalAmount.toLocaleString('fa-IR')} تومان ({currentOrder.items.length} قلم)
                      </span>
                      <span className="text-[11px] text-emerald-700 block mt-0.5 font-semibold">
                        پرداخت قطعی تسویه شده
                      </span>
                    </div>
                  </div>

                  {/* 4-Digit Security Code Container & Verification */}
                  <div className="p-5 bg-slate-900 text-white rounded-2xl space-y-3.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-amber-300 font-bold text-xs">
                        <KeyRound className="w-4 h-4" />
                        <span>ورود کد ۴ رقمی امنیتی تحویل سفیر/بیمار</span>
                      </div>
                      <span className="text-[11px] text-slate-400">
                        احراز هویت و مجوز خروج مرسوله از داروخانه
                      </span>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-3 pt-1">
                      <input
                        type="text"
                        maxLength={4}
                        value={securityCodeInput}
                        onChange={(e) => setSecurityCodeInput(e.target.value)}
                        placeholder="کد ۴ رقمی"
                        className="w-full sm:w-44 px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-center text-sm font-mono font-bold tracking-widest text-amber-300 focus:outline-hidden"
                      />

                      <button
                        type="button"
                        onClick={() => handleVerifyCourierCode(currentOrder.courierDetails?.securityCode || '۷۴۸۲')}
                        className="w-full sm:w-auto px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl shadow-2xs transition-colors cursor-pointer"
                      >
                        بررسی کد امنیتی
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setSecurityCodeInput(currentOrder.courierDetails?.securityCode || '۷۴۸۲');
                          setCodeVerified(true);
                          setCodeError(false);
                        }}
                        className="text-[11px] text-slate-400 underline cursor-pointer"
                      >
                        کد تستی سامانه ({currentOrder.courierDetails?.securityCode || '۷۴۸۲'})
                      </button>
                    </div>

                    {codeVerified && (
                      <div className="p-3 bg-emerald-950/80 border border-emerald-700 rounded-xl text-emerald-300 text-xs font-bold flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>کد امنیتی تأیید شد. خروج مرسوله از داروخانه مجاز است.</span>
                      </div>
                    )}

                    {codeError && (
                      <div className="p-3 bg-rose-950/80 border border-rose-700 rounded-xl text-rose-300 text-xs font-bold flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                        <span>کد امنیتی واردشده اشتباه است! لطفاً مجدداً بررسی فرمایید.</span>
                      </div>
                    )}

                    <div className="pt-2 flex justify-end">
                      <button
                        type="button"
                        disabled={!codeVerified}
                        onClick={() => onUpdateOrderStatus(currentOrder.id, 'DISPATCHED')}
                        className={`px-6 py-2.5 rounded-xl font-bold text-xs shadow-2xs flex items-center gap-2 ${
                          codeVerified
                            ? 'bg-[#0F766E] hover:bg-teal-800 text-white cursor-pointer'
                            : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                        }`}
                      >
                        <Truck className="w-4 h-4" />
                        <span>تأیید نهایی و ثبت خروج مرسوله</span>
                      </button>
                    </div>
                  </div>

                  {/* Print Document Action */}
                  <div className="flex justify-start">
                    <button
                      type="button"
                      onClick={() => handleOpenDocModal(currentOrder)}
                      className="px-4 py-2 bg-white hover:bg-slate-100 text-slate-800 font-bold text-xs rounded-xl border border-slate-300 shadow-2xs transition-all flex items-center gap-2 cursor-pointer"
                    >
                      <Printer className="w-4 h-4 text-[#0F766E]" />
                      <span>مشاهده / چاپ مجدد فیش رسمی EDR</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Phase 3: Dispatched & Delivered Status Handlers */}
              {(currentOrder.status === 'DISPATCHED' ||
                currentOrder.status === 'DELIVERED_HOLD_RETURN' ||
                currentOrder.status === 'COMPLETED_EDR') && (
                <div className="space-y-4">
                  <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-950 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                        مرسوله با فیش رسمی EDR تحویل سفیر پیک گردیده و در مسیر مقصد می‌باشد.
                      </span>
                      <button
                        type="button"
                        onClick={() => handleOpenDocModal(currentOrder)}
                        className="text-xs font-bold text-[#0F766E] underline flex items-center gap-1 cursor-pointer"
                      >
                        <Printer className="w-3.5 h-3.5" />
                        <span>سند EDR</span>
                      </button>
                    </div>

                    <div className="pt-2 flex items-center justify-end gap-2 border-t border-emerald-200">
                      {currentOrder.status === 'DISPATCHED' && (
                        <button
                          type="button"
                          onClick={() => onUpdateOrderStatus(currentOrder.id, 'DELIVERED_HOLD_RETURN')}
                          className="px-4 py-2 bg-[#0F766E] hover:bg-teal-800 text-white font-bold text-xs rounded-xl shadow-2xs cursor-pointer"
                        >
                          ثبت تحویل فیزیکی به بیمار
                        </button>
                      )}

                      {currentOrder.status === 'DELIVERED_HOLD_RETURN' && (
                        <button
                          type="button"
                          onClick={() => onUpdateOrderStatus(currentOrder.id, 'COMPLETED_EDR')}
                          className="px-4 py-2 bg-[#0F766E] hover:bg-teal-800 text-white font-bold text-xs rounded-xl shadow-2xs cursor-pointer"
                        >
                          تکمیل نهایی و بستن پرونده نسخه
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )}

            </div>
          )}

        </div>
      )}

      {/* Printable Official POS Receipt (سند EDR) Modal */}
      <DeliveryDocumentModal
        order={docModalOrder}
        profile={profile}
        isOpen={isDocModalOpen}
        onClose={() => setIsDocModalOpen(false)}
        onStampDocument={handleStampDocument}
      />

    </div>
  );
};
