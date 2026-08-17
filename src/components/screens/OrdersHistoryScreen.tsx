import React, { useState } from 'react';
import { 
  History, RotateCcw, AlertTriangle, Upload, CheckCircle2, 
  XCircle, Clock, ChevronLeft, FileText, ArrowLeft, Image, X 
} from 'lucide-react';
import { OrderRecord, MainTab } from '../../types';

interface OrdersHistoryScreenProps {
  orders: OrderRecord[];
  onCancelOrder: (orderId: string) => void;
  onSubmitReturnRequest: (orderId: string, reason: string, notes: string) => void;
  onNavigateTab: (tab: MainTab) => void;
}

export const OrdersHistoryScreen: React.FC<OrdersHistoryScreenProps> = ({
  orders,
  onCancelOrder,
  onSubmitReturnRequest,
  onNavigateTab,
}) => {
  const [activeTab, setActiveTab] = useState<'active' | 'completed' | 'cancelled'>('active');
  const [selectedOrderForReturn, setSelectedOrderForReturn] = useState<OrderRecord | null>(null);
  const [returnReason, setReturnReason] = useState('Seal Damaged');
  const [returnNotes, setReturnNotes] = useState('');
  const [isPhotoUploaded, setIsPhotoUploaded] = useState(false);

  const filteredOrders = orders.filter((o) => {
    if (activeTab === 'active') return o.status !== 'DELIVERED' && o.status !== 'CANCELLED';
    if (activeTab === 'completed') return o.status === 'DELIVERED';
    return o.status === 'CANCELLED' || o.status === 'CANCELLATION_REQUESTED';
  });

  const handleReturnSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrderForReturn) return;
    onSubmitReturnRequest(selectedOrderForReturn.id, returnReason, returnNotes);
    alert('درخواست مرجوعی شما ثبت گردید و جهت بررسی به واحد پشتیبانی ارسال شد.');
    setSelectedOrderForReturn(null);
    setReturnNotes('');
    setIsPhotoUploaded(false);
  };

  return (
    <div id="orders-history-screen" className="space-y-4 text-right">
      {/* Screen Header */}
      <div>
        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
          <History className="w-5 h-5 text-[#0F766E]" />
          تاریخچه سفارشات و مرجوعی
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          مدیریت سفارشات فعال، سوابق تحویل‌شده و ثبت درخواست مرجوعی تا ۳ ساعت پس از تحویل
        </p>
      </div>

      {/* Tabs */}
      <div className="flex bg-slate-100 p-1 rounded-2xl border border-slate-200">
        {[
          { key: 'active', label: 'سفارشات جاری' },
          { key: 'completed', label: 'تحویل شده' },
          { key: 'cancelled', label: 'لغوشده / مرجوعی' },
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveTab(tab.key as any)}
            className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
              activeTab === tab.key
                ? 'bg-[#0F766E] text-white shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Orders List */}
      <div className="space-y-3">
        {filteredOrders.length === 0 ? (
          <div className="text-center py-10 bg-slate-50 rounded-2xl border border-slate-200 p-6 space-y-2">
            <Clock className="w-8 h-8 text-slate-300 mx-auto" />
            <p className="text-xs font-bold text-slate-600">هیچ سفارشی در این بخش یافت نشد.</p>
          </div>
        ) : (
          filteredOrders.map((order) => (
            <div
              key={order.id}
              className="p-4 bg-white border border-slate-200 rounded-2xl space-y-3 shadow-2xs hover:border-slate-300 transition-all"
            >
              {/* Top Order Meta */}
              <div className="flex items-center justify-between text-xs border-b border-slate-100 pb-2">
                <span className="font-mono font-bold text-slate-800">کد: {order.id}</span>
                <span className="text-slate-400">{order.date}</span>
              </div>

              {/* Doctor & Pharmacy */}
              <div>
                <h4 className="text-sm font-extrabold text-slate-900">{order.doctorName}</h4>
                <p className="text-xs text-slate-500 mt-0.5">{order.pharmacyName}</p>
              </div>

              {/* Price & Items Summary */}
              <div className="flex items-center justify-between text-xs bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                <span className="text-slate-600">{order.items.length} قلم دارو</span>
                <span className="font-mono font-bold text-[#0F766E]">
                  پرداختی: {order.patientOutofPocket.toLocaleString('fa-IR')} تومان
                </span>
              </div>

              {/* Status Specific Action Buttons */}
              <div className="flex items-center gap-2 pt-1">
                {order.status === 'DELIVERED' && (
                  <button
                    type="button"
                    onClick={() => setSelectedOrderForReturn(order)}
                    className="flex-1 py-2 px-3 bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 rounded-xl text-xs font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5 text-amber-700" />
                    <span>درخواست مرجوعی (تا ۳ ساعت)</span>
                  </button>
                )}

                {order.status !== 'DELIVERED' && order.status !== 'CANCELLED' && (
                  <>
                    <button
                      type="button"
                      onClick={() => onNavigateTab('order-tracking')}
                      className="flex-1 py-2 px-3 bg-[#0F766E] text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Clock className="w-3.5 h-3.5 text-white" />
                      <span>پیگیری زنده</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onCancelOrder(order.id)}
                      className="py-2 px-3 bg-red-50 hover:bg-red-100 border border-red-200 text-[#E11D48] rounded-xl text-xs font-bold transition-colors cursor-pointer"
                    >
                      لغو سفارش
                    </button>
                  </>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Return Request Modal */}
      {selectedOrderForReturn && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full space-y-4 shadow-2xl border border-slate-100 text-right animate-in fade-in duration-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                <RotateCcw className="w-5 h-5 text-amber-700" />
                ثبت درخواست مرجوعی سفارش {selectedOrderForReturn.id}
              </h3>
              <button
                type="button"
                onClick={() => setSelectedOrderForReturn(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleReturnSubmit} className="space-y-3">
              {/* Reason */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700">علت درخواست مرجوعی:</label>
                <select
                  value={returnReason}
                  onChange={(e) => setReturnReason(e.target.value)}
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-800 outline-none focus:border-[#0F766E]"
                >
                  <option value="Seal Damaged">پلمپ / بسته آسیب‌دیده است (Damaged Seal)</option>
                  <option value="Wrong Item">داروی اشتباه ارسال شده است (Wrong Item)</option>
                  <option value="Discrepancy">مغایرت در دوز یا تعداد (Discrepancy)</option>
                </select>
              </div>

              {/* Photo Upload Mock */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700">تصویر اقلام دریافتی:</label>
                <div
                  onClick={() => setIsPhotoUploaded(!isPhotoUploaded)}
                  className={`p-4 rounded-2xl border-2 border-dashed text-center transition-all cursor-pointer ${
                    isPhotoUploaded
                      ? 'bg-teal-50 border-[#0F766E] text-[#0F766E]'
                      : 'bg-slate-50 border-slate-300 text-slate-500 hover:bg-slate-100'
                  }`}
                >
                  {isPhotoUploaded ? (
                    <div className="flex items-center justify-center gap-2 text-xs font-bold">
                      <CheckCircle2 className="w-5 h-5 text-[#0F766E]" />
                      <span>تصویر با موفقیت بارگذاری شد</span>
                    </div>
                  ) : (
                    <div className="space-y-1">
                      <Upload className="w-6 h-6 text-slate-400 mx-auto" />
                      <p className="text-xs font-bold text-slate-700">بارگذاری تصویر پلمپ دارویی</p>
                      <p className="text-[10px] text-slate-400">فرمت JPG یا PNG تا حداکثر ۵ مگابایت</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Notes */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700">توضیحات تکمیلی بیمار:</label>
                <textarea
                  rows={3}
                  value={returnNotes}
                  onChange={(e) => setReturnNotes(e.target.value)}
                  placeholder="علت دقیق درخواست را شرح دهید..."
                  className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-xs outline-none focus:border-[#0F766E]"
                />
              </div>

              {/* CTAs */}
              <div className="flex gap-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 py-3 bg-[#0F766E] text-white font-bold rounded-xl shadow-md hover:bg-[#115E59] text-xs cursor-pointer"
                >
                  ارسال درخواست مرجوعی
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedOrderForReturn(null)}
                  className="px-4 py-3 bg-slate-100 text-slate-600 font-bold rounded-xl text-xs cursor-pointer hover:bg-slate-200"
                >
                  انصراف
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
