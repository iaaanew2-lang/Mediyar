import React, { useState } from 'react';
import { 
  LifeBuoy, 
  Send, 
  PlusCircle, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  MessageSquare, 
  User, 
  ShieldCheck,
  Paperclip
} from 'lucide-react';
import { SupportTicket, ExpertUser } from '../../../types/insurance';
import { toFarsiDigits } from '../../../lib/insuranceFormatters';

interface SupportTicketsViewProps {
  tickets: SupportTicket[];
  currentExpert: ExpertUser;
  onAddTicket: (ticket: SupportTicket) => void;
  onAddMessage: (ticketId: string, text: string) => void;
  initialClaimId?: string;
}

export const SupportTicketsView: React.FC<SupportTicketsViewProps> = ({
  tickets,
  currentExpert,
  onAddTicket,
  onAddMessage,
  initialClaimId = '',
}) => {
  const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(
    tickets.length > 0 ? tickets[0] : null
  );

  const [showNewTicketForm, setShowNewTicketForm] = useState(!!initialClaimId);
  const [newSubject, setNewSubject] = useState(initialClaimId ? `اعلام مغایرت پرونده ${initialClaimId}` : '');
  const [newCategory, setNewCategory] = useState<SupportTicket['category']>('ELECTRONIC_PRESCRIPTION_CODE');
  const [newSeverity, setNewSeverity] = useState<SupportTicket['severity']>('HIGH');
  const [newClaimId, setNewClaimId] = useState(initialClaimId);
  const [newMessageText, setNewMessageText] = useState('');

  const [chatReplyText, setChatReplyText] = useState('');

  const handleCreateTicketSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubject.trim() || !newMessageText.trim()) return;

    const newTicket: SupportTicket = {
      id: `TCK-${Math.floor(100 + Math.random() * 900)}`,
      ticketNumber: `TK-${Math.floor(88000 + Math.random() * 999)}`,
      category: newCategory,
      severity: newSeverity,
      subject: newSubject,
      claimId: newClaimId || undefined,
      status: 'NEW',
      createdAt: '۱۴۰۵/۰۵/۱۸ - همین الان',
      updatedAt: '۱۴۰۵/۰۵/۱۸ - همین الان',
      messages: [
        {
          id: `msg-${Date.now()}`,
          sender: 'EXPERT',
          senderName: `${currentExpert.fullName} (${currentExpert.organization})`,
          text: newMessageText,
          timestamp: 'همین الان'
        }
      ]
    };

    onAddTicket(newTicket);
    setSelectedTicket(newTicket);
    setShowNewTicketForm(false);
    setNewSubject('');
    setNewMessageText('');
    setNewClaimId('');
  };

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTicket || !chatReplyText.trim()) return;

    onAddMessage(selectedTicket.id, chatReplyText);
    setChatReplyText('');
  };

  const getCategoryLabel = (category: SupportTicket['category']) => {
    switch (category) {
      case 'PRICING_DISCREPANCY':
        return 'مغایرت قیمت دارو در سامانه';
      case 'ELECTRONIC_PRESCRIPTION_CODE':
        return 'کد مدرک / رهگیری نسخه الکترونیک';
      case 'SUPPLEMENTARY_LIMIT':
        return 'سقف تعهد بیمه تکمیلی';
      case 'SPECIAL_DISEASE_COVERAGE':
        return 'پوشش صندوق بیماران خاص';
      default:
        return 'استعلام فنی و عمومی';
    }
  };

  return (
    <div id="support-tickets-wrapper" className="space-y-6 dir-rtl font-['Vazirmatn']">
      
      {/* Page Header */}
      <div className="bg-white p-5 rounded-xl border border-[#E2E8F0] shadow-xs flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-[#1E293B] flex items-center gap-2">
            <LifeBuoy className="w-5 h-5 text-[#0F766E]" />
            <span>پشتیبانی فنی و اعلام مغایرت اسناد بیمه‌ای</span>
          </h1>
          <p className="text-xs text-[#64748B] mt-1">
            ارسال تیکت مستقیم به دفتر ارزیابی و بهداشت درمان جهت اصلاح کد دارو، استعلام قیمت یا رفع مشکلات نسخه سپاس
          </p>
        </div>

        <button
          id="btn-open-new-ticket"
          onClick={() => setShowNewTicketForm(!showNewTicketForm)}
          className="px-4 py-2.5 bg-[#0F766E] hover:bg-[#0D6B63] text-white rounded-lg text-xs font-bold transition-all flex items-center gap-2 cursor-pointer"
        >
          <PlusCircle className="w-4 h-4" />
          <span>ثبت تیکت اعلام مغایرت جدید</span>
        </button>
      </div>

      {/* New Ticket Form Modal/Drawer */}
      {showNewTicketForm && (
        <div id="new-ticket-form-card" className="bg-white p-6 rounded-xl border border-[#0F766E] shadow-xs space-y-4 animate-fadeIn">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
            <h3 className="font-bold text-[#1E293B] text-sm flex items-center gap-2">
              <LifeBuoy className="w-4 h-4 text-[#0F766E]" />
              <span>فرم ثبت تیکت اعلام مغایرت جدید به پشتیبانی ارشد</span>
            </h3>
            <button
              id="btn-close-ticket-form"
              onClick={() => setShowNewTicketForm(false)}
              className="text-xs font-bold text-[#64748B] hover:text-[#1E293B] cursor-pointer"
            >
              انصراف
            </button>
          </div>

          <form onSubmit={handleCreateTicketSubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block font-bold text-[#1E293B] mb-1">دسته‌بندی موضوع:</label>
                <select
                  id="select-ticket-category"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as SupportTicket['category'])}
                  className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-slate-800 focus:outline-hidden font-semibold cursor-pointer"
                >
                  <option value="PRICING_DISCREPANCY">مغایرت قیمت دارو در سامانه</option>
                  <option value="ELECTRONIC_PRESCRIPTION_CODE">کد مدرک / رهگیری نسخه الکترونیک</option>
                  <option value="SPECIAL_DISEASE_COVERAGE">درخواست اصلاح سقف تعهد بیماران خاص</option>
                  <option value="SUPPLEMENTARY_LIMIT">سقف بیمه تکمیلی</option>
                  <option value="OTHER">سایر موارد</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-[#1E293B] mb-1">درجه اهمیت:</label>
                <select
                  id="select-ticket-severity"
                  value={newSeverity}
                  onChange={(e) => setNewSeverity(e.target.value as SupportTicket['severity'])}
                  className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-slate-800 focus:outline-hidden font-semibold cursor-pointer"
                >
                  <option value="NORMAL">عادی</option>
                  <option value="HIGH">مهم</option>
                  <option value="CRITICAL">بحرانی / نیازمند اقدام آنی</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-[#1E293B] mb-1">شناسه پرونده مربوطه (اختیاری):</label>
                <input
                  id="input-ticket-claim-id"
                  type="text"
                  value={newClaimId}
                  onChange={(e) => setNewClaimId(e.target.value)}
                  placeholder="مثال: CLM-2026-8841"
                  className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-slate-800 focus:outline-hidden font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-[#1E293B] mb-1">عنوان تیکت / موضوع مغایرت:</label>
              <input
                id="input-ticket-subject"
                type="text"
                required
                value={newSubject}
                onChange={(e) => setNewSubject(e.target.value)}
                placeholder="خلاصه‌ای از موضوع را وارد نمایید..."
                className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-slate-800 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block font-bold text-[#1E293B] mb-1">شرح کامل پیام:</label>
              <textarea
                id="txt-ticket-message"
                rows={3}
                required
                value={newMessageText}
                onChange={(e) => setNewMessageText(e.target.value)}
                placeholder="توضیحات دقیق و شماره بخشنامه مربوطه را جهت بررسی پشتیبانی وارد کنید..."
                className="w-full p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-slate-800 focus:outline-hidden"
              />
            </div>

            <div className="flex justify-end pt-2">
              <button
                id="btn-submit-ticket"
                type="submit"
                className="px-6 py-2.5 bg-[#0F766E] hover:bg-[#0D6B63] text-white font-bold rounded-lg transition-all cursor-pointer flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>ثبت و ارسال تیکت</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Main Grid: Ticket List + Message Conversation Thread */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Ticket List Column */}
        <div className="lg:col-span-5 bg-white rounded-xl border border-[#E2E8F0] shadow-xs overflow-hidden flex flex-col">
          <div className="p-4 bg-[#F8FAFC] text-[#64748B] font-bold text-xs flex items-center justify-between border-b border-[#E2E8F0] uppercase">
            <span>فهرست تیکت‌های پشتیبانی ({toFarsiDigits(tickets.length)})</span>
            <span className="text-[10px] text-[#0F766E] font-normal">بررسی آنلاین پشتیبانی</span>
          </div>

          <div className="divide-y divide-[#E2E8F0] overflow-y-auto max-h-[600px]">
            {tickets.map((ticket) => {
              const isSelected = selectedTicket?.id === ticket.id;
              return (
                <div
                  key={ticket.id}
                  id={`ticket-item-${ticket.id}`}
                  onClick={() => setSelectedTicket(ticket)}
                  className={`p-4 cursor-pointer transition-colors space-y-2 ${
                    isSelected ? 'bg-teal-50/80 border-r-4 border-[#0F766E]' : 'hover:bg-slate-50/80'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-bold text-slate-900">{ticket.ticketNumber}</span>
                    <span className="text-[10px] text-slate-400 font-mono">{ticket.createdAt}</span>
                  </div>

                  <div className="font-bold text-slate-800 text-xs line-clamp-1">{ticket.subject}</div>

                  <div className="flex items-center justify-between text-[11px] pt-1">
                    <span className="text-[#0F766E] font-semibold">{getCategoryLabel(ticket.category)}</span>
                    <span className="bg-amber-50 text-amber-800 border border-amber-200 px-2 py-0.5 rounded-md font-bold text-[10px]">
                      {ticket.status === 'IN_PROGRESS' ? 'در حال بررسی' : 'پاسخ داده‌شده'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Message Thread Column */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-[#E2E8F0] shadow-xs flex flex-col min-h-[500px]">
          {selectedTicket ? (
            <>
              {/* Thread Header */}
              <div className="p-4 bg-[#F8FAFC] border-b border-[#E2E8F0] flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-[#0F766E] text-xs">{selectedTicket.ticketNumber}</span>
                    <span className="text-xs text-slate-400">|</span>
                    <span className="font-bold text-slate-800 text-xs">{selectedTicket.subject}</span>
                  </div>
                  <div className="text-[11px] text-[#64748B] mt-1">
                    دسته‌بندی: {getCategoryLabel(selectedTicket.category)}
                    {selectedTicket.claimId && <span className="mr-3 font-mono">پرونده: {selectedTicket.claimId}</span>}
                  </div>
                </div>

                <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-1 rounded-lg text-xs font-bold">
                  فعال
                </span>
              </div>

              {/* Messages Body */}
              <div id="chat-messages-container" className="p-5 flex-1 overflow-y-auto space-y-4 bg-[#F8FAFC]/50">
                {(selectedTicket?.messages || []).map((msg) => {
                  const isExpert = msg.sender === 'EXPERT';
                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${isExpert ? 'items-start' : 'items-end'}`}
                    >
                      <div className="text-[10px] text-slate-400 mb-1 flex items-center gap-1">
                        {isExpert ? <User className="w-3 h-3 text-[#0F766E]" /> : <ShieldCheck className="w-3 h-3 text-blue-600" />}
                        <span>{msg.senderName}</span>
                        <span>•</span>
                        <span className="font-mono">{msg.timestamp}</span>
                      </div>

                      <div
                        className={`p-3.5 rounded-xl max-w-lg text-xs leading-relaxed shadow-2xs ${
                          isExpert
                            ? 'bg-[#0F766E] text-white rounded-tr-none'
                            : 'bg-white text-slate-800 border border-[#E2E8F0] rounded-tl-none'
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Send Reply Box */}
              <form onSubmit={handleSendReply} className="p-3 bg-white border-t border-[#E2E8F0] flex items-center gap-2">
                <input
                  id="input-chat-reply"
                  type="text"
                  value={chatReplyText}
                  onChange={(e) => setChatReplyText(e.target.value)}
                  placeholder="پاسخ یا توضیحات تکمیلی جدید خود را بنویسید..."
                  className="flex-1 p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-xs text-slate-800 focus:outline-hidden focus:bg-white"
                />
                <button
                  id="btn-send-reply"
                  type="submit"
                  className="px-4 py-2.5 bg-[#0F766E] hover:bg-[#0D6B63] text-white font-bold rounded-lg text-xs cursor-pointer flex items-center gap-1.5 shrink-0 transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>ارسال</span>
                </button>
              </form>
            </>
          ) : (
            <div className="p-12 text-center text-slate-400 my-auto">
              یک تیکت را از لیست سمت راست جهت مشاهده گفتگو انتخاب کنید.
            </div>
          )}
        </div>

      </div>


    </div>
  );
};
