export type OrderStatus =
  | 'PENDING_REVIEW' // در انتظار بررسی موجودی
  | 'QUOTED' // اعلام موجودی شده (در انتظار انتخاب بیمار)
  | 'SUBSTITUTION_PENDING' // در انتظار تأیید جایگزینی توسط بیمار
  | 'PREPARING' // در حال آماده‌سازی و بسته‌بندی
  | 'READY_FOR_DISPATCH' // آماده تحویل به پیک
  | 'DISPATCHED' // تحویل پیک شده / در راه
  | 'DELIVERED_HOLD_RETURN' // تحویل‌شده (در مهلت ۳ ساعته مرجوعی)
  | 'COMPLETED_EDR' // ثبت نهایی EDR و آماده تسویه
  | 'REROUTED'; // ارجاع مجدد به‌علت عدم موجودی واقعی

export type InsuranceType = 'TAMIN' | 'SALAMAT' | 'ARMED_FORCES' | 'NONE';

export interface MedicineItem {
  id: string;
  nameFa: string;
  genericName: string;
  dosage: string;
  quantity: number;
  unit: string;
  requiresColdChain: boolean;
  isAvailable: boolean;
  expiryVerified: boolean;
  approvedUnitPrice: number;
  isSubstituted: boolean;
  substituteBrandFa?: string;
  substitutePriceDiff?: number; // e.g. +15000 Tomans
  brandOrigin?: 'IRANIAN' | 'FOREIGN';
}

export interface PrescriptionOrder {
  id: string;
  prescriptionCode: string;
  patientCode: string; // PAT-88491 (Privacy protected)
  patientMaskedNationalId: string; // 001****391
  patientRegion: string;
  insuranceName: string;
  insuranceType: InsuranceType;
  supplementaryInsurance?: string;
  createdAt: string; // ISO string or human string
  remainingSeconds: number; // For live response timer (e.g. 300 seconds)
  softHoldRemainingSeconds?: number; // Reservation timer (15 mins = 900s)
  returnWindowRemainingSeconds?: number; // 3 hours = 10800s
  items: MedicineItem[];
  status: OrderStatus;
  hasColdChain: boolean;
  totalAmount: number;
  patientShare: number;
  baseInsuranceShare: number;
  supplementaryInsuranceShare: number;
  courierDetails?: {
    name: string;
    phone: string;
    vehiclePlate: string;
    hasColdBag: boolean;
    securityCode: string; // 4-digit delivery security code
  };
  edrRefCode?: string;
  isDeliveryDocumentStamped?: boolean;
  deliveryDocumentStampedAt?: string;
  stampedByPharmacist?: string;
  settlementStatus: 'PENDING_SETTLEMENT' | 'SETTLED';
}

export interface FinanceTransaction {
  id: string;
  orderId: string;
  prescriptionCode: string;
  date: string;
  patientShare: number;
  baseInsuranceShare: number;
  supplementaryInsuranceShare: number;
  totalAmount: number;
  insuranceType: string;
  edrVerified: boolean;
  settlementStatus: 'PENDING_SETTLEMENT' | 'SETTLED';
  settlementBatchId?: string;
}

export interface MonthlySettlementStatement {
  id: string;
  monthName: string; // e.g. "مرداد ۱۴۰۵"
  year: number;
  totalOrdersCount: number;
  totalAmount: number;
  patientSharePaid: number;
  baseInsurancePayout: number;
  supplementaryInsurancePayout: number;
  payoutDate: string;
  referenceNumber: string; // شماره پیگیری پایا / ساتنا
  status: 'PAID' | 'PROCESSING';
}

export interface PharmacyProfile {
  id: string;
  nameFa: string;
  licenseNumber: string;
  managerName: string;
  nationalId: string;
  medicalCouncilCode: string;
  addressFa: string;
  city: string;
  zone: string;
  phone: string;
  operatingHours: string;
  isNightShift: boolean;
  hasColdChainCapability: boolean;
  iban: string;
  bankName: string;
  isApprovedByAdmin: boolean;
  activeContracts: {
    id: string;
    nameFa: string;
    isActive: boolean;
    contractCode: string;
  }[];
}

export interface SystemNotification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  type: 'NEW_ORDER' | 'PATIENT_ACCEPTED' | 'COURIER_ARRIVED' | 'SETTLEMENT_PAID' | 'SYSTEM_ALERT';
  isRead: boolean;
}
