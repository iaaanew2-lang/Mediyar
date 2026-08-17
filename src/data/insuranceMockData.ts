import { ClaimRecord, ExpertUser, SettlementRecord, SupportTicket, NotificationItem, ServerStatusItem } from '../types/insurance';

export const INITIAL_EXPERTS: ExpertUser[] = [
  {
    id: 'exp-01',
    expertCode: 'EXP-90421',
    fullName: 'دکتر مریم علوی',
    title: 'کارشناس ارشد ارزیابی اسناد دارویی و بیمه',
    organization: 'بیمه سلامت ایران',
    organizationCode: 'IHIO-01',
    role: 'SENIOR_EXPERT',
    reviewedTodayCount: 18,
    approvedAmountMonth: 4850000000,
    email: 'm.alavi@ihio.gov.ir'
  },
  {
    id: 'exp-02',
    expertCode: 'EXP-88102',
    fullName: 'مهندس رضا خسروی',
    title: 'ارزیاب ارشد مالی و تسویه‌حساب دارویی',
    organization: 'بیمه دانا (تکمیلی)',
    organizationCode: 'DANA-04',
    role: 'FINANCIAL_AUDITOR',
    reviewedTodayCount: 25,
    approvedAmountMonth: 3200000000,
    email: 'r.khosravi@dana-insurance.ir'
  },
  {
    id: 'exp-03',
    expertCode: 'EXP-77319',
    fullName: 'دکتر علیرضا سجادی',
    title: 'مدیر فنی پرونده‌های بیماران خاص و صعب‌العلاج',
    organization: 'بیمه تأمین اجتماعی',
    organizationCode: 'TAMIN-02',
    role: 'MEDICAL_DIRECTOR',
    reviewedTodayCount: 12,
    approvedAmountMonth: 6100000000,
    email: 'a.sajjadi@tamin.ir'
  }
];

export const ORGANIZATIONS = [
  'بیمه سلامت ایران',
  'بیمه تأمین اجتماعی',
  'بیمه دانا (تکمیلی)',
  'بیمه ایران (تکمیلی)',
  'بیمه خدمات درمانی نیروهای مسلح',
  'بیمه البرز',
  'بیمه دی'
];

export const INITIAL_CLAIMS: ClaimRecord[] = [
  {
    id: 'CLM-2026-8841',
    orderId: 'ORD-9912',
    prescriptionRefCode: 'RX-774019',
    patientNationalId: '0018493821',
    patientName: 'محمدرضا رضایی',
    policyNumber: 'POL-90214-B',
    organizationName: 'بیمه سلامت ایران',
    supplementaryInsuranceName: 'بیمه دانا',
    pharmacyName: 'داروخانه شبانه‌روزی دکتر ابراهیمی',
    pharmacyCode: 'PH-10492',
    specialDisease: 'DIABETES_T2',
    status: 'PENDING',
    createdAt: '۱۴۰۵/۰۵/۱۸ - ۱۰:۳۰',
    updatedAt: '۱۴۰۵/۰۵/۱۸ - ۱۰:۳۰',
    totalGrossPrice: 28500000,
    totalBaseShare: 19800000,
    totalSupplementaryShare: 5200000,
    totalPatientShare: 3500000,
    items: [
      {
        id: 'item-101',
        drugCode: 'IRC-9820194',
        genericName: 'انسولین قلمی نوورپید (Insulin Aspart 100 U/ml)',
        prescribedQuantity: 5,
        unit: 'قلم',
        officialBasePrice: 18000000,
        baseInsuranceShare: 13500000,
        supplementaryInsuranceShare: 2400000,
        netPatientShare: 2100000,
        isCoveredByBase: true,
      },
      {
        id: 'item-102',
        drugCode: 'IRC-4410291',
        genericName: 'قرص متفورمین ۵۰۰ میلی‌گرم (Metformin 500mg)',
        prescribedQuantity: 100,
        unit: 'عدد',
        officialBasePrice: 1500000,
        baseInsuranceShare: 1050000,
        supplementaryInsuranceShare: 450000,
        netPatientShare: 0,
        isCoveredByBase: true
      },
      {
        id: 'item-103',
        drugCode: 'IRC-6639102',
        genericName: 'قرص امپاگلیفلوزین ۱۰ میلی‌گرم (Empagliflozin 10mg)',
        prescribedQuantity: 30,
        unit: 'عدد',
        officialBasePrice: 4500000,
        baseInsuranceShare: 3150000,
        supplementaryInsuranceShare: 1350000,
        netPatientShare: 0,
        isCoveredByBase: true
      },
      {
        id: 'item-104',
        drugCode: 'IRC-1102941',
        genericName: 'نوار تست قند خون ۵۰ عددی (Blood Glucose Strips)',
        prescribedQuantity: 2,
        unit: 'بسته',
        officialBasePrice: 4500000,
        baseInsuranceShare: 2100000,
        supplementaryInsuranceShare: 1000000,
        netPatientShare: 1400000,
        isCoveredByBase: true
      }
    ]
  },
  {
    id: 'CLM-2026-8842',
    orderId: 'ORD-9915',
    prescriptionRefCode: 'RX-883102',
    patientNationalId: '1270921840',
    patientName: 'زهرا موسوی',
    policyNumber: 'POL-33109-A',
    organizationName: 'بیمه تأمین اجتماعی',
    supplementaryInsuranceName: 'بیمه ایران',
    pharmacyName: 'داروخانه تخصصی بیمارستان شریعتی',
    pharmacyCode: 'PH-00291',
    specialDisease: 'CANCER',
    status: 'PENDING',
    createdAt: '۱۴۰۵/۰۵/۱۸ - ۱۱:۱۵',
    updatedAt: '۱۴۰۵/۰۵/۱۸ - ۱۱:۴۵',
    totalGrossPrice: 145000000,
    totalBaseShare: 110000000,
    totalSupplementaryShare: 25000000,
    totalPatientShare: 10000000,
    items: [
      {
        id: 'item-201',
        drugCode: 'IRC-8820193',
        genericName: 'ویال تزریقی تراستوزوماب ۴۴۰ میلی‌گرم (Trastuzumab 440mg)',
        prescribedQuantity: 2,
        unit: 'ویال',
        officialBasePrice: 130000000,
        baseInsuranceShare: 100000000,
        supplementaryInsuranceShare: 23000000,
        netPatientShare: 7000000,
        isCoveredByBase: true,
      },
      {
        id: 'item-202',
        drugCode: 'IRC-3301928',
        genericName: 'کپسول امپرازول ۲۰ (Omeprazole 20mg)',
        prescribedQuantity: 60,
        unit: 'عدد',
        officialBasePrice: 15000000,
        baseInsuranceShare: 10000000,
        supplementaryInsuranceShare: 2000000,
        netPatientShare: 3000000,
        isCoveredByBase: true
      }
    ]
  },
  {
    id: 'CLM-2026-8843',
    orderId: 'ORD-9918',
    prescriptionRefCode: 'RX-992011',
    patientNationalId: '0491827364',
    patientName: 'کامران امیری',
    policyNumber: 'POL-11029-C',
    organizationName: 'بیمه خدمات درمانی نیروهای مسلح',
    supplementaryInsuranceName: 'بیمه البرز',
    pharmacyName: 'داروخانه مرکزی هلال احمر',
    pharmacyCode: 'PH-00100',
    specialDisease: 'MS',
    status: 'APPROVED',
    authorizationId: 'AUTH-2026-99381',
    createdAt: '۱۴۰۵/۰۵/۱۸ - ۰۹:۰۰',
    updatedAt: '۱۴۰۵/۰۵/۱۸ - ۰۹:۲۵',
    totalGrossPrice: 82000000,
    totalBaseShare: 73800000,
    totalSupplementaryShare: 8200000,
    totalPatientShare: 0,
    expertNotes: 'تایید کامل طبق مصوبه پرونده الکترونیک بیماران خاص - سهم بیمار صفر ریال.',
    items: [
      {
        id: 'item-301',
        drugCode: 'IRC-7710293',
        genericName: 'آمپول تزریقی اینترفرون بتا ۱-آ (Interferon beta-1a)',
        prescribedQuantity: 4,
        unit: 'سرنگ آماده تزریق',
        officialBasePrice: 82000000,
        baseInsuranceShare: 73800000,
        supplementaryInsuranceShare: 8200000,
        netPatientShare: 0,
        isCoveredByBase: true
      }
    ]
  },
  {
    id: 'CLM-2026-8844',
    orderId: 'ORD-9922',
    prescriptionRefCode: 'RX-102938',
    patientNationalId: '0059182731',
    patientName: 'سیما نوری',
    policyNumber: 'POL-77102-X',
    organizationName: 'بیمه سلامت ایران',
    supplementaryInsuranceName: 'بیمه دی',
    pharmacyName: 'داروخانه دکتر کریمی',
    pharmacyCode: 'PH-33019',
    specialDisease: 'NONE',
    status: 'REJECTED',
    rejectionReason: 'انقضای دفترچه بیمه بیمار و عدم ثبت استحقاق درمان در سامانه نسخه الکترونیک سپاس',
    createdAt: '۱۴۰۵/۰۵/۱۷ - ۱۶:۴۰',
    updatedAt: '۱۴۰۵/۰۵/۱۷ - ۱۷:۰۵',
    totalGrossPrice: 12400000,
    totalBaseShare: 0,
    totalSupplementaryShare: 0,
    totalPatientShare: 12400000,
    items: [
      {
        id: 'item-401',
        drugCode: 'IRC-2201938',
        genericName: 'قرص آتورواستاتین ۲۰ میلی‌گرم (Atorvastatin 20mg)',
        prescribedQuantity: 90,
        unit: 'عدد',
        officialBasePrice: 4400000,
        baseInsuranceShare: 0,
        supplementaryInsuranceShare: 0,
        netPatientShare: 4400000,
        isCoveredByBase: false
      },
      {
        id: 'item-402',
        drugCode: 'IRC-5510293',
        genericName: 'اسپری تنفسی سالمترول/فلوتیکازون (Seretide Evohaler)',
        prescribedQuantity: 2,
        unit: 'عدد',
        officialBasePrice: 8000000,
        baseInsuranceShare: 0,
        supplementaryInsuranceShare: 0,
        netPatientShare: 8000000,
        isCoveredByBase: false
      }
    ]
  },
  {
    id: 'CLM-2026-8845',
    orderId: 'ORD-9930',
    prescriptionRefCode: 'RX-551092',
    patientNationalId: '2291029381',
    patientName: 'حسین جلالی',
    policyNumber: 'POL-55410-D',
    organizationName: 'بیمه تأمین اجتماعی',
    supplementaryInsuranceName: 'بیمه دانا',
    pharmacyName: 'داروخانه شبانه‌روزی دکتر صبوری',
    pharmacyCode: 'PH-11029',
    specialDisease: 'DIALYSIS',
    status: 'VOIDED',
    voidReason: 'انصراف بیمار و عدم تحویل داروی تحویل‌نشده پس از گذر از پنجره زمان تحویل',
    createdAt: '۱۴۰۵/۰۵/۱۶ - ۱۴:۲۰',
    updatedAt: '۱۴۰۵/۰۵/۱۶ - ۱۵:۱۰',
    totalGrossPrice: 38000000,
    totalBaseShare: 34200000,
    totalSupplementaryShare: 380000,
    totalPatientShare: 3420000,
    items: [
      {
        id: 'item-501',
        drugCode: 'IRC-9910283',
        genericName: 'آمپول اریتروپویتین ۴۰۰۰ واحد (Erythropoietin 4000 IU)',
        prescribedQuantity: 10,
        unit: 'سرنگ آماده',
        officialBasePrice: 38000000,
        baseInsuranceShare: 34200000,
        supplementaryInsuranceShare: 380000,
        netPatientShare: 3420000,
        isCoveredByBase: true
      }
    ]
  },
  {
    id: 'CLM-2026-8846',
    orderId: 'ORD-9935',
    prescriptionRefCode: 'RX-339102',
    patientNationalId: '0078192039',
    patientName: 'افسانه بهرامی',
    policyNumber: 'POL-88392-M',
    organizationName: 'بیمه سلامت ایران',
    supplementaryInsuranceName: 'بیمه ایران',
    pharmacyName: 'داروخانه دکتر حیدری',
    pharmacyCode: 'PH-44019',
    specialDisease: 'NONE',
    status: 'PENDING',
    createdAt: '۱۴۰۵/۰۵/۱۸ - ۱۱:۵۰',
    updatedAt: '۱۴۰۵/۰۵/۱۸ - ۱۱:۵۰',
    totalGrossPrice: 16800000,
    totalBaseShare: 11760000,
    totalSupplementaryShare: 3360000,
    totalPatientShare: 1680000,
    items: [
      {
        id: 'item-601',
        drugCode: 'IRC-1120938',
        genericName: 'قرص پنتوپرازول ۴۰ میلی‌گرم (Pantoprazole 40mg)',
        prescribedQuantity: 60,
        unit: 'عدد',
        officialBasePrice: 6800000,
        baseInsuranceShare: 4760000,
        supplementaryInsuranceShare: 1360000,
        netPatientShare: 680000,
        isCoveredByBase: true
      },
      {
        id: 'item-602',
        drugCode: 'IRC-8830192',
        genericName: 'مکمل کلسیم د۳ + منیزیم (Calcium D3 Supplement)',
        prescribedQuantity: 2,
        unit: 'قوتی',
        officialBasePrice: 10000000,
        baseInsuranceShare: 7000000,
        supplementaryInsuranceShare: 2000000,
        netPatientShare: 1000000,
        isCoveredByBase: true
      }
    ]
  }
];

export const INITIAL_SETTLEMENTS: SettlementRecord[] = [
  {
    id: 'SET-2026-001',
    orderId: 'ORD-9918',
    claimId: 'CLM-2026-8843',
    date: '۱۴۰۵/۰۵/۱۸',
    pharmacyName: 'داروخانه مرکزی هلال احمر',
    pharmacyCode: 'PH-00100',
    baseShareAmount: 73800000,
    supplementaryShareAmount: 8200000,
    totalCoveredAmount: 82000000,
    status: 'SETTLED',
    transactionRef: 'TRX-993810294'
  },
  {
    id: 'SET-2026-002',
    orderId: 'ORD-9901',
    claimId: 'CLM-2026-8830',
    date: '۱۴۰۵/۰۵/۱۸',
    pharmacyName: 'داروخانه شبانه‌روزی دکتر ابراهیمی',
    pharmacyCode: 'PH-10492',
    baseShareAmount: 18500000,
    supplementaryShareAmount: 4200000,
    totalCoveredAmount: 22700000,
    status: 'RETURN_WINDOW_3H'
  },
  {
    id: 'SET-2026-003',
    orderId: 'ORD-9882',
    claimId: 'CLM-2026-8812',
    date: '۱۴۰۵/۰۵/۱۷',
    pharmacyName: 'داروخانه تخصصی بیمارستان شریعتی',
    pharmacyCode: 'PH-00291',
    baseShareAmount: 112000000,
    supplementaryShareAmount: 28000000,
    totalCoveredAmount: 140000000,
    status: 'PENDING'
  },
  {
    id: 'SET-2026-004',
    orderId: 'ORD-9870',
    claimId: 'CLM-2026-8805',
    date: '۱۴۰۵/۰۵/۱۷',
    pharmacyName: 'داروخانه دکتر صبوری',
    pharmacyCode: 'PH-11029',
    baseShareAmount: 45000000,
    supplementaryShareAmount: 12000000,
    totalCoveredAmount: 57000000,
    status: 'SETTLED',
    transactionRef: 'TRX-882019381'
  },
  {
    id: 'SET-2026-005',
    orderId: 'ORD-9854',
    claimId: 'CLM-2026-8790',
    date: '۱۴۰۵/۰۵/۱۶',
    pharmacyName: 'داروخانه دکتر کریمی',
    pharmacyCode: 'PH-33019',
    baseShareAmount: 31000000,
    supplementaryShareAmount: 8500000,
    totalCoveredAmount: 39500000,
    status: 'SETTLED',
    transactionRef: 'TRX-771029381'
  }
];

export const INITIAL_TICKETS: SupportTicket[] = [
  {
    id: 'TCK-101',
    ticketNumber: 'TK-88102',
    category: 'PRICING_DISCREPANCY',
    severity: 'HIGH',
    subject: 'مغایرت قیمت مصوب انسولین نوورپید در سامانه دارویی سازمان غذا و دارو',
    claimId: 'CLM-2026-8841',
    status: 'IN_PROGRESS',
    createdAt: '۱۴۰۵/۰۵/۱۸ - ۰۹:۴۵',
    updatedAt: '۱۴۰۵/۰۵/۱۸ - ۱۰:۱۵',
    messages: [
      {
        id: 'msg-1',
        sender: 'EXPERT',
        senderName: 'دکتر مریم علوی (کارشناس بیمه)',
        text: 'با سلام، قیمت ثبت شده برای انسولین قلمی نوورپید با آخرین بخشنامه قیمت‌گذاری سازمان غذا و دارو به شماره ۴۰۵/۹۹۲۱ مغایرت ۱۰ درصدی دارد. لطفاً استعلام قیمت ژنریک اصلاح شود.',
        timestamp: '۱۴۰۵/۰۵/۱۸ - ۰۹:۴۵'
      },
      {
        id: 'msg-2',
        sender: 'SUPPORT',
        senderName: 'پشتیبانی فنی سامانه FrictionlessCare',
        text: 'درود بر شما. درخواست استعلام به دفتر بهداشت و بیمه سازمان ارسال شد. تا ساعت ۱۲ امروز به‌روزرسانی قیمت اعمال می‌گردد.',
        timestamp: '۱۴۰۵/۰۵/۱۸ - ۱۰:۱۵'
      }
    ]
  },
  {
    id: 'TCK-102',
    ticketNumber: 'TK-88094',
    category: 'SPECIAL_DISEASE_COVERAGE',
    severity: 'CRITICAL',
    subject: 'عدم اعمال سقف پوشش ۹۵ درصدی برای بیمار دیابتی کد ملی ۰۰۱۸۴۹۳۸۲۱',
    claimId: 'CLM-2026-8841',
    status: 'NEW',
    createdAt: '۱۴۰۵/۰۵/۱۸ - ۱۱:۰۵',
    updatedAt: '۱۴۰۵/۰۵/۱۸ - ۱۱:۰۵',
    messages: [
      {
        id: 'msg-3',
        sender: 'EXPERT',
        senderName: 'دکتر مریم علوی (کارشناس بیمه)',
        text: 'مدارک صندوق بیماران خاص بیمار تایید شده است اما سهم بیمه تکمیلی به طور خودکار استعلام نشده است.',
        timestamp: '۱۴۰۵/۰۵/۱۸ - ۱۱:۰۵'
      }
    ]
  }
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'ntf-1',
    title: 'پرونده جدید در انتظار بررسی',
    message: 'پرونده CLM-2026-8842 جهت ارزیابی به کارتابل شما منتقل گردید.',
    timestamp: '۱۰ دقیقه پیش',
    type: 'HIGH_VALUE',
    read: false,
    claimId: 'CLM-2026-8842'
  },
  {
    id: 'ntf-2',
    title: 'پرونده با مبلغ بالا نیاز به تایید کارشناس ارشد',
    message: 'پرونده CLM-2026-8843 با ارزش ۸۲,۰۰۰,۰۰۰ ریال به کارتابل شما ارجاع گردید.',
    timestamp: '۴۵ دقیقه پیش',
    type: 'HIGH_VALUE',
    read: false,
    claimId: 'CLM-2026-8843'
  },
  {
    id: 'ntf-3',
    title: 'پاسخ تیکت پشتیبانی شماره TK-88102',
    message: 'تیم پشتیبانی فنی پاسخی برای تیکت مغایرت قیمت ارسال نمود.',
    timestamp: '۲ ساعت پیش',
    type: 'TICKET_REPLY',
    read: true
  }
];

export const INITIAL_SERVERS: ServerStatusItem[] = [
  {
    id: 'srv-1',
    name: 'سامانه بیمه سلامت ایران (نسخه الکترونیک IHIO)',
    code: 'BASE_HEALTH',
    category: 'BASE',
    status: 'ONLINE',
    latencyMs: 42,
    lastSyncTime: 'همین الان',
    uptime24h: 99.9,
    endpointUrl: 'https://api.ihio.gov.ir/v2/rx/adjudicate'
  },
  {
    id: 'srv-2',
    name: 'سامانه بیمه تأمین اجتماعی (E-Prescription Tamin)',
    code: 'TAMIN_SOC',
    category: 'BASE',
    status: 'ONLINE',
    latencyMs: 88,
    lastSyncTime: '۱ دقیقه پیش',
    uptime24h: 99.4,
    endpointUrl: 'https://ep.tamin.ir/api/v1/claims'
  },
  {
    id: 'srv-3',
    name: 'سازمان خدمات درمانی نیروهای مسلح (ساتا)',
    code: 'ARMED_FORCES',
    category: 'BASE',
    status: 'SLOW',
    latencyMs: 340,
    lastSyncTime: '۳ دقیقه پیش',
    uptime24h: 97.2,
    endpointUrl: 'https://sata.ir/api/claims/verify'
  },
  {
    id: 'srv-4',
    name: 'بیمه تکمیلی دانا (استعلام آنی آنلاین)',
    code: 'DANA_SUPP',
    category: 'SUPPLEMENTARY',
    status: 'ONLINE',
    latencyMs: 65,
    lastSyncTime: 'همین الان',
    uptime24h: 99.8,
    endpointUrl: 'https://api.dana-insurance.ir/claims/supplementary'
  },
  {
    id: 'srv-5',
    name: 'بیمه تکمیلی ایران (درگاه مرکزی اسناد)',
    code: 'IRAN_INS',
    category: 'SUPPLEMENTARY',
    status: 'ONLINE',
    latencyMs: 92,
    lastSyncTime: '۲ دقیقه پیش',
    uptime24h: 99.1,
    endpointUrl: 'https://iraninsurance.ir/api/adjudication'
  },
  {
    id: 'srv-6',
    name: 'بیمه تکمیلی البرز & دی (درگاه یکپارچه)',
    code: 'ALBORZ_DAY',
    category: 'SUPPLEMENTARY',
    status: 'OFFLINE',
    latencyMs: 0,
    lastSyncTime: '۱۵ دقیقه پیش (قطع ارتباط)',
    uptime24h: 92.5,
    endpointUrl: 'https://hub.alborzinsurance.ir/rx'
  }
];

