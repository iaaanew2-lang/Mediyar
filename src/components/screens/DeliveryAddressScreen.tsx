import React, { useState, useEffect } from 'react';
import { 
  MapPin, Navigation, Plus, Check, CheckCircle2, Truck, 
  Store, Building2, User, Phone, ArrowLeft, ArrowRight, 
  Compass, Loader2, Sparkles, AlertCircle, Edit3, Trash2,
  ShieldCheck, Map, Radio, CornerDownRight
} from 'lucide-react';
import { DeliveryAddress, DeliveryMode, MainTab, UserProfileData } from '../../types';

interface DeliveryAddressScreenProps {
  userProfile: UserProfileData;
  savedAddresses: DeliveryAddress[];
  onSaveNewAddress: (address: DeliveryAddress) => void;
  onSelectAddressAndMode: (address: DeliveryAddress, mode: DeliveryMode) => void;
  onNavigateTab: (tab: MainTab) => void;
  initialMode?: DeliveryMode;
  initialAddressId?: string;
}

export const DeliveryAddressScreen: React.FC<DeliveryAddressScreenProps> = ({
  userProfile,
  savedAddresses,
  onSaveNewAddress,
  onSelectAddressAndMode,
  onNavigateTab,
  initialMode = 'courier',
  initialAddressId,
}) => {
  const [deliveryMode, setDeliveryMode] = useState<DeliveryMode>(initialMode);
  const [selectedAddressId, setSelectedAddressId] = useState<string>(
    initialAddressId || (savedAddresses.length > 0 ? savedAddresses[0].id : '')
  );

  // Sync mode if changed from upstream
  useEffect(() => {
    if (initialMode) {
      setDeliveryMode(initialMode);
    }
  }, [initialMode]);

  useEffect(() => {
    if (initialAddressId) {
      setSelectedAddressId(initialAddressId);
    }
  }, [initialAddressId]);
  const [isAddingNew, setIsAddingNew] = useState<boolean>(false);
  const [isLocatingGPS, setIsLocatingGPS] = useState<boolean>(false);
  const [gpsSuccessMessage, setGpsSuccessMessage] = useState<string | null>(null);

  // Orchestrator Search Loading State
  const [isOrchestrating, setIsOrchestrating] = useState<boolean>(false);
  const [orchestratorStep, setOrchestratorStep] = useState<number>(1);
  const [scannedPharmaciesCount, setScannedPharmaciesCount] = useState<number>(18);

  // New Address Form State
  const [mapPinPos, setMapPinPos] = useState<{ x: number; y: number; lat: number; lng: number }>({
    x: 50,
    y: 50,
    lat: 35.7588,
    lng: 51.4056,
  });
  const [newTitle, setNewTitle] = useState<string>('منزل');
  const [newFullAddress, setNewFullAddress] = useState<string>('تهران، خیابان ملاصدرا، خیابان شیراز شمالی، پلاک ۲۴');
  const [newUnit, setNewUnit] = useState<string>('۴');
  const [newFloor, setNewFloor] = useState<string>('۲');
  const [newRecipientName, setNewRecipientName] = useState<string>(userProfile.fullName);
  const [newRecipientPhone, setNewRecipientPhone] = useState<string>(userProfile.mobile);
  const [saveToFavorites, setSaveToFavorites] = useState<boolean>(true);
  const [formError, setFormError] = useState<string | null>(null);

  // Simulated neighborhood detection based on pin position
  const getNeighborhoodName = (x: number, y: number) => {
    if (x < 35 && y < 35) return 'تهران، سعادت‌آباد - میدان کاج';
    if (x > 65 && y < 35) return 'تهران، پاسداران - بوستان دوم';
    if (x < 35 && y > 65) return 'تهران، ستارخان - شادمان';
    if (x > 65 && y > 65) return 'تهران، رسالت - فرجام';
    return 'تهران، ونک - ملاصدرا';
  };

  const selectedAddress = savedAddresses.find((a) => a.id === selectedAddressId) || savedAddresses[0];

  // Handle GPS Locate button
  const handleUseCurrentLocation = () => {
    setIsLocatingGPS(true);
    setGpsSuccessMessage(null);

    setTimeout(() => {
      setIsLocatingGPS(false);
      setMapPinPos({
        x: 48,
        y: 52,
        lat: 35.7592,
        lng: 51.4061,
      });
      setNewFullAddress('تهران، محدوده میدان ونک، خیابان ملاصدرا، پلاک ۱۸ (موقعیت GPS)');
      setGpsSuccessMessage('موقعیت مکانی شما با دقت بالا ثبت شد.');
      setTimeout(() => setGpsSuccessMessage(null), 3500);
    }, 900);
  };

  // Handle interactive map click
  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = ((e.clientX - rect.left) / rect.width) * 100;
    const clickY = ((e.clientY - rect.top) / rect.height) * 100;
    
    // Clamp between 10% and 90%
    const boundedX = Math.max(10, Math.min(90, clickX));
    const boundedY = Math.max(10, Math.min(90, clickY));

    const simLat = 35.7000 + (100 - boundedY) * 0.0012;
    const simLng = 51.3500 + boundedX * 0.0012;

    setMapPinPos({
      x: boundedX,
      y: boundedY,
      lat: Number(simLat.toFixed(4)),
      lng: Number(simLng.toFixed(4)),
    });

    const neighborhood = getNeighborhoodName(boundedX, boundedY);
    setNewFullAddress(`${neighborhood}، خیابان اختصاصی، پلاک ۱`);
  };

  // Save new address handler
  const handleSaveNewAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFullAddress.trim()) {
      setFormError('لطفاً نشانی کامل پستی را وارد نمایید.');
      return;
    }
    if (!newRecipientPhone.trim()) {
      setFormError('لطفاً شماره تماس تحویل‌گیرنده را وارد کنید.');
      return;
    }

    const newAddressObj: DeliveryAddress = {
      id: `ADDR-${Date.now()}`,
      title: newTitle || 'آدرس تحویل',
      fullAddress: newFullAddress,
      unit: newUnit,
      floor: newFloor,
      recipientName: newRecipientName || userProfile.fullName,
      recipientPhone: newRecipientPhone || userProfile.mobile,
      lat: mapPinPos.lat,
      lng: mapPinPos.lng,
      neighborhood: getNeighborhoodName(mapPinPos.x, mapPinPos.y),
      isDefault: false,
    };

    if (saveToFavorites) {
      onSaveNewAddress(newAddressObj);
    }
    setSelectedAddressId(newAddressObj.id);
    setIsAddingNew(false);
    setFormError(null);
  };

  // Primary CTA Handler: Trigger Orchestration Engine
  const handleProceedOrchestration = () => {
    if (deliveryMode === 'courier' && !selectedAddress) {
      alert('لطفاً یک آدرس تحویل انتخاب کنید یا آدرس جدید اضافه نمایید.');
      return;
    }

    // Launch Orchestration Search Radar animation
    setIsOrchestrating(true);
    setOrchestratorStep(1);
    setScannedPharmaciesCount(18);

    setTimeout(() => {
      setOrchestratorStep(2);
      setScannedPharmaciesCount(38);
    }, 700);

    setTimeout(() => {
      setOrchestratorStep(3);
      setScannedPharmaciesCount(54);
    }, 1400);

    setTimeout(() => {
      setIsOrchestrating(false);
      const chosenAddress = selectedAddress || {
        id: 'DEFAULT-PICKUP',
        title: 'موقعیت بیمار',
        fullAddress: 'تهران، محدوده ونک',
        unit: '۱',
        floor: '۱',
        recipientName: userProfile.fullName,
        recipientPhone: userProfile.mobile,
        lat: 35.7588,
        lng: 51.4056,
      };
      onSelectAddressAndMode(chosenAddress, deliveryMode);
      onNavigateTab('fulfillment');
    }, 2200);
  };

  // Orchestrator Engine Active Screen
  if (isOrchestrating) {
    return (
      <div id="orchestrating-pharmacies-modal" className="py-8 px-4 text-center space-y-6 dir-rtl">
        {/* Radar Scanner Animation */}
        <div className="relative w-28 h-28 mx-auto flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border-4 border-teal-100 border-t-[#0F766E] animate-spin" />
          <div className="absolute inset-2 rounded-full border-2 border-dashed border-teal-300 animate-pulse opacity-60" />
          <div className="absolute inset-5 rounded-full bg-teal-50 flex items-center justify-center">
            <Building2 className="w-8 h-8 text-[#0F766E] animate-bounce" />
          </div>
        </div>

        {/* Status Headings */}
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-100/80 text-[#0F766E] text-[11px] font-bold">
            <span className="w-2 h-2 rounded-full bg-[#0F766E] animate-ping" />
            <span>موتور هماهنگ‌سازی سفارش (Order Orchestrator)</span>
          </div>
          <h3 className="text-base font-extrabold text-slate-900 pt-1">
            در حال استعلام هوشمند موجودی و محاسبه نزدیک‌ترین داروخانه‌ها...
          </h3>
          <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
            {deliveryMode === 'courier'
              ? `ارزیابی شعاع ۵ کیلومتری آدرس «${selectedAddress?.title || 'انتخابی'}» جهت تضمین زنجیره سرد و کمترین هزینه ارسال`
              : 'ارزیابی مراکز دارویی منتخب با کوتاه‌ترین فاصله پیاده‌روی و تأمین کامل اقلام'}
          </p>
        </div>

        {/* Dynamic Real-Time Steps */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 max-w-sm mx-auto space-y-2.5 text-right text-xs">
          <div className={`flex items-center justify-between p-2.5 rounded-xl transition-all ${orchestratorStep >= 1 ? 'bg-teal-50 text-[#0F766E] font-bold border border-teal-200' : 'text-slate-400'}`}>
            <span className="flex items-center gap-2">
              {orchestratorStep > 1 ? <CheckCircle2 className="w-4 h-4 text-[#0F766E]" /> : <Loader2 className="w-4 h-4 animate-spin" />}
              <span>استعلام آنلاین موجودی از {scannedPharmaciesCount} داروخانه شبانه‌روزی</span>
            </span>
          </div>

          <div className={`flex items-center justify-between p-2.5 rounded-xl transition-all ${orchestratorStep >= 2 ? 'bg-teal-50 text-[#0F766E] font-bold border border-teal-200' : 'text-slate-400'}`}>
            <span className="flex items-center gap-2">
              {orchestratorStep > 2 ? <CheckCircle2 className="w-4 h-4 text-[#0F766E]" /> : orchestratorStep === 2 ? <Loader2 className="w-4 h-4 animate-spin" /> : <div className="w-4 h-4 rounded-full bg-slate-200" />}
              <span>محاسبه بهینه‌ترین مسیر پیک، کرایه مصوب و زمان تخمینی</span>
            </span>
          </div>

          <div className={`flex items-center justify-between p-2.5 rounded-xl transition-all ${orchestratorStep >= 3 ? 'bg-teal-50 text-[#0F766E] font-bold border border-teal-200' : 'text-slate-400'}`}>
            <span className="flex items-center gap-2">
              {orchestratorStep >= 3 ? <Loader2 className="w-4 h-4 animate-spin" /> : <div className="w-4 h-4 rounded-full bg-slate-200" />}
              <span>تشکیل پکیج‌های پیشنهادی (ارسال تکی و ترکیبی)</span>
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div id="delivery-address-screen" className="space-y-4 text-right">
      {/* Workflow Progress Breadcrumb */}
      <div className="bg-slate-50 border border-slate-200/80 p-2.5 rounded-2xl flex items-center justify-between text-xs font-bold text-slate-600">
        <div className="flex items-center gap-1 text-slate-400">
          <span className="w-5 h-5 rounded-full bg-teal-100 text-[#0F766E] flex items-center justify-center text-[10px] font-mono">
            ۱
          </span>
          <span className="hidden sm:inline">نسخه و برند</span>
        </div>
        <span className="text-slate-300">←</span>
        <div className="flex items-center gap-1 text-slate-400">
          <span className="w-5 h-5 rounded-full bg-teal-100 text-[#0F766E] flex items-center justify-center text-[10px] font-mono">
            ۲
          </span>
          <span className="hidden sm:inline">ارزیابی بالینی</span>
        </div>
        <span className="text-slate-300">←</span>
        <div className="flex items-center gap-1 text-[#0F766E]">
          <span className="w-5 h-5 rounded-full bg-[#0F766E] text-white flex items-center justify-center text-[10px] font-mono shadow-xs">
            ۳
          </span>
          <span>آدرس و موقعیت</span>
        </div>
        <span className="text-slate-300">←</span>
        <div className="flex items-center gap-1 text-slate-400">
          <span className="w-5 h-5 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center text-[10px] font-mono">
            ۴
          </span>
          <span className="hidden sm:inline">تامین و فاکتور</span>
        </div>
      </div>

      {/* Screen Header & Context */}
      <div>
        <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
          <MapPin className="w-5 h-5 text-[#0F766E]" />
          انتخاب آدرس و موقعیت تحویل
        </h2>
      </div>

      {/* Delivery Mode Toggle (Courier vs Pickup) */}
      <div className="bg-slate-100 p-1.5 rounded-2xl grid grid-cols-2 gap-1.5 border border-slate-200">
        <button
          type="button"
          onClick={() => {
            setDeliveryMode('courier');
            setIsAddingNew(false);
          }}
          className={`py-2.5 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-all cursor-pointer ${
            deliveryMode === 'courier'
              ? 'bg-white text-[#0F766E] shadow-sm border border-slate-200/80'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Truck className={`w-4 h-4 ${deliveryMode === 'courier' ? 'text-[#0F766E]' : 'text-slate-400'}`} />
          <span>تحویل با پیک درب منزل</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setDeliveryMode('pickup');
            setIsAddingNew(false);
          }}
          className={`py-2.5 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-all cursor-pointer ${
            deliveryMode === 'pickup'
              ? 'bg-white text-[#0F766E] shadow-sm border border-slate-200/80'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Store className={`w-4 h-4 ${deliveryMode === 'pickup' ? 'text-[#0F766E]' : 'text-slate-400'}`} />
          <span>دریافت حضوری از داروخانه</span>
        </button>
      </div>

      {/* MODE 1: COURIER DELIVERY */}
      {deliveryMode === 'courier' && (
        <div className="space-y-3.5">
          {!isAddingNew ? (
            /* Saved Addresses List View */
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-slate-800">
                  انتخاب از آدرس‌های ذخیره‌شده:
                </span>
                <button
                  type="button"
                  onClick={() => setIsAddingNew(true)}
                  className="text-xs font-bold text-[#0F766E] hover:text-[#115E59] bg-teal-50 hover:bg-teal-100 border border-teal-200 px-3 py-1.5 rounded-xl transition-all flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>افزودن آدرس جدید</span>
                </button>
              </div>

              {/* Address Cards List */}
              <div className="space-y-2.5">
                {savedAddresses.map((addr) => {
                  const isSelected = selectedAddressId === addr.id;

                  return (
                    <div
                      key={addr.id}
                      onClick={() => setSelectedAddressId(addr.id)}
                      className={`p-3.5 rounded-2xl border transition-all cursor-pointer space-y-2 relative ${
                        isSelected
                          ? 'bg-teal-50/80 border-[#0F766E] shadow-2xs ring-1 ring-[#0F766E]/20'
                          : 'bg-white border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {/* Top Row: Title Badge & Radio */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                            isSelected ? 'border-[#0F766E] bg-[#0F766E]' : 'border-slate-300 bg-white'
                          }`}>
                            {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                          </span>
                          <h4 className="text-xs font-extrabold text-slate-900">{addr.title}</h4>
                          {addr.isDefault && (
                            <span className="text-[10px] bg-teal-100 text-[#0F766E] font-bold px-2 py-0.5 rounded-md">
                              پیش‌فرض
                            </span>
                          )}
                        </div>

                        {addr.neighborhood && (
                          <span className="text-[10px] text-slate-400 font-medium">
                            {addr.neighborhood}
                          </span>
                        )}
                      </div>

                      {/* Full Address Text */}
                      <p className="text-xs text-slate-700 leading-relaxed font-medium">
                        {addr.fullAddress}
                        {addr.unit && addr.floor && (
                          <span className="text-slate-500 font-normal mr-1.5">
                            (واحد {addr.unit}، طبقه {addr.floor})
                          </span>
                        )}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            /* Add / Edit New Address Sub-Screen */
            <form onSubmit={handleSaveNewAddressSubmit} className="space-y-3.5 bg-white border border-slate-200 rounded-2xl p-4 shadow-2xs">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#0F766E]" />
                  <h3 className="text-xs font-extrabold text-slate-900">ثبت آدرس و موقعیت جدید</h3>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setIsAddingNew(false);
                    setFormError(null);
                  }}
                  className="text-[11px] text-slate-500 hover:text-slate-800 bg-slate-100 px-2.5 py-1 rounded-lg"
                >
                  بازگشت به لیست آدرس‌ها
                </button>
              </div>

              {/* Interactive Location Picker Map Placeholder */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <label className="font-bold text-slate-700">موقعیت دقیق تحویل روی نقشه:</label>
                  <span className="text-[10px] text-slate-400">برای تغییر مکان، روی نقشه کلیک کنید</span>
                </div>

                {/* Map Interactive Canvas / Visual */}
                <div 
                  onClick={handleMapClick}
                  className="relative w-full h-44 bg-slate-100 rounded-2xl border-2 border-slate-300 overflow-hidden cursor-crosshair group select-none shadow-inner"
                  style={{
                    backgroundImage: `
                      radial-gradient(#CBD5E1 1.5px, transparent 1.5px),
                      linear-gradient(to right, rgba(203, 213, 225, 0.4) 1px, transparent 1px),
                      linear-gradient(to bottom, rgba(203, 213, 225, 0.4) 1px, transparent 1px)
                    `,
                    backgroundSize: '24px 24px, 48px 48px, 48px 48px'
                  }}
                >
                  {/* Map Grid Road Simulation */}
                  <div className="absolute inset-0 pointer-events-none opacity-40">
                    <div className="absolute top-1/2 left-0 right-0 h-3 bg-amber-200/70 -translate-y-1/2 border-y border-amber-300/80" />
                    <div className="absolute top-0 bottom-0 left-1/3 w-3 bg-slate-300/80 border-x border-slate-400/60" />
                    <div className="absolute top-0 bottom-0 right-1/4 w-4 bg-teal-200/50 border-x border-teal-300/60" />
                    <div className="absolute top-1/4 left-0 right-0 h-2 bg-slate-300/80" />
                    {/* Simulated Neighborhood Landmark Badges */}
                    <span className="absolute top-3 right-3 text-[9px] font-bold text-slate-500 bg-white/90 px-1.5 py-0.5 rounded shadow-2xs">
                      بزرگراه شهید چمران
                    </span>
                    <span className="absolute bottom-3 left-3 text-[9px] font-bold text-slate-500 bg-white/90 px-1.5 py-0.5 rounded shadow-2xs">
                      میدان ونک / ملاصدرا
                    </span>
                  </div>

                  {/* Interactive Pin */}
                  <div 
                    className="absolute -translate-x-1/2 -translate-y-full transition-all duration-200 pointer-events-none"
                    style={{ left: `${mapPinPos.x}%`, top: `${mapPinPos.y}%` }}
                  >
                    <div className="relative flex flex-col items-center">
                      <div className="px-2 py-0.5 bg-slate-900/90 text-white text-[10px] font-bold rounded shadow-lg whitespace-nowrap mb-1">
                        محل تحویل دارو
                      </div>
                      <div className="relative">
                        <MapPin className="w-8 h-8 text-[#E11D48] drop-shadow-md fill-red-500" />
                        <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-3 h-1.5 bg-black/40 rounded-full blur-2xs" />
                      </div>
                    </div>
                  </div>

                  {/* Map Coordinate Indicator Bar */}
                  <div className="absolute bottom-2 left-2 right-2 bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-xl border border-slate-200/80 flex items-center justify-between text-[10px] text-slate-600 font-mono shadow-xs">
                    <span className="font-sans font-bold text-[#0F766E]">
                      {getNeighborhoodName(mapPinPos.x, mapPinPos.y)}
                    </span>
                    <span>{mapPinPos.lat.toFixed(4)}, {mapPinPos.lng.toFixed(4)}</span>
                  </div>
                </div>

                {/* GPS Current Location Action Button */}
                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    onClick={handleUseCurrentLocation}
                    disabled={isLocatingGPS}
                    className="px-3 py-2 bg-teal-50 hover:bg-teal-100 text-[#0F766E] border border-teal-200 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-50"
                  >
                    {isLocatingGPS ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Navigation className="w-3.5 h-3.5" />
                    )}
                    <span>استفاده از موقعیت فعلی من (GPS)</span>
                  </button>

                  {gpsSuccessMessage && (
                    <span className="text-[11px] text-emerald-600 font-bold flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" />
                      {gpsSuccessMessage}
                    </span>
                  )}
                </div>
              </div>

              {/* Title Input & Quick Tag Buttons */}
              <div>
                <label className="text-[11px] font-bold text-slate-700 block mb-1">
                  عنوان آدرس:
                </label>
                <div className="flex gap-1.5 mb-1.5">
                  {['منزل', 'محل کار', 'منزل پدری', 'دیگر'].map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setNewTitle(tag)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                        newTitle === tag
                          ? 'bg-[#0F766E] text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="مثال: منزل ونک"
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-800 outline-none focus:border-[#0F766E] focus:bg-white transition-all"
                />
              </div>

              {/* Full Address Input */}
              <div>
                <label className="text-[11px] font-bold text-slate-700 block mb-1">
                  نشانی دقیق پستی (خیابان، کوچه، پلاک):
                </label>
                <textarea
                  rows={2}
                  value={newFullAddress}
                  onChange={(e) => setNewFullAddress(e.target.value)}
                  placeholder="تهران، خیابان ملاصدرا، ..."
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium text-slate-800 outline-none focus:border-[#0F766E] focus:bg-white transition-all"
                />
              </div>

              {/* Unit, Floor & Recipient Inputs */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">واحد:</label>
                  <input
                    type="text"
                    value={newUnit}
                    onChange={(e) => setNewUnit(e.target.value)}
                    placeholder="مثال: ۴"
                    className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-800 outline-none focus:border-[#0F766E] focus:bg-white text-center"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">طبقه:</label>
                  <input
                    type="text"
                    value={newFloor}
                    onChange={(e) => setNewFloor(e.target.value)}
                    placeholder="مثال: ۲"
                    className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-800 outline-none focus:border-[#0F766E] focus:bg-white text-center"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">نام تحویل‌گیرنده:</label>
                  <input
                    type="text"
                    value={newRecipientName}
                    onChange={(e) => setNewRecipientName(e.target.value)}
                    className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-800 outline-none focus:border-[#0F766E] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">شماره تماس:</label>
                  <input
                    type="text"
                    value={newRecipientPhone}
                    onChange={(e) => setNewRecipientPhone(e.target.value)}
                    className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold font-mono text-slate-800 outline-none focus:border-[#0F766E] focus:bg-white text-center dir-ltr"
                  />
                </div>
              </div>

              {/* Save to Favorites Checkbox */}
              <label className="flex items-center gap-2 pt-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={saveToFavorites}
                  onChange={(e) => setSaveToFavorites(e.target.checked)}
                  className="w-4 h-4 rounded text-[#0F766E] focus:ring-[#0F766E] cursor-pointer"
                />
                <span className="text-xs font-bold text-slate-700">
                  ذخیره در لیست آدرس‌های منتخب من (Address Book)
                </span>
              </label>

              {formError && (
                <p className="text-xs text-red-600 font-bold bg-red-50 p-2 rounded-lg">
                  {formError}
                </p>
              )}

              {/* Form Buttons */}
              <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-[#0F766E] hover:bg-[#115E59] text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>تأیید و ذخیره آدرس</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsAddingNew(false)}
                  className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs cursor-pointer"
                >
                  انصراف
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      {/* MODE 2: PHARMACY PICKUP */}
      {deliveryMode === 'pickup' && (
        <div className="space-y-3.5">
          <div className="p-4 bg-teal-50 border border-teal-200 rounded-2xl space-y-2">
            <div className="flex items-center gap-2 text-[#0F766E]">
              <Store className="w-5 h-5" />
              <h3 className="text-xs font-extrabold">دریافت حضوری از نزدیک‌ترین داروخانه</h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              با انتخاب این روش، سیستم مراکز دارویی اطراف شما را بر اساس کمترین فاصله و ۱۰۰٪ تأمین نسخه جست‌وجو کرده و کد تحویل امنیتی دیجیتال صادر می‌کند. هزینه ارسال در این روش کاملاً <strong>رایگان</strong> می‌باشد.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-3.5 space-y-2">
            <span className="text-xs font-bold text-slate-700 block">موقعیت مبنای جستجوی داروخانه‌های نزدیک:</span>
            <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between text-xs font-medium text-slate-800">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#0F766E]" />
                تهران، محدوده ونک - ملاصدرا (موقعیت پیش‌فرض شما)
              </span>
              <button
                type="button"
                onClick={handleUseCurrentLocation}
                className="text-[11px] text-[#0F766E] font-bold bg-teal-50 px-2 py-1 rounded-lg border border-teal-200 flex items-center gap-1"
              >
                <Navigation className="w-3 h-3" />
                بروزرسانی GPS
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PRIMARY CTA: ORCHESTRATE & SEARCH PHARMACIES */}
      {!isAddingNew && (
        <div className="pt-2">
          <button
            type="button"
            onClick={handleProceedOrchestration}
            className="w-full py-3.5 px-4 bg-[#0F766E] hover:bg-[#115E59] text-white font-bold rounded-xl shadow-lg shadow-teal-700/20 flex items-center justify-center gap-2 transition-all cursor-pointer text-sm"
          >
            <span>تأیید آدرس و جست‌وجوی نزدیک‌ترین داروخانه‌ها</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
