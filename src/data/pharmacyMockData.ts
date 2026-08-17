import {
  PrescriptionOrder,
  FinanceTransaction,
  MonthlySettlementStatement,
  PharmacyProfile,
  SystemNotification
} from '../types/pharmacy';

export const initialPharmacyProfile: PharmacyProfile = {
  id: 'PHARM-7721',
  nameFa: 'داروخانه دکتر صادقی (مرکزی)',
  licenseNumber: 'P-984210',
  managerName: 'دکتر محمدحسین صادقی',
  nationalId: '0071234567',
  medicalCouncilCode: 'م-۴۵۸۹۲',
  addressFa: 'تهران، خیابان ولیعصر، بالاتر از میدان ونک، خیابان خددامی، پلاک ۲۴',
  city: 'تهران',
  zone: 'منطقه ۳',
  phone: '۰۲۱-۸۸۷۷۶۶۵۵',
  operatingHours: '۰۸:۰۰ الی ۲۳:۰۰ (روزهای غیرتعطیل و تعطیل)',
  isNightShift: true,
  hasColdChainCapability: true,
  iban: 'IR920170000000012345678901',
  bankName: 'بانک ملت - شعبه ونک',
  isApprovedByAdmin: true,
  activeContracts: [
    { id: '1', nameFa: 'بیمه خدمات درمانی / سلامت همگانی', isActive: true, contractCode: 'CN-8812' },
    { id: '2', nameFa: 'بیمه تامین اجتماعی', isActive: true, contractCode: 'CN-4419' },
    { id: '3', nameFa: 'بیمه نیروهای مسلح', isActive: true, contractCode: 'CN-9902' },
    { id: '4', nameFa: 'بیمه تکمیلی دانا', isActive: true, contractCode: 'CN-SUP-112' },
    { id: '5', nameFa: 'بیمه تکمیلی آتیه‌سازان حافظ', isActive: true, contractCode: 'CN-SUP-554' },
  ]
};

export const initialOrders: PrescriptionOrder[] = [
  {
    id: 'ORD-9821',
    prescriptionCode: 'RX-2026-10492',
    patientCode: 'PAT-78120',
    patientMaskedNationalId: '۰۰۱****۴۹۱',
    patientRegion: 'منطقه ۳ - ونک / جردن',
    insuranceName: 'بیمه تامین اجتماعی + تکمیلی دانا',
    insuranceType: 'TAMIN',
    supplementaryInsurance: 'دانا',
    createdAt: '۱۰ دقیقه پیش',
    remainingSeconds: 245, // live countdown
    hasColdChain: true,
    status: 'PENDING_REVIEW',
    totalAmount: 1480000,
    patientShare: 296000,
    baseInsuranceShare: 888000,
    supplementaryInsuranceShare: 296000,
    settlementStatus: 'PENDING_SETTLEMENT',
    items: [
      {
        id: 'MED-101',
        nameFa: 'انسولین قلمی لانتوس (Insulin Glargine)',
        genericName: 'Insulin Glargine 100 IU/ml',
        dosage: 'قلم ۳ میلی‌لیتری - ۲ عدد',
        quantity: 2,
        unit: 'قلم',
        requiresColdChain: true,
        isAvailable: true,
        expiryVerified: true,
        approvedUnitPrice: 420000,
        isSubstituted: false
      },
      {
        id: 'MED-102',
        nameFa: 'قرص متفورمین ۵۰۰ میلی‌گرم (Glucophage)',
        genericName: 'Metformin Hydrochloride',
        dosage: 'جعبه ۱۰۰ عددی',
        quantity: 1,
        unit: 'جعبه',
        requiresColdChain: false,
        isAvailable: true,
        expiryVerified: true,
        approvedUnitPrice: 240000,
        isSubstituted: false
      },
      {
        id: 'MED-103',
        nameFa: 'کبسول امپرازول ۲۰ میلی‌گرم',
        genericName: 'Omeprazole',
        dosage: 'قوتی ۳۰ عددی',
        quantity: 1,
        unit: 'قوتی',
        requiresColdChain: false,
        isAvailable: true,
        expiryVerified: true,
        approvedUnitPrice: 400000,
        isSubstituted: false
      }
    ]
  },
  {
    id: 'ORD-9822',
    prescriptionCode: 'RX-2026-10495',
    patientCode: 'PAT-88192',
    patientMaskedNationalId: '۰۴۵****۱۱۲',
    patientRegion: 'منطقه ۱ - ولنجک / میرداماد',
    insuranceName: 'بیمه سلامت همگانی',
    insuranceType: 'SALAMAT',
    createdAt: '۴ دقیقه پیش',
    remainingSeconds: 180,
    hasColdChain: false,
    status: 'PENDING_REVIEW',
    totalAmount: 850000,
    patientShare: 255000,
    baseInsuranceShare: 595000,
    supplementaryInsuranceShare: 0,
    settlementStatus: 'PENDING_SETTLEMENT',
    items: [
      {
        id: 'MED-201',
        nameFa: 'کبسول آزیترومایسین ۵۰۰ میلی‌گرم',
        genericName: 'Azithromycin',
        dosage: 'ورقه ۶ عددی - ۲ بسته',
        quantity: 2,
        unit: 'بسته',
        requiresColdChain: false,
        isAvailable: true,
        expiryVerified: true,
        approvedUnitPrice: 180000,
        isSubstituted: false
      },
      {
        id: 'MED-202',
        nameFa: 'شربت دیفن هیدرامین کامپاند',
        genericName: 'Diphenhydramine Compound',
        dosage: 'بطری ۶۰ میلی‌لیتری',
        quantity: 1,
        unit: 'بطری',
        requiresColdChain: false,
        isAvailable: true,
        expiryVerified: true,
        approvedUnitPrice: 130000,
        isSubstituted: false
      },
      {
        id: 'MED-203',
        nameFa: 'قرص مسکن کلدیناکس',
        genericName: 'Coldinac Tablet',
        dosage: 'جعبه ۲۰ عددی',
        quantity: 1,
        unit: 'جعبه',
        requiresColdChain: false,
        isAvailable: true,
        expiryVerified: true,
        approvedUnitPrice: 360000,
        isSubstituted: false
      }
    ]
  },
  {
    id: 'ORD-9818',
    prescriptionCode: 'RX-2026-09941',
    patientCode: 'PAT-44129',
    patientMaskedNationalId: '۰۰۸****۷۷۱',
    patientRegion: 'منطقه ۲ - سعادت‌آباد',
    insuranceName: 'بیمه نیروهای مسلح + تکمیلی آتیه‌سازان',
    insuranceType: 'ARMED_FORCES',
    supplementaryInsurance: 'آتیه‌سازان حافظ',
    createdAt: '۲۵ دقیقه پیش',
    remainingSeconds: 0,
    softHoldRemainingSeconds: 640, // 10 mins remaining for patient selection
    hasColdChain: true,
    status: 'PREPARING',
    totalAmount: 2300000,
    patientShare: 230000,
    baseInsuranceShare: 1610000,
    supplementaryInsuranceShare: 460000,
    settlementStatus: 'PENDING_SETTLEMENT',
    items: [
      {
        id: 'MED-301',
        nameFa: 'آمپول سوماتروپین (Cinnatropin)',
        genericName: 'Somatropin 10mg/1.5ml',
        dosage: 'ویال تزریقی - ۳ عدد',
        quantity: 3,
        unit: 'ویال',
        requiresColdChain: true,
        isAvailable: true,
        expiryVerified: true,
        approvedUnitPrice: 600000,
        isSubstituted: false
      },
      {
        id: 'MED-302',
        nameFa: 'کبسول مولتی ویتامین مینرال فارماتون',
        genericName: 'Multivitamin Mineral',
        dosage: 'قوتی ۳۰ عددی',
        quantity: 1,
        unit: 'قوتی',
        requiresColdChain: false,
        isAvailable: true,
        expiryVerified: true,
        approvedUnitPrice: 500000,
        isSubstituted: false
      }
    ]
  },
  {
    id: 'ORD-9815',
    prescriptionCode: 'RX-2026-09882',
    patientCode: 'PAT-11029',
    patientMaskedNationalId: '۰۴۹****۶۶۲',
    patientRegion: 'منطقه ۶ - یوسف‌آباد',
    insuranceName: 'بیمه تامین اجتماعی',
    insuranceType: 'TAMIN',
    createdAt: '۴۰ دقیقه پیش',
    remainingSeconds: 0,
    hasColdChain: false,
    status: 'READY_FOR_DISPATCH',
    totalAmount: 1120000,
    patientShare: 336000,
    baseInsuranceShare: 784000,
    supplementaryInsuranceShare: 0,
    courierDetails: {
      name: 'رضا محمدی',
      phone: '۰۹۱۲۳۴۵۶۷۸۹',
      vehiclePlate: '۶۸-۲۱۵ ب ۹۹',
      hasColdBag: false,
      securityCode: '۷۴۸۲'
    },
    settlementStatus: 'PENDING_SETTLEMENT',
    items: [
      {
        id: 'MED-401',
        nameFa: 'قرص آتورواستاتین ۲۰ میلی‌گرم (Lipitor)',
        genericName: 'Atorvastatin',
        dosage: 'جعبه ۳۰ عددی - ۲ بسته',
        quantity: 2,
        unit: 'بسته',
        requiresColdChain: false,
        isAvailable: true,
        expiryVerified: true,
        approvedUnitPrice: 310000,
        isSubstituted: true,
        substituteBrandFa: 'آتورواستاتین عبیدی (Abidi)',
        substitutePriceDiff: -20000,
        brandOrigin: 'IRANIAN'
      },
      {
        id: 'MED-402',
        nameFa: 'قرص لوزارتان ۵۰۰ میلی‌گرم',
        genericName: 'Losartan Potassium',
        dosage: 'جعبه ۳۰ عددی',
        quantity: 1,
        unit: 'جعبه',
        requiresColdChain: false,
        isAvailable: true,
        expiryVerified: true,
        approvedUnitPrice: 500000,
        isSubstituted: false
      }
    ]
  },
  {
    id: 'ORD-9801',
    prescriptionCode: 'RX-2026-08102',
    patientCode: 'PAT-99120',
    patientMaskedNationalId: '۰۰۵****۲۱۱',
    patientRegion: 'منطقه ۳ - پاسداران',
    insuranceName: 'بیمه سلامت همگانی',
    insuranceType: 'SALAMAT',
    createdAt: '۲ ساعت پیش',
    remainingSeconds: 0,
    returnWindowRemainingSeconds: 7800, // ~2 hours remaining in 3-hour window
    hasColdChain: true,
    status: 'DELIVERED_HOLD_RETURN',
    totalAmount: 3200000,
    patientShare: 960000,
    baseInsuranceShare: 2240000,
    supplementaryInsuranceShare: 0,
    courierDetails: {
      name: 'امیرحسین کاظمی',
      phone: '۰۹۳۵۹۸۷۶۵۴۳',
      vehiclePlate: '۲۲-۹۸۱ ج ۱۱',
      hasColdBag: true,
      securityCode: '۴۹۱۰'
    },
    edrRefCode: 'EDR-2026-08102-SUCCESS',
    settlementStatus: 'PENDING_SETTLEMENT',
    items: [
      {
        id: 'MED-501',
        nameFa: 'سرم آمینو اسید ۵۰۰ میلی‌لیتری',
        genericName: 'Amino Acid Infusion',
        dosage: 'بطری تزریقی - ۲ عدد',
        quantity: 2,
        unit: 'بطری',
        requiresColdChain: true,
        isAvailable: true,
        expiryVerified: true,
        approvedUnitPrice: 1600000,
        isSubstituted: false
      }
    ]
  },
  {
    id: 'ORD-9750',
    prescriptionCode: 'RX-2026-07400',
    patientCode: 'PAT-33291',
    patientMaskedNationalId: '۰۴۴****۹۰۱',
    patientRegion: 'منطقه ۴ - تهرانپارس',
    insuranceName: 'بیمه تامین اجتماعی + تکمیلی دانا',
    insuranceType: 'TAMIN',
    supplementaryInsurance: 'دانا',
    createdAt: 'دیروز ۱۶:۳۰',
    remainingSeconds: 0,
    hasColdChain: false,
    status: 'COMPLETED_EDR',
    totalAmount: 1950000,
    patientShare: 195000,
    baseInsuranceShare: 1365000,
    supplementaryInsuranceShare: 390000,
    courierDetails: {
      name: 'مهدی خسروی',
      phone: '۰۹۱۲۱۱۱۲۲۳۳',
      vehiclePlate: '۵۵-۳۳۲ د ۴۴',
      hasColdBag: false,
      securityCode: '۱۱۲۴'
    },
    edrRefCode: 'EDR-2026-07400-VERIFIED',
    settlementStatus: 'SETTLED',
    items: [
      {
        id: 'MED-601',
        nameFa: 'قرص پلاویکس ۷۵ میلی‌گرم (Plavix)',
        genericName: 'Clopidogrel',
        dosage: 'جعبه ۲۸ عددی',
        quantity: 1,
        unit: 'جعبه',
        requiresColdChain: false,
        isAvailable: true,
        expiryVerified: true,
        approvedUnitPrice: 1950000,
        isSubstituted: false
      }
    ]
  }
];

export const initialFinanceTransactions: FinanceTransaction[] = [
  {
    id: 'TRX-1001',
    orderId: 'ORD-9750',
    prescriptionCode: 'RX-2026-07400',
    date: '۱۴۰۵/۰۵/۱۸ - ۱۶:۴۵',
    patientShare: 195000,
    baseInsuranceShare: 1365000,
    supplementaryInsuranceShare: 390000,
    totalAmount: 1950000,
    insuranceType: 'تامین اجتماعی + دانا',
    edrVerified: true,
    settlementStatus: 'SETTLED',
    settlementBatchId: 'PAYA-14050518-881'
  },
  {
    id: 'TRX-1002',
    orderId: 'ORD-9722',
    prescriptionCode: 'RX-2026-06912',
    date: '۱۴۰۵/۰۵/۱۸ - ۱۴:۲۰',
    patientShare: 450000,
    baseInsuranceShare: 1050000,
    supplementaryInsuranceShare: 0,
    totalAmount: 1500000,
    insuranceType: 'سلامت همگانی',
    edrVerified: true,
    settlementStatus: 'SETTLED',
    settlementBatchId: 'PAYA-14050518-881'
  },
  {
    id: 'TRX-1003',
    orderId: 'ORD-9801',
    prescriptionCode: 'RX-2026-08102',
    date: '۱۴۰۵/۰۵/۱۹ - ۱۰:۱۵',
    patientShare: 960000,
    baseInsuranceShare: 2240000,
    supplementaryInsuranceShare: 0,
    totalAmount: 3200000,
    insuranceType: 'سلامت همگانی',
    edrVerified: true,
    settlementStatus: 'PENDING_SETTLEMENT'
  },
  {
    id: 'TRX-1004',
    orderId: 'ORD-9699',
    prescriptionCode: 'RX-2026-05411',
    date: '۱۴۰۵/۰۵/۱۷ - ۱۱:۳۰',
    patientShare: 310000,
    baseInsuranceShare: 2170000,
    supplementaryInsuranceShare: 620000,
    totalAmount: 3100000,
    insuranceType: 'نیروهای مسلح + آتیه‌سازان',
    edrVerified: true,
    settlementStatus: 'SETTLED',
    settlementBatchId: 'PAYA-14050517-312'
  },
  {
    id: 'TRX-1005',
    orderId: 'ORD-9682',
    prescriptionCode: 'RX-2026-04210',
    date: '۱۴۰۵/۰۵/۱۶ - ۱۸:۴۰',
    patientShare: 180000,
    baseInsuranceShare: 720000,
    supplementaryInsuranceShare: 0,
    totalAmount: 900000,
    insuranceType: 'تامین اجتماعی',
    edrVerified: true,
    settlementStatus: 'SETTLED',
    settlementBatchId: 'PAYA-14050516-901'
  }
];

export const initialMonthlySettlements: MonthlySettlementStatement[] = [
  {
    id: 'STMT-1405-04',
    monthName: 'تیر ۱۴۰۵',
    year: 1405,
    totalOrdersCount: 428,
    totalAmount: 845000000,
    patientSharePaid: 211250000,
    baseInsurancePayout: 507000000,
    supplementaryInsurancePayout: 126750000,
    payoutDate: '۱۴۰۵/۰۵/۰۵',
    referenceNumber: 'PAYA-99210823019',
    status: 'PAID'
  },
  {
    id: 'STMT-1405-03',
    monthName: 'خرداد ۱۴۰۵',
    year: 1405,
    totalOrdersCount: 391,
    totalAmount: 762000000,
    patientSharePaid: 190500000,
    baseInsurancePayout: 457200000,
    supplementaryInsurancePayout: 114300000,
    payoutDate: '۱۴۰۵/۰۴/۰۵',
    referenceNumber: 'PAYA-88102391024',
    status: 'PAID'
  },
  {
    id: 'STMT-1405-02',
    monthName: 'اردیبهشت ۱۴۰۵',
    year: 1405,
    totalOrdersCount: 350,
    totalAmount: 690000000,
    patientSharePaid: 172500000,
    baseInsurancePayout: 414000000,
    supplementaryInsurancePayout: 103500000,
    payoutDate: '۱۴۰۵/۰۳/۰۵',
    referenceNumber: 'SATNA-1102938102',
    status: 'PAID'
  }
];

export const initialNotifications: SystemNotification[] = [
  {
    id: 'NOTIF-1',
    title: 'درخواست نسخه جدید',
    message: 'نسخه جدید کد RX-2026-10492 نیاز به اعلام موجودی سریع دارد.',
    timestamp: '۱۰ دقیقه پیش',
    type: 'NEW_ORDER',
    isRead: false
  },
  {
    id: 'NOTIF-2',
    title: 'تأیید پیشنهاد جایگزینی',
    message: 'بیمار کد PAT-11029 برند جایگزین آتورواستاتین عبیدی را پذیرفت.',
    timestamp: '۴۵ دقیقه پیش',
    type: 'PATIENT_ACCEPTED',
    isRead: false
  },
  {
    id: 'NOTIF-3',
    title: 'حضور پیک در داروخانه',
    message: 'پیک رضا محمدی جهت تحویل سفارش RX-2026-09882 به داروخانه رسید.',
    timestamp: '۱ ساعت پیش',
    type: 'COURIER_ARRIVED',
    isRead: true
  },
  {
    id: 'NOTIF-4',
    title: 'واریز تسویه حساب پایا',
    message: 'مبلغ تسویه دوره تیر ماه به شماره شبا داروخانه واریز گردید.',
    timestamp: 'دیروز',
    type: 'SETTLEMENT_PAID',
    isRead: true
  }
];

export const substituteBrandOptionsFa = [
  { brand: 'داروسازی عبیدی (Abidi)', priceDiff: 0, origin: 'IRANIAN' as const },
  { brand: 'داروپخش (Darou Pakhsh)', priceDiff: -15000, origin: 'IRANIAN' as const },
  { brand: 'پورسینا (Poursina)', priceDiff: -25000, origin: 'IRANIAN' as const },
  { brand: 'فایزر فرانسه (Pfizer)', priceDiff: 85000, origin: 'FOREIGN' as const },
  { brand: 'نووارتیس سوئیس (Novartis)', priceDiff: 110000, origin: 'FOREIGN' as const },
];
