import React from 'react';
import {
  FileText,
  Clock,
  AlertTriangle,
  Send,
  Snowflake,
  ShieldCheck,
  MapPin
} from 'lucide-react';
import { PrescriptionOrder, OrderStatus } from '@/src/types/pharmacy';

interface NewRequestsModuleProps {
  orders: PrescriptionOrder[];
  onSelectOrderForReview: (order: PrescriptionOrder) => void;
  onUpdateOrderStatus?: (orderId: string, newStatus: OrderStatus) => void;
  onTriggerReroute?: (orderId: string) => void;
  isPharmacyOpen: boolean;
}

export const NewRequestsModule: React.FC<NewRequestsModuleProps> = ({
  orders,
  onSelectOrderForReview,
  isPharmacyOpen
}) => {
  // Filter incoming pending orders and quoted orders
  const pendingOrders = orders.filter((o) => o.status === 'PENDING_REVIEW');
  const quotedOrders = orders.filter(
    (o) => o.status === 'QUOTED' || o.status === 'SUBSTITUTION_PENDING'
  );

  const formatTimer = (totalSeconds?: number) => {
    if (!totalSeconds) return '۰۰:۰۰';
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '۰')}:${secs.toString().padStart(2, '۰')}`;
  };

  return (
    <div className="space-y-6 dir-rtl text-right font-['Vazirmatn',sans-serif]">
      
      {/* 1. HEADER BANNER */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="text-base font-extrabold text-slate-900">
              درخواست‌های ورودی جهت اعلام موجودی
            </h2>
            <span className="px-2.5 py-0.5 rounded-full bg-teal-50 text-[#0F766E] font-extrabold text-xs border border-teal-200">
              {pendingOrders.length} درخواست جدید
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            بررسی سریع نسخه‌های تجویزی پزشک و اعلام موجودی داروخانه بر اساس نرخ‌های مصوب رسمی.
          </p>
        </div>

        {!isPharmacyOpen && (
          <div className="px-4 py-2 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl text-xs font-bold flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>داروخانه در وضعیت «بسته» قرار دارد. درخواست جدید وارد صف نمی‌شود.</span>
          </div>
        )}
      </div>

      {/* 2. PENDING REQUESTS QUEUE */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-extrabold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-teal-700" />
            <span>صف نسخه‌های جدید (نیازمند بررسی موجودی اقلام)</span>
          </h3>
        </div>

        {pendingOrders.length === 0 ? (
          <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center space-y-3 shadow-2xs">
            <div className="w-12 h-12 bg-slate-100 text-slate-400 rounded-2xl flex items-center justify-center mx-auto">
              <FileText className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-sm text-slate-800">هیچ درخواست نسخه‌ای در صف انتظار نیست</h4>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              به محض ثبت نسخه الکترونیک توسط بیمار در محدوده تحت پوشش، سفارش به همراه تایمر پاسخگویی در این صف قرار می‌گیرد.
            </p>
          </div>
        ) : (
          <div className="space-y-3.5">
            {pendingOrders.map((order) => (
              <div
                key={order.id}
                className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs hover:border-slate-300 transition-all space-y-3.5"
              >
                {/* Card Top: Prescription ID, Region, Badges, Timer */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-extrabold text-sm text-slate-900 font-mono tracking-tight">
                      شناسه نسخه: {order.prescriptionCode}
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
                    <span className="text-xs text-slate-500 flex items-center gap-1 mr-2">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      محدوده تحویل: {order.patientRegion}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {order.remainingSeconds > 0 && (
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
                  </div>
                </div>

                {/* Line Items: Drug Generic Name, Dosage, Count, Pre-fetched Official Unit Price */}
                <div className="space-y-1.5">
                  <div className="text-[11px] font-bold text-slate-500">
                    اقلام نسخه ({order.items.length} قلم):
                  </div>
                  <div className="divide-y divide-slate-100 bg-slate-50/70 rounded-xl p-2.5 border border-slate-100">
                    {order.items.map((item) => (
                      <div
                        key={item.id}
                        className="py-2 flex flex-wrap items-center justify-between gap-2 text-xs"
                      >
                        <div className="flex items-center gap-2">
                          <span className="font-extrabold text-slate-900">{item.nameFa}</span>
                          <span className="text-slate-500 text-[11px]">
                            (نام ژنریک: {item.genericName})
                          </span>
                          {item.dosage && (
                            <span className="text-slate-600 font-mono text-[11px]">
                              [{item.dosage}]
                            </span>
                          )}
                          {item.requiresColdChain && (
                            <span className="text-[10px] text-sky-800 bg-sky-100 px-1.5 py-0.5 rounded border border-sky-200 font-bold">
                              یخچالی
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="text-slate-700 font-mono font-bold text-xs bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                            تعداد: {item.quantity} {item.unit || 'عدد'}
                          </span>
                          <span className="text-slate-900 font-mono font-bold text-xs bg-white px-2 py-0.5 rounded border border-slate-200">
                            مبلغ مصوب واحد: {item.approvedUnitPrice.toLocaleString('fa-IR')} تومان
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Primary Action Button (Deep Teal #0F766E) */}
                <div className="pt-2 flex items-center justify-end border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onSelectOrderForReview(order)}
                    className="px-5 py-2.5 bg-[#0F766E] hover:bg-teal-800 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>بررسی و اعلام موجودی</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 3. PREVIOUSLY QUOTED SECTION (Awaiting Patient Online Payment) */}
      {quotedOrders.length > 0 && (
        <div className="pt-6 border-t border-slate-200 space-y-4">
          <h3 className="text-xs font-extrabold text-slate-700 uppercase tracking-wider">
            درخواست‌های پاسخ داده‌شده (در انتظار پرداخت و تأیید نهایی بیمار)
          </h3>

          <div className="space-y-3">
            {quotedOrders.map((order) => (
              <div
                key={order.id}
                className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-xs text-slate-900 font-mono">
                      شناسه نسخه: {order.prescriptionCode}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-900 font-bold text-[11px] border border-sky-200">
                      رزرو موقت داروخانه
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold flex items-center gap-1.5 bg-sky-50 text-sky-900 border border-sky-200 dir-ltr">
                      <Clock className="w-3.5 h-3.5 text-sky-700" />
                      <span>{formatTimer(order.softHoldRemainingSeconds || 840)} مانده از رزرو</span>
                    </div>
                  </div>
                </div>

                <div className="text-xs text-slate-600">
                  اقلام: {order.items.map((i) => i.nameFa).join('، ')}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
