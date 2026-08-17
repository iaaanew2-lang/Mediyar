import React, { useState } from 'react';
import { 
  X, 
  CheckCircle2, 
  XCircle, 
  ShieldAlert, 
  FileText, 
  Building2, 
  User, 
  Calendar, 
  Receipt, 
  Info, 
  Ban, 
  Sparkles,
  LifeBuoy,
  Send,
  Link as LinkIcon
} from 'lucide-react';
import { ClaimRecord, SupportTicket } from '../../../types/insurance';
import { formatRial, formatToman, toFarsiDigits } from '../../../lib/insuranceFormatters';

interface ClaimDetailModalProps {
  claim: ClaimRecord | null;
  onClose: () => void;
  onApprove: (claimId: string, expertNotes: string) => void;
  onReject: (claimId: string, reason: string, expertNotes: string) => void;
  onAddTicket?: (ticket: SupportTicket) => void;
}

export const ClaimDetailModal: React.FC<ClaimDetailModalProps> = ({
  claim,
  onClose,
  onApprove,
  onReject,
  onAddTicket
}) => {
  if (!claim) return null;

  const [expertNotes, setExpertNotes] = useState(claim.expertNotes || '');
  const [showRejectInput, setShowRejectInput] = useState(false);
  const [selectedRejectReason, setSelectedRejectReason] = useState('عدم پوشش بیمه‌ای داروی درخواستی');
  const [customRejectReason, setCustomRejectReason] = useState('');

  // Ticket Modal / Form State
  const [showTicketForm, setShowTicketForm] = useState(false);
  const [ticketSubject, setTicketSubject] = useState(`پیگیری و لینک شناسه پرونده ${claim.id} (کد نسخه: ${claim.prescriptionRefCode})`);
  const [ticketMessage, setTicketMessage] = useState('');
  const [ticketSuccess, setTicketSuccess] = useState(false);

  const PREDEFINED_REJECTION_REASONS = [
    'عدم پوشش بیمه‌ای داروی درخواستی',
    'انقضای دفترچه / عدم استحقاق درمان بیمار در سامانه سپاس',
    'مغایرت اطلاعات نسخه الکترونیک با مدارک شناسایی بیمار',
    'تجاوز از سقف ریالی بیمه تکمیلی در بازه زمانی جاری',
    'عدم مطابقت کد IRC دارو با تاییدیه سازمان غذا و دارو'
  ];

  const handleApproveSubmit = () => {
    onApprove(claim.id, expertNotes);
  };

  const handleRejectSubmit = () => {
    const finalReason = selectedRejectReason === 'سایر موارد' ? customRejectReason : selectedRejectReason;
    if (!finalReason.trim()) return;
    onReject(claim.id, finalReason, expertNotes);
  };

  const handleCreateLinkedTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketMessage.trim() || !onAddTicket) return;

    const newTicket: SupportTicket = {
      id: `TCK-${Date.now().toString().slice(-4)}`,
      ticketNumber: `TK-${Math.floor(10000 + Math.random() * 90000)}`,
      category: 'ELECTRONIC_PRESCRIPTION_CODE',
      severity: 'HIGH',
      subject: ticketSubject,
      claimId: claim.id,
      status: 'NEW',
      createdAt: 'همین الان',
      updatedAt: 'همین الان',
      messages: [
        {
          id: `msg-${Date.now()}`,
          sender: 'EXPERT',
          senderName: 'کارشناس بیمه',
          text: ticketMessage,
          timestamp: 'همین الان'
        }
      ]
    };

    onAddTicket(newTicket);
    setTicketSuccess(true);
    setTimeout(() => {
      setTicketSuccess(false);
      setShowTicketForm(false);
      setTicketMessage('');
    }, 2000);
  };

  // Helper badge for Special Disease
  const getSpecialDiseaseBadge = () => {
    switch (claim.specialDisease) {
      case 'DIABETES_T2':
        return <span className="bg-amber-100 text-amber-900 border border-amber-300 px-2.5 py-1 rounded-lg text-xs font-bold">صندوق بیماران دیابت نوع ۲</span>;
      case 'CANCER':
        return <span className="bg-rose-100 text-rose-900 border border-rose-300 px-2.5 py-1 rounded-lg text-xs font-bold">صندوق بیماران سرطانی و صعب‌العلاج</span>;
      case 'MS':
        return <span className="bg-purple-100 text-purple-900 border border-purple-300 px-2.5 py-1 rounded-lg text-xs font-bold">صندوق بیماران ام‌اس</span>;
      case 'DIALYSIS':
        return <span className="bg-blue-100 text-blue-900 border border-blue-300 px-2.5 py-1 rounded-lg text-xs font-bold">صندوق بیماران کلیوی و دیالیز</span>;
      default:
        return <span className="bg-slate-100 text-slate-700 border border-slate-200 px-2.5 py-1 rounded-lg text-xs font-semibold">پوشش عادی بیمه درمان</span>;
    }
  };

  // Status Badge
  const getStatusBadge = () => {
    switch (claim.status) {
      case 'APPROVED':
        return (
          <div className="flex items-center gap-2 bg-emerald-100 text-emerald-900 border border-emerald-300 px-3 py-1.5 rounded-xl font-bold text-xs">
            <CheckCircle2 className="w-4 h-4 text-emerald-700" />
            <span>تأییدشده و دارای کد مجوز {claim.authorizationId}</span>
          </div>
        );
      case 'REJECTED':
        return (
          <div className="flex items-center gap-2 bg-rose-100 text-rose-900 border border-rose-300 px-3 py-1.5 rounded-xl font-bold text-xs">
            <XCircle className="w-4 h-4 text-rose-700" />
            <span>رد پرونده بیمه‌ای</span>
          </div>
        );
      case 'VOIDED':
        return (
          <div className="flex items-center gap-2 bg-slate-200 text-slate-800 border border-slate-300 px-3 py-1.5 rounded-xl font-bold text-xs">
            <Ban className="w-4 h-4 text-slate-600" />
            <span>باطل‌شده قبل از پرداخت</span>
          </div>
        );
      default:
        return (
          <div className="flex items-center gap-2 bg-blue-100 text-blue-900 border border-blue-300 px-3 py-1.5 rounded-xl font-bold text-xs">
            <FileText className="w-4 h-4 text-blue-700" />
            <span>نیازمند بررسی</span>
          </div>
        );
    }
  };

  return (
    <div id="claim-modal-backdrop" className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto dir-rtl font-['Vazirmatn']">
      <div id="claim-modal-container" className="bg-white w-full max-w-5xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Modal Header */}
        <div id="modal-header-bar" className="bg-slate-900 text-white p-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-teal-600 rounded-xl text-white">
              <Receipt className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-lg font-bold text-slate-100">
                  بررسی پرونده بیمه {claim.id}
                </h2>
                {getStatusBadge()}
              </div>
              <div className="text-xs text-teal-300 mt-1 flex items-center gap-4">
                <span>کد رهگیری نسخه الکترونیک: <strong className="text-white font-mono">{claim.prescriptionRefCode}</strong></span>
                <span>شماره سفارش: <strong className="text-white font-mono">{claim.orderId}</strong></span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="btn-open-ticket-form"
              onClick={() => setShowTicketForm(!showTicketForm)}
              className="px-3.5 py-2 bg-teal-600 hover:bg-teal-500 text-white rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 shadow-xs"
              title="ثبت تیکت و لینک خودکار شناسه پرونده"
            >
              <LifeBuoy className="w-4 h-4" />
              <span>ثبت تیکت پشتیبانی</span>
            </button>

            <button
              id="btn-close-modal"
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body Scrollable */}
        <div id="modal-body-content" className="p-6 overflow-y-auto space-y-6 flex-1 bg-slate-50/50">

          {/* Ticket Inline Form */}
          {showTicketForm && (
            <div className="bg-teal-50 border-2 border-teal-500 rounded-2xl p-5 space-y-3 shadow-md animate-fadeIn">
              <div className="flex items-center justify-between border-b border-teal-200 pb-2">
                <div className="flex items-center gap-2 text-teal-900 font-bold text-sm">
                  <LinkIcon className="w-5 h-5 text-teal-700" />
                  <span>ثبت تیکت پشتیبانی و اتصال خودکار شناسه پرونده {claim.id}</span>
                </div>
                <span className="text-xs bg-teal-200 text-teal-900 px-2.5 py-0.5 rounded-full font-mono font-bold">
                  شناسه لینک شده: {claim.id}
                </span>
              </div>

              {ticketSuccess ? (
                <div className="p-4 bg-emerald-100 border border-emerald-300 text-emerald-900 rounded-xl text-xs font-bold flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                  <span>تیکت با موفقیت ثبت شد و شناسه پرونده {claim.id} به آن لینک گردید!</span>
                </div>
              ) : (
                <form onSubmit={handleCreateLinkedTicket} className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">عنوان تیکت:</label>
                    <input
                      type="text"
                      value={ticketSubject}
                      onChange={(e) => setTicketSubject(e.target.value)}
                      className="w-full p-2.5 bg-white border border-teal-300 rounded-xl text-xs font-semibold text-slate-800 focus:outline-hidden"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">متن پیام پشتیبانی:</label>
                    <textarea
                      rows={3}
                      value={ticketMessage}
                      onChange={(e) => setTicketMessage(e.target.value)}
                      placeholder="متن درخواست یا مغایرت پرونده جهت اتصال به پشتیبانی سامانه را وارد کنید..."
                      className="w-full p-2.5 bg-white border border-teal-300 rounded-xl text-xs text-slate-800 focus:outline-hidden"
                      required
                    />
                  </div>
                  <div className="flex items-center justify-end gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setShowTicketForm(false)}
                      className="px-4 py-2 bg-slate-200 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-300 cursor-pointer"
                    >
                      انصراف
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 bg-teal-700 hover:bg-teal-800 text-white rounded-xl text-xs font-bold cursor-pointer flex items-center gap-1.5"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>ارسال تیکت و لینک پرونده</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
          
          {/* Voided Alert Banner */}
          {claim.status === 'VOIDED' && claim.voidReason && (
            <div id="voided-alert" className="p-4 bg-slate-100 border border-slate-300 rounded-2xl text-slate-800 flex items-start gap-3">
              <Ban className="w-6 h-6 text-slate-500 shrink-0 mt-0.5" />
              <div className="text-xs space-y-1">
                <div className="font-extrabold text-sm text-slate-900">پرونده ابطال شده است:</div>
                <div className="leading-relaxed">{claim.voidReason}</div>
              </div>
            </div>
          )}

          {/* Rejection Alert Banner */}
          {claim.status === 'REJECTED' && claim.rejectionReason && (
            <div id="rejection-alert" className="p-4 bg-rose-50 border border-rose-300 rounded-2xl text-rose-950 flex items-start gap-3">
              <XCircle className="w-6 h-6 text-rose-600 shrink-0 mt-0.5" />
              <div className="text-xs space-y-1">
                <div className="font-extrabold text-sm text-rose-900">علت رد درخواست بیمه:</div>
                <div className="leading-relaxed font-semibold">{claim.rejectionReason}</div>
              </div>
            </div>
          )}

          {/* Patient & Pharmacy Overview Cards */}
          <div id="claim-overview-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Card 1: Patient Details */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-2">
              <div className="text-xs text-slate-500 font-medium flex items-center gap-1.5">
                <User className="w-4 h-4 text-teal-600" />
                <span>مشخصات بیمار</span>
              </div>
              <div className="font-bold text-slate-900 text-sm">{claim.patientName}</div>
              <div className="text-xs text-slate-600 font-mono">کد ملی: {toFarsiDigits(claim.patientNationalId)}</div>
              <div className="pt-1">{getSpecialDiseaseBadge()}</div>
            </div>

            {/* Card 2: Insurance Policy */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-2">
              <div className="text-xs text-slate-500 font-medium flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-teal-600" />
                <span>سازمان‌های بیمه‌گر</span>
              </div>
              <div className="font-bold text-slate-800 text-xs">پایه: <span className="text-teal-700">{claim.organizationName}</span></div>
              <div className="font-bold text-slate-800 text-xs">تکمیلی: <span className="text-blue-700">{claim.supplementaryInsuranceName}</span></div>
              <div className="text-xs text-slate-500 font-mono">شماره بیمه‌نامه: {claim.policyNumber}</div>
            </div>

            {/* Card 3: Pharmacy Info */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-2">
              <div className="text-xs text-slate-500 font-medium flex items-center gap-1.5">
                <Building2 className="w-4 h-4 text-teal-600" />
                <span>داروخانه صادرکننده</span>
              </div>
              <div className="font-bold text-slate-900 text-xs">{claim.pharmacyName}</div>
              <div className="text-xs text-slate-500 font-mono">کد داروخانه: {claim.pharmacyCode}</div>
              <div className="text-[11px] text-slate-400">تایید نهایی نسخه سپاس</div>
            </div>

            {/* Card 4: Date & Time */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-2">
              <div className="text-xs text-slate-500 font-medium flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-teal-600" />
                <span>تاریخ و زمان ثبت</span>
              </div>
              <div className="font-bold text-slate-800 text-xs font-mono">{claim.createdAt}</div>
              <div className="text-[11px] text-teal-700 font-semibold bg-teal-50 px-2 py-0.5 rounded-sm inline-block">
                ارزیابی آنی نسخه آنلاین
              </div>
            </div>
          </div>

          {/* Simplified Drug Breakdown Table */}
          <div id="simplified-drug-section" className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Receipt className="w-5 h-5 text-teal-400" />
                <h3 className="font-bold text-sm text-slate-100">
                  اقلام دارویی و سهم تعهدات بیمه‌گر
                </h3>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table id="drug-breakdown-table" className="w-full text-right border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                    <th className="p-3">#</th>
                    <th className="p-3">نام و مشخصات دارو</th>
                    <th className="p-3">تعداد/واحد</th>
                    <th className="p-3">قیمت مصوب کل (ریال)</th>
                    <th className="p-3 bg-teal-50/80 text-teal-900">سهم بیمه پایه</th>
                    <th className="p-3 bg-blue-50/80 text-blue-900">سهم بیمه تکمیلی</th>
                    <th className="p-3 bg-purple-50/80 text-purple-900">سهم پرداختی بیمار</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {claim.items.map((item, idx) => (
                    <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="p-3 font-semibold text-slate-500">{toFarsiDigits(idx + 1)}</td>
                      <td className="p-3">
                        <div className="font-bold text-slate-900">{item.genericName}</div>
                        <div className="text-[10px] text-slate-400 font-mono mt-0.5">کد IRC: {item.drugCode}</div>
                        {item.notes && (
                          <div className="text-[10px] text-teal-700 font-medium mt-1 bg-teal-50 px-2 py-0.5 rounded-sm">
                            {item.notes}
                          </div>
                        )}
                      </td>
                      <td className="p-3 font-bold text-slate-800">
                        {toFarsiDigits(item.prescribedQuantity)} {item.unit}
                      </td>
                      <td className="p-3 font-bold text-slate-800 font-mono">
                        {formatRial(item.officialBasePrice)}
                      </td>
                      <td className="p-3 font-extrabold text-teal-800 bg-teal-50/40 font-mono">
                        {formatRial(item.baseInsuranceShare)}
                      </td>
                      <td className="p-3 font-extrabold text-blue-800 bg-blue-50/40 font-mono">
                        {formatRial(item.supplementaryInsuranceShare)}
                      </td>
                      <td className="p-3 font-extrabold text-purple-900 bg-purple-50/40 font-mono">
                        {formatRial(item.netPatientShare)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-3 bg-slate-50 border-t border-slate-200 text-[11px] text-slate-600 flex items-center gap-2">
              <Info className="w-4 h-4 text-teal-600 shrink-0" />
              <span>
                صورت‌حساب اقلام دارویی نسخه الکترونیک بر اساس استعلام آنلاین سازمان غذا و دارو و تعهدات بیمه‌گر پایه و تکمیلی.
              </span>
            </div>
          </div>

          {/* Real-time Totals Financial Summary Grid */}
          <div id="totals-financial-card" className="bg-gradient-to-br from-slate-900 to-teal-950 text-white rounded-2xl p-5 shadow-lg border border-slate-800">
            <h4 className="text-xs font-bold text-teal-300 uppercase tracking-wider mb-3 pb-2 border-b border-slate-800 flex items-center justify-between">
              <span>خلاصه صورت‌حساب پرداختی و تعهدات سازمان</span>
              <span className="text-[10px] text-slate-300 font-normal">مبالغ به ریال و معادل تومان</span>
            </h4>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                <div className="text-[11px] text-slate-400 mb-1">جمع کل اقلام</div>
                <div className="text-sm font-extrabold text-white font-mono">{formatRial(claim.totalGrossPrice)}</div>
                <div className="text-[10px] text-teal-400 mt-0.5">{formatToman(claim.totalGrossPrice)}</div>
              </div>

              <div className="p-3 bg-teal-500/10 rounded-xl border border-teal-500/20">
                <div className="text-[11px] text-teal-300 mb-1">تعهد بیمه پایه</div>
                <div className="text-sm font-extrabold text-teal-200 font-mono">{formatRial(claim.totalBaseShare)}</div>
                <div className="text-[10px] text-teal-300 mt-0.5">{formatToman(claim.totalBaseShare)}</div>
              </div>

              <div className="p-3 bg-blue-500/10 rounded-xl border border-blue-500/20">
                <div className="text-[11px] text-blue-300 mb-1">تعهد بیمه تکمیلی</div>
                <div className="text-sm font-extrabold text-blue-200 font-mono">{formatRial(claim.totalSupplementaryShare)}</div>
                <div className="text-[10px] text-blue-300 mt-0.5">{formatToman(claim.totalSupplementaryShare)}</div>
              </div>

              <div className="p-3 bg-rose-500/10 rounded-xl border border-rose-500/20">
                <div className="text-[11px] text-rose-300 mb-1">سهم نهایی بیمار</div>
                <div className="text-sm font-extrabold text-rose-200 font-mono">{formatRial(claim.totalPatientShare)}</div>
                <div className="text-[10px] text-rose-300 mt-0.5">{formatToman(claim.totalPatientShare)}</div>
              </div>
            </div>
          </div>

          {/* Expert Notes Box */}
          <div id="expert-notes-section" className="bg-white p-4 rounded-xl border border-slate-200 space-y-2">
            <label id="lbl-expert-notes" className="block text-xs font-bold text-slate-800">
              یادداشت و ملاحظات کارشناسی (ثبت در سوابق پرونده)
            </label>
            <textarea
              id="txt-expert-notes"
              rows={2}
              value={expertNotes}
              onChange={(e) => setExpertNotes(e.target.value)}
              placeholder="توضیحات تکمیلی یا دلایل ارزیابی خاص را جهت استنادهای بعدی وارد کنید..."
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-hidden focus:border-teal-600 focus:bg-white transition-all"
            />
          </div>

          {/* Mandatory Rejection Reason Selection Modal View */}
          {showRejectInput && (
            <div id="rejection-reason-box" className="bg-rose-50 border-2 border-rose-300 rounded-2xl p-5 space-y-4 animate-fadeIn">
              <div className="flex items-center gap-2 text-rose-900 font-bold text-sm border-b border-rose-200 pb-2">
                <ShieldAlert className="w-5 h-5 text-rose-600" />
                <span>ثبت الزامی علت رد درخواست بیمه</span>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-semibold text-slate-700">
                  انتخاب علت رد پرونده از فهرست استاندارد:
                </label>
                <select
                  id="select-rejection-reason"
                  value={selectedRejectReason}
                  onChange={(e) => setSelectedRejectReason(e.target.value)}
                  className="w-full p-2.5 bg-white border border-rose-300 rounded-xl text-xs font-semibold text-slate-800 focus:outline-hidden focus:border-rose-600 cursor-pointer"
                >
                  {PREDEFINED_REJECTION_REASONS.map((r) => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                  <option value="سایر موارد">سایر موارد (توضیح دستی)</option>
                </select>
              </div>

              {selectedRejectReason === 'سایر موارد' && (
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-700">شرح علت رد:</label>
                  <input
                    id="input-custom-rejection-reason"
                    type="text"
                    value={customRejectReason}
                    onChange={(e) => setCustomRejectReason(e.target.value)}
                    placeholder="دلیل دقیق عدم تایید را وارد کنید..."
                    className="w-full p-2.5 bg-white border border-rose-300 rounded-xl text-xs text-slate-800 focus:outline-hidden"
                  />
                </div>
              )}

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  id="btn-cancel-rejection"
                  onClick={() => setShowRejectInput(false)}
                  className="px-4 py-2 bg-slate-200 text-slate-700 hover:bg-slate-300 rounded-xl text-xs font-bold transition-colors cursor-pointer"
                >
                  انصراف
                </button>
                <button
                  id="btn-confirm-rejection"
                  onClick={handleRejectSubmit}
                  className="px-5 py-2 bg-rose-700 hover:bg-rose-800 text-white rounded-xl text-xs font-bold shadow-md shadow-rose-900/20 transition-all cursor-pointer flex items-center gap-2"
                >
                  <XCircle className="w-4 h-4" />
                  <span>تایید قطعی رد درخواست</span>
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer Actions */}
        <div id="modal-footer-actions" className="bg-white p-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="text-xs text-slate-500 font-medium flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-teal-600" />
            <span>سامانه ارزیابی اسناد دارویی مدیار</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              id="btn-modal-close-action"
              onClick={onClose}
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors cursor-pointer"
            >
              بستن
            </button>

            {claim.status !== 'APPROVED' && claim.status !== 'REJECTED' && claim.status !== 'VOIDED' && !showRejectInput && (
              <>
                <button
                  id="btn-trigger-reject"
                  onClick={() => setShowRejectInput(true)}
                  className="px-4 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <XCircle className="w-4 h-4" />
                  <span>رد درخواست بیمه</span>
                </button>

                <button
                  id="btn-approve-claim"
                  onClick={handleApproveSubmit}
                  className="px-6 py-2.5 bg-[#0F766E] hover:bg-[#0D6B63] text-white rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>تأیید و صدور مجوز پرداخت بیمه</span>
                </button>
              </>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
