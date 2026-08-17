import React, { useState, useEffect, useRef } from 'react';
import { Loader2, ShieldCheck, Database, FileSearch, UserCheck, ArrowLeft, CheckCircle2 } from 'lucide-react';

interface FetchingDataScreenProps {
  onComplete: () => void;
}

export const FetchingDataScreen: React.FC<FetchingDataScreenProps> = ({ onComplete }) => {
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const steps = [
    { text: 'استعلام هویت از سامانه ثبت احوال کشور...', icon: Database },
    { text: 'استعلام پرونده بیمار خاص از سازمان غذا و دارو (TTAC)...', icon: FileSearch },
    { text: 'استعلام و تطبیق بیمه پایه و تکمیلی (سپاس)...', icon: ShieldCheck },
  ];

  useEffect(() => {
    // Progress through the 3 steps smoothly
    const timer1 = setTimeout(() => {
      setCurrentStepIndex(1);
    }, 800);

    const timer2 = setTimeout(() => {
      setCurrentStepIndex(2);
    }, 1600);

    const timer3 = setTimeout(() => {
      setIsCompleted(true);
      setCurrentStepIndex(3);
    }, 2400);

    const timer4 = setTimeout(() => {
      onCompleteRef.current();
    }, 2900);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, []);

  return (
    <div id="fetching-data-screen" className="flex flex-col items-center justify-center min-h-[360px] py-6 text-center space-y-5">
      {/* Center Spinner Ring */}
      <div className="relative">
        <div className={`w-18 h-18 rounded-full border-4 ${isCompleted ? 'border-teal-400 bg-teal-50' : 'border-teal-100 border-t-[#0F766E] animate-spin'} flex items-center justify-center shadow-inner transition-all duration-300`} />
        <div className="absolute inset-0 flex items-center justify-center text-[#0F766E]">
          {isCompleted ? (
            <CheckCircle2 className="w-8 h-8 text-teal-600 animate-in zoom-in-50 duration-200" />
          ) : (
            <Database className="w-7 h-7 animate-pulse text-[#0F766E]" />
          )}
        </div>
      </div>

      {/* Main Title */}
      <div>
        <h2 className="text-lg font-extrabold text-slate-800">
          {isCompleted ? 'استعلام اطلاعات با موفقیت انجام شد' : 'در حال پردازش و استعلام اطلاعات هویت و بیمه'}
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          {isCompleted ? 'در حال انتقال به صفحه بازبینی پروفایل...' : 'لطفاً چند لحظه شکیبا باشید، ارتباط با سامانه‌های ملی برقرار است...'}
        </p>
      </div>

      {/* Status Progress Steps */}
      <div className="w-full max-w-xs space-y-2 text-right">
        {steps.map((step, idx) => {
          const isDone = idx < currentStepIndex;
          const isCurrent = idx === currentStepIndex && !isCompleted;
          const Icon = step.icon;

          return (
            <div
              key={idx}
              className={`flex items-center gap-2.5 p-2.5 rounded-xl border transition-all duration-300 text-xs ${
                isDone
                  ? 'bg-teal-50/90 border-teal-200 text-teal-900 font-medium'
                  : isCurrent
                  ? 'bg-white border-[#0F766E] text-slate-900 font-bold shadow-sm ring-1 ring-teal-100'
                  : 'bg-slate-50 border-slate-200 text-slate-400 opacity-60'
              }`}
            >
              <div
                className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 text-xs font-bold ${
                  isDone
                    ? 'bg-[#0F766E] text-white'
                    : isCurrent
                    ? 'bg-teal-100 text-[#0F766E]'
                    : 'bg-slate-200 text-slate-500'
                }`}
              >
                {isDone ? (
                  <UserCheck className="w-3.5 h-3.5 text-white" />
                ) : isCurrent ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[#0F766E]" />
                ) : (
                  <span>{idx + 1}</span>
                )}
              </div>

              <span className="truncate">{step.text}</span>
            </div>
          );
        })}
      </div>

      {/* Instant Skip / Manual Continue Action */}
      <div className="pt-2 w-full max-w-xs">
        <button
          type="button"
          onClick={() => onCompleteRef.current()}
          className="w-full py-2 px-3 bg-slate-100 hover:bg-teal-50 text-slate-700 hover:text-[#0F766E] border border-slate-200 hover:border-teal-300 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
        >
          <span>تکمیل و ورود به مرحله بعد</span>
          <ArrowLeft className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="text-[10px] text-slate-400 max-w-xs">
        استعلام مستقیم از زیرساخت پرونده الکترونیک سلامت کشور (سپاس)
      </div>
    </div>
  );
};

