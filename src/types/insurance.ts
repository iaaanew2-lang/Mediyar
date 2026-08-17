export type ClaimStatus = 
  | 'PENDING'          // در انتظار بررسی
  | 'APPROVED'         // تأییدشده
  | 'REJECTED'         // ردشده
  | 'VOIDED';          // باطل‌شده

export type SpecialDiseaseType = 
  | 'NONE'             // عادی
  | 'DIABETES_T2'      // دیابت نوع ۲
  | 'DIALYSIS'         // دیالیز و بیماران کلیوی
  | 'MS'               // ام‌اس
  | 'CANCER'           // بیماران سرطانی و شیمی‌درمانی
  | 'HEMOPHILIA';      // هموفیلی و تالاسمی

export interface DrugLineItem {
  id: string;
  drugCode: string;             // کد IRC / کد ژنریک
  genericName: string;          // نام ژنریک دارو (فارسی / انگلیسی)
  prescribedQuantity: number;    // تعداد تجویز شده
  unit: string;                 // واحد (عدد، بسته، قلم، آمپول)
  officialBasePrice: number;    // قیمت مصوب سازمان غذا و دارو (ریال)
  baseInsuranceShare: number;   // سهم بیمه پایه
  supplementaryInsuranceShare: number; // سهم بیمه تکمیلی
  netPatientShare: number;       // سهم نهایی پرداخت بیمار
  isCoveredByBase: boolean;     // آیا تحت پوشش بیمه پایه است؟
  notes?: string;
}

export interface ClaimRecord {
  id: string;                    // شناسه پرونده (مثلا CLM-2026-8841)
  orderId: string;               // شناسه سفارش (ORD-9912)
  prescriptionRefCode: string;   // کد رهگیری نسخه الکترونیک (RX-774019)
  patientNationalId: string;     // کد ملی بیمار
  patientName: string;           // نام و نام خانوادگی بیمار
  policyNumber: string;          // شماره بیمه‌نامه
  organizationName: string;      // بیمه‌گر پایه (سلامت، تامین اجتماعی، نیروهای مسلح)
  supplementaryInsuranceName: string; // بیمه‌گر تکمیلی (دانا، ایران، البرز، دی)
  pharmacyName: string;          // نام داروخانه
  pharmacyCode: string;          // کد نظام پزشکی / کد داروخانه
  specialDisease: SpecialDiseaseType; // نوع بیماری خاص/صندوق خاص
  status: ClaimStatus;
  createdAt: string;             // تاریخ و زمان ارسال
  updatedAt: string;
  authorizationId?: string;      // کد رهگیری تأیید پرداخت بیمه (AUTH-2026-XXXX)
  rejectionReason?: string;      // علت رد درخواست
  voidReason?: string;           // علت ابطال
  items: DrugLineItem[];
  totalGrossPrice: number;       // جمع کل قیمت داروها
  totalBaseShare: number;        // مجموع سهم بیمه پایه
  totalSupplementaryShare: number; // مجموع سهم بیمه تکمیلی
  totalPatientShare: number;     // مجموع سهم بیمار
  expertNotes?: string;          // یادداشت کارشناسی
  assignedExpertId?: string;
}

export interface ExpertUser {
  id: string;
  expertCode: string;
  fullName: string;
  title: string;                 // e.g. کارشناس ارشد ارزیابی اسناد دارویی
  organization: string;          // e.g. سازمان بیمه سلامت ایران
  organizationCode: string;
  role: 'SENIOR_EXPERT' | 'FINANCIAL_AUDITOR' | 'MEDICAL_DIRECTOR';
  avatarUrl?: string;
  reviewedTodayCount: number;
  approvedAmountMonth: number;
  email: string;
}

export interface SettlementRecord {
  id: string;
  orderId: string;
  claimId: string;
  date: string;
  pharmacyName: string;
  pharmacyCode: string;
  baseShareAmount: number;
  supplementaryShareAmount: number;
  totalCoveredAmount: number;
  status: 'SETTLED' | 'PENDING' | 'RETURN_WINDOW_3H'; // تسویه‌شده | در انتظار تسویه | در بازه مرجوعی - ۳ ساعت
  transactionRef?: string;
}

export interface SupportTicket {
  id: string;
  ticketNumber: string;
  category: 'PRICING_DISCREPANCY' | 'ELECTRONIC_PRESCRIPTION_CODE' | 'SUPPLEMENTARY_LIMIT' | 'SPECIAL_DISEASE_COVERAGE' | 'OTHER';
  severity: 'NORMAL' | 'HIGH' | 'CRITICAL';
  subject: string;
  claimId?: string;
  status: 'NEW' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED';
  createdAt: string;
  updatedAt: string;
  messages: {
    id: string;
    sender: 'EXPERT' | 'SUPPORT';
    senderName: string;
    text: string;
    timestamp: string;
  }[];
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  type: 'HIGH_VALUE' | 'TICKET_REPLY' | 'SYSTEM';
  read: boolean;
  claimId?: string;
}

export interface ServerStatusItem {
  id: string;
  name: string; // e.g. سامانه بیمه سلامت (E-Health), سامانه تامین اجتماعی, نیروهای مسلح, بیمه دانا, بیمه ایران
  code: string; // e.g. BASE_HEALTH, TAMIN_SOC, ARMED_FORCES, DANA_SUPP, IRAN_INS
  category: 'BASE' | 'SUPPLEMENTARY';
  status: 'ONLINE' | 'SLOW' | 'OFFLINE';
  latencyMs: number;
  lastSyncTime: string;
  uptime24h: number; // percentage e.g. 99.8
  endpointUrl: string;
}
