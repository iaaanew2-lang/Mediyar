import React, { useState } from 'react';
import { 
  Wallet, PlusCircle, ArrowUpRight, ArrowDownLeft, RotateCcw, 
  Lock, ShieldCheck, AlertCircle, History, Check, X 
} from 'lucide-react';
import { WalletTransaction, UserProfileData } from '../../types';

interface WalletScreenProps {
  userProfile: UserProfileData;
  transactions: WalletTransaction[];
  onAddFunds: (amount: number) => void;
}

export const WalletScreen: React.FC<WalletScreenProps> = ({
  userProfile,
  transactions,
  onAddFunds,
}) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [amountInput, setAmountInput] = useState('200000');

  const handleDepositSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseInt(amountInput, 10);
    if (isNaN(val) || val < 10000) {
      alert('حداقل مبلغ افزایش اعتبار ۱۰,۰۰۰ تومان می‌باشد.');
      return;
    }
    onAddFunds(val);
    alert(`اعتبار کیف پول شما به مبلغ ${val.toLocaleString('fa-IR')} تومان افزایش یافت.`);
    setShowAddModal(false);
  };

  return (
    <div id="wallet-screen" className="space-y-4 text-right">
      {/* Screen Header */}
      <div>
        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
          <Wallet className="w-5 h-5 text-[#0F766E]" />
          کیف پول مدیار و تراکنش‌ها
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          مدیریت موجودی، شارژ آنلاین و بازپرداخت‌های خودکار استرداد بیمه
        </p>
      </div>

      {/* Main Balance Card */}
      <div className="bg-gradient-to-br from-[#0F766E] to-[#042F2E] text-white p-5 rounded-2xl shadow-lg space-y-3 relative overflow-hidden">
        <div className="flex items-center justify-between text-xs text-teal-200">
          <span>موجودی قابل استفاده:</span>
          <span className="flex items-center gap-1 text-[11px] bg-white/10 px-2 py-0.5 rounded border border-white/20">
            <Lock className="w-3 h-3 text-teal-200" />
            کیف پول اختصاصی مدیار
          </span>
        </div>

        <div>
          <span className="text-3xl font-mono font-extrabold text-white">
            {userProfile.walletBalance.toLocaleString('fa-IR')}
          </span>
          <span className="text-xs font-normal text-teal-200 mr-2">تومان</span>
        </div>

        <div className="pt-2 flex items-center justify-between border-t border-white/10">
          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="py-2.5 px-4 bg-white text-[#0F766E] hover:bg-teal-50 font-bold rounded-xl shadow-xs transition-colors text-xs flex items-center gap-2 cursor-pointer"
          >
            <PlusCircle className="w-4 h-4 text-[#0F766E]" />
            <span>افزایش آنلاین اعتبار</span>
          </button>
        </div>
      </div>

      {/* Itemized Transaction History */}
      <div className="space-y-2 pt-1">
        <h3 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
          <History className="w-4 h-4 text-[#0F766E]" />
          تاریخچه تراکنش‌های کیف پول:
        </h3>

        <div className="space-y-2">
          {transactions.map((tx) => (
            <div
              key={tx.id}
              className="p-3.5 bg-white border border-slate-200 rounded-2xl flex items-center justify-between shadow-2xs"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                    tx.type === 'credit'
                      ? 'bg-teal-50 text-[#0F766E]'
                      : tx.type === 'debit'
                      ? 'bg-red-50 text-[#E11D48]'
                      : 'bg-amber-50 text-amber-800'
                  }`}
                >
                  {tx.type === 'credit' && <ArrowDownLeft className="w-5 h-5" />}
                  {tx.type === 'debit' && <ArrowUpRight className="w-5 h-5" />}
                  {tx.type === 'refund' && <RotateCcw className="w-5 h-5" />}
                </div>

                <div>
                  <p className="text-xs font-extrabold text-slate-800">{tx.title}</p>
                  <p className="text-[10px] text-slate-400 font-mono mt-0.5">
                    {tx.date} | ارجاع: {tx.refCode}
                  </p>
                </div>
              </div>

              <div className="text-left font-mono">
                <p
                  className={`text-xs font-extrabold ${
                    tx.type === 'credit' || tx.type === 'refund' ? 'text-[#0F766E]' : 'text-[#E11D48]'
                  }`}
                >
                  {tx.type === 'debit' ? '-' : '+'}
                  {tx.amount.toLocaleString('fa-IR')}
                </p>
                <p className="text-[10px] text-slate-400">تومان</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Funds Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full space-y-4 shadow-2xl border border-slate-100 text-right animate-in fade-in duration-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-[#0F766E]" />
                افزایش اعتبار کیف پول
              </h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleDepositSubmit} className="space-y-3">
              <label className="block text-xs font-bold text-slate-700">مبلغ شارژ (تومان):</label>
              <input
                type="number"
                value={amountInput}
                onChange={(e) => setAmountInput(e.target.value)}
                step={50000}
                className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-center font-mono font-bold text-sm outline-none focus:border-[#0F766E]"
              />

              <div className="grid grid-cols-3 gap-1.5 pt-1">
                {[100000, 200000, 500000].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setAmountInput(amt.toString())}
                    className="py-1.5 px-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-[11px] font-bold font-mono cursor-pointer"
                  >
                    {amt.toLocaleString('fa-IR')}
                  </button>
                ))}
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 py-3 bg-[#0F766E] text-white font-bold rounded-xl shadow-md hover:bg-[#115E59] text-xs cursor-pointer"
                >
                  ورود به درگاه شارژ
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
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
