import React from 'react';
import { FileText, Sliders, ShieldCheck, Truck, Cross } from 'lucide-react';

export const BrandingPanel: React.FC = () => {
  const features = [
    {
      id: 1,
      title: 'دسترسی آسان به نسخه‌ها',
      description: 'مشاهده و مدیریت الکترونیکی کلیه نسخه‌های پزشکی',
      icon: FileText,
    },
    {
      id: 2,
      title: 'انتخاب آزاد برند دارو',
      description: 'حق انتخاب بین برندهای مختلف دارویی با آگاهی کامل از قیمت',
      icon: Sliders,
    },
    {
      id: 3,
      title: 'داروی مطمئن و بررسی‌شده',
      description: 'تأیید اصالت و سلامت داروها توسط مسئول فنی داروخانه',
      icon: ShieldCheck,
    },
    {
      id: 4,
      title: 'پرداخت ایمن، تحویل درب منزل',
      description: 'پرداخت آنلاین یا در محل با بسته‌بندی محرمانه و سریع',
      icon: Truck,
    },
  ];

  return (
    <div 
      id="branding-panel"
      className="hidden lg:flex lg:w-[55%] bg-gradient-to-b from-[#0F766E] to-[#042F2E] text-white p-12 xl:p-16 flex-col justify-between relative overflow-hidden select-none"
    >
      {/* Subtle background glow decorative elements */}
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-teal-400/10 via-transparent to-transparent pointer-events-none" />

      {/* Top Section */}
      <div className="relative z-10">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-[#0F766E] shadow-sm">
            <Cross className="w-7 h-7 text-[#0F766E]" />
          </div>
          <div>
            <h1 className="text-2xl xl:text-3xl font-extrabold tracking-tight text-white">
              مدیار
            </h1>
            <span className="text-xs uppercase tracking-widest text-teal-200/80 font-medium">
              MedYar Care Platform
            </span>
          </div>
        </div>

        <p className="text-xl text-teal-100/90 font-medium mt-2">
          سلامتی، ساده و بی‌دغدغه
        </p>
        <p className="text-xs xl:text-sm text-teal-200/70 mt-1 max-w-md leading-relaxed">
          سامانه هوشمند تامین و تحویل دارو
        </p>
      </div>

      {/* Middle Section: Exactly 4 vertical feature rows with Lucide icons inside circular badges */}
      <div className="relative z-10 my-8 space-y-5 max-w-lg">
        {features.map((feature) => {
          const IconComponent = feature.icon;
          return (
            <div
              key={feature.id}
              className="flex items-center gap-5 group"
            >
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center border border-white/20 text-white shrink-0 group-hover:bg-white/20 transition-all duration-200">
                <IconComponent className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-base font-semibold text-white group-hover:text-teal-100 transition-colors">
                  {feature.title}
                </h2>
                <p className="text-xs text-teal-100/70 mt-0.5 leading-normal">
                  {feature.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Section */}
      <div className="relative z-10 pt-6 border-t border-white/10 flex items-center justify-between text-sm text-teal-100/60">
        <span>مدیار؛ همراه هوشمند سلامت و دارو</span>
        <span className="text-xs">نسخه ۲.۴.۰ | امن و رمزنگاری‌شده</span>
      </div>
    </div>
  );
};
