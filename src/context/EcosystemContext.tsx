import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { 
  AppStep, 
  MainTab, 
  RegisterErrorType, 
  UserProfileData, 
  PrescriptionDrugItem, 
  PharmacyPackage, 
  OrderRecord, 
  WalletTransaction, 
  MedicalRecord, 
  DeliveryAddress, 
  DeliveryMode 
} from '../types';
import { 
  PrescriptionOrder, 
  OrderStatus as PharmacyOrderStatus, 
  PharmacyProfile, 
  FinanceTransaction, 
  MonthlySettlementStatement, 
  SystemNotification 
} from '../types/pharmacy';
import { 
  ClaimRecord, 
  ClaimStatus, 
  DrugLineItem, 
  ExpertUser, 
  SettlementRecord, 
  SupportTicket as InsuranceSupportTicket, 
  NotificationItem as InsuranceNotificationItem, 
  ServerStatusItem, 
  SpecialDiseaseType 
} from '../types/insurance';
import {
  AuthenticatedUser as AdminUser,
  Order as AdminOrder,
  PharmacyVerification as AdminPharmacyVerification,
  InsuranceExpert as AdminInsuranceExpert,
  SystemConfig as AdminSystemConfig,
  SupportTicket as AdminSupportTicket,
  StandardEvent,
  SupportNavTab,
  AdminNavTab
} from '../types/fsd';
import { 
  INITIAL_PRESCRIPTION_ITEMS, 
  MOCK_PHARMACY_PACKAGES, 
  INITIAL_ORDERS, 
  INITIAL_TRANSACTIONS, 
  INITIAL_MEDICAL_RECORD, 
  INITIAL_SAVED_ADDRESSES 
} from '../data/mockData';
import { 
  initialPharmacyProfile, 
  initialOrders as initialPharmacyOrders, 
  initialFinanceTransactions, 
  initialMonthlySettlements, 
  initialNotifications as initialPharmacyNotifications 
} from '../data/pharmacyMockData';
import { 
  INITIAL_EXPERTS, 
  ORGANIZATIONS, 
  INITIAL_CLAIMS, 
  INITIAL_SETTLEMENTS, 
  INITIAL_TICKETS, 
  INITIAL_NOTIFICATIONS, 
  INITIAL_SERVERS 
} from '../data/insuranceMockData';
import {
  DEMO_SUPPORT_USER,
  DEMO_ADMIN_USER,
  INITIAL_ORDERS as INITIAL_ADMIN_ORDERS,
  INITIAL_PHARMACIES as INITIAL_ADMIN_PHARMACIES,
  INITIAL_EXPERTS as INITIAL_ADMIN_EXPERTS,
  INITIAL_TICKETS as INITIAL_ADMIN_TICKETS,
  INITIAL_SYSTEM_CONFIG as INITIAL_ADMIN_SYSTEM_CONFIG,
  INITIAL_AUDIT_TRAIL as INITIAL_ADMIN_AUDIT_TRAIL
} from '../data/adminMockData';
import { dispatchStandardEvent, EmitEventParams } from '../services/eventEngine';

export type PortalMode = 'patient' | 'pharmacy' | 'insurance' | 'admin';

export interface AuditTrailEvent {
  id: string;
  timestamp: string;
  category: 'PATIENT' | 'PHARMACY' | 'COURIER' | 'SYSTEM' | 'FINANCE' | 'INSURANCE' | 'ADMIN' | 'SUPPORT';
  eventType: string;
  summary: string;
  details?: Record<string, any>;
  actor: string;
  orderId?: string;
}

interface EcosystemContextType {
  // Portal Navigation
  activePortal: PortalMode;
  setActivePortal: (portal: PortalMode) => void;

  // Patient State
  patientStep: AppStep;
  setPatientStep: (step: AppStep) => void;
  isOffline: boolean;
  setIsOffline: (offline: boolean) => void;
  registerError: RegisterErrorType;
  setRegisterError: (err: RegisterErrorType) => void;
  hasActiveSession: boolean;
  setHasActiveSession: (active: boolean) => void;
  otpAttempts: number;
  setOtpAttempts: (count: number) => void;
  userProfile: UserProfileData;
  setUserProfile: React.Dispatch<React.SetStateAction<UserProfileData>>;
  savedAddresses: DeliveryAddress[];
  setSavedAddresses: React.Dispatch<React.SetStateAction<DeliveryAddress[]>>;
  selectedAddress: DeliveryAddress;
  setSelectedAddress: (addr: DeliveryAddress) => void;
  selectedDeliveryMode: DeliveryMode;
  setSelectedDeliveryMode: (mode: DeliveryMode) => void;
  prescriptionItems: PrescriptionDrugItem[];
  setPrescriptionItems: React.Dispatch<React.SetStateAction<PrescriptionDrugItem[]>>;
  patientOrders: OrderRecord[];
  setPatientOrders: React.Dispatch<React.SetStateAction<OrderRecord[]>>;
  patientTransactions: WalletTransaction[];
  setPatientTransactions: React.Dispatch<React.SetStateAction<WalletTransaction[]>>;
  medicalRecord: MedicalRecord;
  setMedicalRecord: React.Dispatch<React.SetStateAction<MedicalRecord>>;
  selectedPackage: PharmacyPackage;
  setSelectedPackage: (pkg: PharmacyPackage) => void;
  payableAmount: number;
  setPayableAmount: (amt: number) => void;

  // Pharmacy State
  isPharmacyOpen: boolean;
  setIsPharmacyOpen: (open: boolean) => void;
  pharmacyProfile: PharmacyProfile;
  setPharmacyProfile: React.Dispatch<React.SetStateAction<PharmacyProfile>>;
  pharmacyOrders: PrescriptionOrder[];
  setPharmacyOrders: React.Dispatch<React.SetStateAction<PrescriptionOrder[]>>;
  pharmacyFinanceTransactions: FinanceTransaction[];
  setPharmacyFinanceTransactions: React.Dispatch<React.SetStateAction<FinanceTransaction[]>>;
  pharmacyMonthlySettlements: MonthlySettlementStatement[];
  pharmacyNotifications: SystemNotification[];
  setPharmacyNotifications: React.Dispatch<React.SetStateAction<SystemNotification[]>>;
  pharmacyActiveTab: string;
  setPharmacyActiveTab: (tab: string) => void;
  isPharmacyAuthenticated: boolean;
  setIsPharmacyAuthenticated: (auth: boolean) => void;
  selectedOrderForReview: PrescriptionOrder | null;
  setSelectedOrderForReview: (ord: PrescriptionOrder | null) => void;

  // Insurance State
  insuranceClaims: ClaimRecord[];
  setInsuranceClaims: React.Dispatch<React.SetStateAction<ClaimRecord[]>>;
  insuranceSettlements: SettlementRecord[];
  setInsuranceSettlements: React.Dispatch<React.SetStateAction<SettlementRecord[]>>;
  insuranceTickets: InsuranceSupportTicket[];
  setInsuranceTickets: React.Dispatch<React.SetStateAction<InsuranceSupportTicket[]>>;
  insuranceNotifications: InsuranceNotificationItem[];
  setInsuranceNotifications: React.Dispatch<React.SetStateAction<InsuranceNotificationItem[]>>;
  insuranceServers: ServerStatusItem[];
  setInsuranceServers: React.Dispatch<React.SetStateAction<ServerStatusItem[]>>;
  insuranceCurrentExpert: ExpertUser;
  setInsuranceCurrentExpert: React.Dispatch<React.SetStateAction<ExpertUser>>;
  insuranceSelectedOrg: string;
  setInsuranceSelectedOrg: React.Dispatch<React.SetStateAction<string>>;
  isInsuranceAuthenticated: boolean;
  setIsInsuranceAuthenticated: React.Dispatch<React.SetStateAction<boolean>>;
  insuranceActiveTab: string;
  setInsuranceActiveTab: (tab: string) => void;
  selectedClaimForDetail: ClaimRecord | null;
  setSelectedClaimForDetail: (claim: ClaimRecord | null) => void;

  // Admin & Support State
  adminCurrentUser: AdminUser | null;
  setAdminCurrentUser: React.Dispatch<React.SetStateAction<AdminUser | null>>;
  adminActiveSupportTab: SupportNavTab;
  setAdminActiveSupportTab: (tab: SupportNavTab) => void;
  adminActiveAdminTab: AdminNavTab;
  setAdminActiveAdminTab: (tab: AdminNavTab) => void;
  adminOrders: AdminOrder[];
  setAdminOrders: React.Dispatch<React.SetStateAction<AdminOrder[]>>;
  adminPharmacies: AdminPharmacyVerification[];
  setAdminPharmacies: React.Dispatch<React.SetStateAction<AdminPharmacyVerification[]>>;
  adminExperts: AdminInsuranceExpert[];
  setAdminExperts: React.Dispatch<React.SetStateAction<AdminInsuranceExpert[]>>;
  adminTickets: AdminSupportTicket[];
  setAdminTickets: React.Dispatch<React.SetStateAction<AdminSupportTicket[]>>;
  adminSystemConfig: AdminSystemConfig;
  setAdminSystemConfig: React.Dispatch<React.SetStateAction<AdminSystemConfig>>;
  adminAuditTrail: StandardEvent[];
  setAdminAuditTrail: React.Dispatch<React.SetStateAction<StandardEvent[]>>;
  emitAdminEvent: (params: EmitEventParams) => StandardEvent;

  // Cross-Portal Actions & Orchestration
  submitPrescriptionToPharmacies: (customItems?: PrescriptionDrugItem[]) => void;
  submitPharmacyAvailabilityResponse: (updatedOrder: PrescriptionOrder) => void;
  confirmPatientPayment: (paymentMethod: 'wallet' | 'gateway') => void;
  updatePharmacyOrderStatus: (orderId: string, newStatus: PharmacyOrderStatus) => void;
  stampDeliveryDocument: (orderId: string) => void;
  verifyCourierAndCompleteHandover: (orderId: string, inputCode: string) => { success: boolean; message: string };
  triggerGhostStockReroute: (orderId: string) => void;
  cancelPatientOrder: (orderId: string) => void;
  submitPatientReturnRequest: (orderId: string, reason: string, notes: string) => void;
  addPatientFunds: (amount: number) => void;

  // Insurance Specific Actions
  adjudicateInsuranceClaim: (claimId: string, decision: 'APPROVE' | 'REJECT', payload?: { reason?: string; expertNotes?: string }) => void;
  voidInsuranceClaim: (orderId: string, voidReason?: string) => void;
  finalizeInsuranceSettlement: (claimId: string) => void;
  addInsuranceTicket: (ticket: InsuranceSupportTicket) => void;
  addInsuranceTicketMessage: (ticketId: string, text: string) => void;

  // Audit Logs
  auditEvents: AuditTrailEvent[];
  logAuditEvent: (event: Omit<AuditTrailEvent, 'id' | 'timestamp'>) => void;

  // Scenarios Jumpers for quick testing
  runScenario: (scenario: 'new_request' | 'priced_ready' | 'paid_preparing' | 'ready_dispatch' | 'completed_edr' | 'claim_approved' | 'settled_insurance' | 'admin_refund_exception' | 'admin_verify_pharmacy') => void;
}

const EcosystemContext = createContext<EcosystemContextType | null>(null);

export const useEcosystem = () => {
  const context = useContext(EcosystemContext);
  if (!context) {
    throw new Error('useEcosystem must be used within an EcosystemProvider');
  }
  return context;
};

export const EcosystemProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Global Portal Mode
  const [activePortal, setActivePortal] = useState<PortalMode>('patient');

  // Patient State
  const [patientStep, setPatientStep] = useState<AppStep>('landing');
  const [isOffline, setIsOffline] = useState<boolean>(false);
  const [registerError, setRegisterError] = useState<RegisterErrorType>('none');
  const [hasActiveSession, setHasActiveSession] = useState<boolean>(true);
  const [otpAttempts, setOtpAttempts] = useState<number>(0);

  const [userProfile, setUserProfile] = useState<UserProfileData>({
    fullName: 'علی حسینی',
    nationalId: '۰۰۱۲۳۴۵۶۷۸',
    mobile: '۰۹۱۲۳۴۵۶۷۸۹',
    birthDate: '۱۳۷۲/۰۵/۱۴',
    gender: 'مرد',
    specialPatientStatus: 'بیمار خاص (دیابت نوع ۲)',
    baseInsurance: 'بیمه تامین اجتماعی',
    complementaryInsurance: 'بیمه تکمیلی دانا',
    verifiedAt: '۱۴۰۳/۰۵/۲۰',
    walletBalance: 500000,
    savedAddresses: INITIAL_SAVED_ADDRESSES,
  });

  const [savedAddresses, setSavedAddresses] = useState<DeliveryAddress[]>(INITIAL_SAVED_ADDRESSES);
  const [selectedAddress, setSelectedAddress] = useState<DeliveryAddress>(INITIAL_SAVED_ADDRESSES[0]);
  const [selectedDeliveryMode, setSelectedDeliveryMode] = useState<DeliveryMode>('courier');

  const [prescriptionItems, setPrescriptionItems] = useState<PrescriptionDrugItem[]>(INITIAL_PRESCRIPTION_ITEMS);
  const [patientOrders, setPatientOrders] = useState<OrderRecord[]>(INITIAL_ORDERS);
  const [patientTransactions, setPatientTransactions] = useState<WalletTransaction[]>(INITIAL_TRANSACTIONS);
  const [medicalRecord, setMedicalRecord] = useState<MedicalRecord>(INITIAL_MEDICAL_RECORD);

  const [selectedPackage, setSelectedPackage] = useState<PharmacyPackage>(MOCK_PHARMACY_PACKAGES[0]);
  const [payableAmount, setPayableAmount] = useState<number>(64500);

  // Pharmacy State
  const [isPharmacyOpen, setIsPharmacyOpen] = useState<boolean>(true);
  const [pharmacyProfile, setPharmacyProfile] = useState<PharmacyProfile>(initialPharmacyProfile);
  const [pharmacyOrders, setPharmacyOrders] = useState<PrescriptionOrder[]>(initialPharmacyOrders);
  const [pharmacyFinanceTransactions, setPharmacyFinanceTransactions] = useState<FinanceTransaction[]>(initialFinanceTransactions);
  const [pharmacyMonthlySettlements] = useState<MonthlySettlementStatement[]>(initialMonthlySettlements);
  const [pharmacyNotifications, setPharmacyNotifications] = useState<SystemNotification[]>(initialPharmacyNotifications);
  const [pharmacyActiveTab, setPharmacyActiveTab] = useState<string>('dashboard');
  const [isPharmacyAuthenticated, setIsPharmacyAuthenticated] = useState<boolean>(true);
  const [selectedOrderForReview, setSelectedOrderForReview] = useState<PrescriptionOrder | null>(null);

  // Insurance State
  const [insuranceClaims, setInsuranceClaims] = useState<ClaimRecord[]>(INITIAL_CLAIMS);
  const [insuranceSettlements, setInsuranceSettlements] = useState<SettlementRecord[]>(INITIAL_SETTLEMENTS);
  const [insuranceTickets, setInsuranceTickets] = useState<InsuranceSupportTicket[]>(INITIAL_TICKETS);
  const [insuranceNotifications, setInsuranceNotifications] = useState<InsuranceNotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [insuranceServers, setInsuranceServers] = useState<ServerStatusItem[]>(INITIAL_SERVERS);
  const [insuranceCurrentExpert, setInsuranceCurrentExpert] = useState<ExpertUser>(INITIAL_EXPERTS[0]);
  const [insuranceSelectedOrg, setInsuranceSelectedOrg] = useState<string>(ORGANIZATIONS[0]);
  const [isInsuranceAuthenticated, setIsInsuranceAuthenticated] = useState<boolean>(true);
  const [insuranceActiveTab, setInsuranceActiveTab] = useState<string>('dashboard');
  const [selectedClaimForDetail, setSelectedClaimForDetail] = useState<ClaimRecord | null>(null);

  // Admin & Support State
  const [adminCurrentUser, setAdminCurrentUser] = useState<AdminUser | null>(DEMO_SUPPORT_USER);
  const [adminActiveSupportTab, setAdminActiveSupportTab] = useState<SupportNavTab>('SUPPORT_DASHBOARD');
  const [adminActiveAdminTab, setAdminActiveAdminTab] = useState<AdminNavTab>('ADMIN_PIPELINE');
  const [adminOrders, setAdminOrders] = useState<AdminOrder[]>(INITIAL_ADMIN_ORDERS);
  const [adminPharmacies, setAdminPharmacies] = useState<AdminPharmacyVerification[]>(INITIAL_ADMIN_PHARMACIES);
  const [adminExperts, setAdminExperts] = useState<AdminInsuranceExpert[]>(INITIAL_ADMIN_EXPERTS);
  const [adminTickets, setAdminTickets] = useState<AdminSupportTicket[]>(INITIAL_ADMIN_TICKETS);
  const [adminSystemConfig, setAdminSystemConfig] = useState<AdminSystemConfig>(INITIAL_ADMIN_SYSTEM_CONFIG);
  const [adminAuditTrail, setAdminAuditTrail] = useState<StandardEvent[]>(INITIAL_ADMIN_AUDIT_TRAIL);

  // Audit Trail Events
  const [auditEvents, setAuditEvents] = useState<AuditTrailEvent[]>([
    {
      id: 'EVT-001',
      timestamp: '۱۰ دقیقه پیش',
      category: 'SYSTEM',
      eventType: 'SYSTEM_BOOT',
      summary: 'پلتفرم مدیار راه‌اندازی شد و اتصالات چهار پورتال (کاربری، داروخانه، کارشناسی بیمه و مدیریت کل) فعال گردیدند.',
      actor: 'سیستم مرکزی مدیار'
    }
  ]);

  const logAuditEvent = (evt: Omit<AuditTrailEvent, 'id' | 'timestamp'>) => {
    const timeStr = new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' });
    const newEvent: AuditTrailEvent = {
      id: `EVT-${Date.now().toString().slice(-4)}`,
      timestamp: timeStr,
      ...evt
    };
    setAuditEvents(prev => [newEvent, ...prev]);

    // Also push a normalized StandardEvent into Admin Audit Trail
    const stdEvt: StandardEvent = {
      eventId: `evt_${Date.now()}_${Math.floor(1000 + Math.random() * 9000)}`,
      eventType: 'SYSTEM_CONFIG_UPDATED',
      aggregateId: evt.orderId || 'SYS-001',
      aggregateType: evt.orderId ? 'ORDER' : 'SYSTEM_CONFIG',
      occurredAt: new Date().toISOString(),
      actorId: evt.actor,
      actorType: 'SYSTEM',
      correlationId: `corr_${Math.floor(10000 + Math.random() * 90000)}`,
      idempotencyKey: `idem_${Math.random().toString(36).substring(2, 10)}`,
      payload: {
        category: evt.category,
        eventType: evt.eventType,
        summary: evt.summary,
        details: evt.details
      }
    };
    setAdminAuditTrail(prev => [stdEvt, ...prev]);
  };

  // Live Timer Ticker for Pharmacy Orders
  useEffect(() => {
    const timer = setInterval(() => {
      setPharmacyOrders((prev) =>
        prev.map((ord) => {
          const updated = { ...ord };
          if (updated.remainingSeconds > 0 && updated.status === 'PENDING_REVIEW') {
            updated.remainingSeconds = updated.remainingSeconds - 1;
          }
          if (updated.softHoldRemainingSeconds && updated.softHoldRemainingSeconds > 0 && updated.status === 'QUOTED') {
            updated.softHoldRemainingSeconds = updated.softHoldRemainingSeconds - 1;
          }
          if (updated.returnWindowRemainingSeconds && updated.returnWindowRemainingSeconds > 0 && updated.status === 'DELIVERED_HOLD_RETURN') {
            updated.returnWindowRemainingSeconds = updated.returnWindowRemainingSeconds - 1;
          }
          return updated;
        })
      );
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Admin Event Dispatcher & Cross-Portal Synchronizer
  const emitAdminEvent = (params: EmitEventParams): StandardEvent => {
    if (!adminCurrentUser) {
      throw new Error('No admin user authenticated');
    }

    const event = dispatchStandardEvent(params, {
      setOrders: setAdminOrders,
      setPharmacies: setAdminPharmacies,
      setExperts: setAdminExperts,
      setTickets: setAdminTickets,
      setSystemConfig: setAdminSystemConfig,
      setAuditTrail: setAdminAuditTrail,
      currentUser: adminCurrentUser
    });

    // Cross-Portal Synchronization side effects:
    if (event.eventType === 'REFUND_REQUESTED') {
      const orderId = event.aggregateId;
      const refundAmt = Number(event.payload.approvedAmount) || payableAmount || 145000;

      // Update patient state
      setPatientOrders(prev =>
        prev.map(o => o.id === orderId ? { ...o, status: 'CANCELLED' } : o)
      );
      setUserProfile(prev => ({ ...prev, walletBalance: prev.walletBalance + refundAmt }));
      setPatientTransactions(prev => [
        {
          id: `TX-${Math.floor(1000 + Math.random() * 9000)}`,
          type: 'refund',
          amount: refundAmt,
          title: `استرداد وجه لغو سفارش توسط پشتیبانی (${orderId})`,
          date: 'امروز - همین الان',
          refCode: `REF-${Math.floor(100000 + Math.random() * 900000)}`,
        },
        ...prev
      ]);
      voidInsuranceClaim(orderId, 'لغو و استرداد وجه با تأیید پشتیبان ارشد');
    }

    if (event.eventType === 'RETURN_APPROVED') {
      const orderId = event.aggregateId;
      const refundAmt = Number(event.payload.approvedAmount) || payableAmount || 145000;

      setPatientOrders(prev =>
        prev.map(o => o.id === orderId ? { ...o, status: 'CANCELLED' } : o)
      );
      setUserProfile(prev => ({ ...prev, walletBalance: prev.walletBalance + refundAmt }));
      setPatientTransactions(prev => [
        {
          id: `TX-${Math.floor(1000 + Math.random() * 9000)}`,
          type: 'refund',
          amount: refundAmt,
          title: `استرداد کامل مرجوعی ۳ ساعته (${orderId})`,
          date: 'امروز - همین الان',
          refCode: `RET-${Math.floor(100000 + Math.random() * 900000)}`,
        },
        ...prev
      ]);
      voidInsuranceClaim(orderId, 'مرجوعی دارو و ابطال گواهی بیمه');
    }

    if (event.eventType === 'DISPUTE_RESOLVED') {
      const orderId = event.aggregateId;
      setPatientOrders(prev =>
        prev.map(o => o.id === orderId ? { ...o, status: 'DELIVERED' } : o)
      );
    }

    if (event.eventType === 'EDR_SUBMITTED') {
      const orderId = event.aggregateId;
      setPatientOrders(prev =>
        prev.map(o => o.id === orderId ? { ...o, status: 'DELIVERED' } : o)
      );
      setPharmacyOrders(prev =>
        prev.map(o => o.id === orderId ? { ...o, status: 'COMPLETED_EDR', settlementStatus: 'SETTLED' } : o)
      );
    }

    if (event.eventType === 'PHARMACY_APPROVED') {
      setPharmacyProfile(prev => ({
        ...prev,
        isLicenseVerified: true
      }));
    }

    logAuditEvent({
      category: adminCurrentUser.role === 'SUPER_ADMIN' ? 'ADMIN' : 'SUPPORT',
      eventType: event.eventType,
      summary: `رویداد استاندارد ${event.eventType} بر روی ${event.aggregateType} [${event.aggregateId}] ثبت شد.`,
      actor: adminCurrentUser.name,
      orderId: event.aggregateType === 'ORDER' ? event.aggregateId : undefined,
      details: event.payload
    });

    return event;
  };

  // 1. Submit Prescription to Pharmacy Queue from Patient PWA & Sync to Insurance Queue & Admin Pipeline
  const submitPrescriptionToPharmacies = (customItems?: PrescriptionDrugItem[]) => {
    const itemsToProcess = customItems || prescriptionItems;
    const rxCode = `RX-${Math.floor(10000 + Math.random() * 90000)}`;

    const pharmacyItems = itemsToProcess.map((item, idx) => ({
      id: `MED-${Date.now()}-${idx}`,
      nameFa: item.name,
      genericName: item.genericName,
      dosage: item.dosage,
      quantity: item.quantity,
      unit: 'بسته',
      requiresColdChain: item.genericName.toLowerCase().includes('insulin') || item.name.includes('انسولین'),
      isAvailable: true,
      expiryVerified: true,
      approvedUnitPrice: item.selectedBrand === 'foreign' ? item.foreignPrice : item.iranianPrice,
      isSubstituted: false,
      brandOrigin: (item.selectedBrand === 'foreign' ? 'FOREIGN' : 'IRANIAN') as 'IRANIAN' | 'FOREIGN'
    }));

    const hasCold = pharmacyItems.some(i => i.requiresColdChain);
    const total = pharmacyItems.reduce((acc, it) => acc + (it.approvedUnitPrice * it.quantity), 0);
    const baseIns = Math.round(total * 0.7);
    const suppIns = Math.round(total * 0.15);
    const patientShare = total - baseIns - suppIns;

    const newPharmacyOrder: PrescriptionOrder = {
      id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      prescriptionCode: rxCode,
      patientCode: `PAT-${userProfile.nationalId.slice(-4)}`,
      patientMaskedNationalId: `${userProfile.nationalId.slice(0, 3)}****${userProfile.nationalId.slice(-3)}`,
      patientRegion: selectedAddress?.neighborhood || 'تهران - ونک',
      insuranceName: userProfile.baseInsurance,
      insuranceType: 'TAMIN',
      supplementaryInsurance: userProfile.complementaryInsurance,
      createdAt: 'هم‌اکنون',
      remainingSeconds: 300,
      items: pharmacyItems,
      status: 'PENDING_REVIEW',
      hasColdChain: hasCold,
      totalAmount: total,
      patientShare: patientShare,
      baseInsuranceShare: baseIns,
      supplementaryInsuranceShare: suppIns,
      settlementStatus: 'PENDING_SETTLEMENT'
    };

    setPharmacyOrders(prev => [newPharmacyOrder, ...prev]);

    // Construct Line Items
    const claimLineItems: DrugLineItem[] = itemsToProcess.map((item, idx) => {
      const cheapestBase = item.iranianPrice * item.quantity;
      const actualGross = (item.selectedBrand === 'foreign' ? item.foreignPrice : item.iranianPrice) * item.quantity;
      const baseShare = Math.round(cheapestBase * 0.7);
      const suppShare = Math.round(cheapestBase * 0.15);
      const netShare = actualGross - baseShare - suppShare;
      return {
        id: `DL-${Date.now()}-${idx}`,
        drugCode: `IRC-${Math.floor(1000000000 + Math.random() * 9000000000)}`,
        genericName: `${item.name} (${item.genericName})`,
        prescribedQuantity: item.quantity,
        unit: 'بسته',
        officialBasePrice: cheapestBase * 10,
        baseInsuranceShare: baseShare * 10,
        supplementaryInsuranceShare: suppShare * 10,
        netPatientShare: netShare * 10,
        isCoveredByBase: true,
        notes: item.selectedBrand === 'foreign' ? 'انتخاب برند خارجی - مابه‌التفاوت سهم بیمار' : undefined
      };
    });

    const specialDis: SpecialDiseaseType = userProfile.specialPatientStatus?.includes('دیابت') ? 'DIABETES_T2' : 'NONE';

    // Enqueue into Insurance Claims Queue
    const newClaim: ClaimRecord = {
      id: `CLM-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      orderId: newPharmacyOrder.id,
      prescriptionRefCode: rxCode,
      patientNationalId: userProfile.nationalId,
      patientName: userProfile.fullName,
      policyNumber: `POL-${Math.floor(10000 + Math.random() * 90000)}-T`,
      organizationName: userProfile.baseInsurance || 'بیمه تامین اجتماعی',
      supplementaryInsuranceName: userProfile.complementaryInsurance || 'بیمه تکمیلی دانا',
      pharmacyName: pharmacyProfile.nameFa || 'داروخانه دکتر صادقی',
      pharmacyCode: pharmacyProfile.licenseNumber || 'PHA-984210',
      specialDisease: specialDis,
      status: 'PENDING',
      createdAt: 'همین الان',
      updatedAt: 'همین الان',
      items: claimLineItems,
      totalGrossPrice: total * 10,
      totalBaseShare: baseIns * 10,
      totalSupplementaryShare: suppIns * 10,
      totalPatientShare: patientShare * 10,
    };

    setInsuranceClaims(prev => [newClaim, ...prev]);

    // Also push into Admin Orders Pipeline
    const newAdminOrder: AdminOrder = {
      id: newPharmacyOrder.id,
      patientName: userProfile.fullName,
      patientPhone: userProfile.mobile,
      patientAddress: selectedAddress?.fullAddress || 'تهران، ونک، خ ملاصدرا',
      state: 'PHARMACY_RESPONSES_PENDING',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      pharmacyId: 'PHARM-101',
      pharmacyName: pharmacyProfile.nameFa,
      courierId: 'COUR-502',
      courierName: 'پژمان حسینی',
      courierPhone: '09194445566',
      courierStatus: 'AT_PHARMACY',
      totalAmount: total,
      insuranceAmount: baseIns + suppIns,
      patientShare: patientShare,
      paymentMethod: 'INTERNAL_WALLET',
      prescriptionCode: rxCode,
      isColdChain: hasCold
    };
    setAdminOrders(prev => [newAdminOrder, ...prev]);

    logAuditEvent({
      category: 'PATIENT',
      eventType: 'PRESCRIPTION_SUBMITTED_TO_PHARMACY',
      summary: `نسخه ${rxCode} توسط بیمار ثبت و در پایپ‌لاین سراسری مدیار و پنل بیمه قرار گرفت.`,
      actor: userProfile.fullName,
      orderId: newPharmacyOrder.id,
      details: { itemsCount: pharmacyItems.length, totalAmount: total, claimId: newClaim.id }
    });
  };

  // 2. Pharmacist Submits Availability / Substitution Proposal
  const submitPharmacyAvailabilityResponse = (updatedOrder: PrescriptionOrder) => {
    setPharmacyOrders((prev) =>
      prev.map((ord) => (ord.id === updatedOrder.id ? { ...updatedOrder, softHoldRemainingSeconds: 900 } : ord))
    );

    // Update patient package
    setSelectedPackage((prev) => ({
      ...prev,
      realName: pharmacyProfile.nameFa,
      pharmacyName: pharmacyProfile.nameFa,
      fullAddress: pharmacyProfile.addressFa,
      phone: pharmacyProfile.phone,
      totalPatientShare: updatedOrder.patientShare,
    }));
    setPayableAmount(updatedOrder.patientShare + 25000);

    // Update Admin Order Pipeline to PRICED
    setAdminOrders((prev) =>
      prev.map((o) =>
        o.id === updatedOrder.id || o.prescriptionCode === updatedOrder.prescriptionCode
          ? { ...o, state: 'PRICED', updatedAt: new Date().toISOString() }
          : o
      )
    );

    logAuditEvent({
      category: 'PHARMACY',
      eventType: 'AVAILABILITY_AND_PRICE_SUBMITTED',
      summary: `داروخانه اعلام موجودی و فاکتور نسخه ${updatedOrder.prescriptionCode} را تأیید کرد.`,
      actor: pharmacyProfile.managerName,
      orderId: updatedOrder.id,
      details: {
        status: updatedOrder.status,
        patientShare: updatedOrder.patientShare,
        hasSubstitution: updatedOrder.items.some(i => i.isSubstituted)
      }
    });
  };

  // 3. Confirm Patient Payment
  const confirmPatientPayment = (paymentMethod: 'wallet' | 'gateway') => {
    if (paymentMethod === 'wallet') {
      setUserProfile((prev) => ({
        ...prev,
        walletBalance: Math.max(0, prev.walletBalance - payableAmount),
      }));
    }

    const deliveryPin = `${Math.floor(1000 + Math.random() * 9000)}`;

    const newTx: WalletTransaction = {
      id: `TX-${Math.floor(1000 + Math.random() * 9000)}`,
      type: 'debit',
      amount: payableAmount,
      title: `پرداخت آنلاین نسخه الکترونیک`,
      date: 'امروز - همین الان',
      refCode: `TRX-${Math.floor(100000 + Math.random() * 900000)}`,
    };
    setPatientTransactions((prev) => [newTx, ...prev]);

    const newPatientOrder: OrderRecord = {
      id: `RX-${Math.floor(10000 + Math.random() * 90000)}`,
      date: 'امروز - هم‌اکنون',
      doctorName: 'دکتر محمد علوی (متخصص داخلی)',
      pharmacyName: pharmacyProfile.nameFa,
      pharmacyDetails: selectedPackage,
      isPharmacyMasked: false,
      items: prescriptionItems,
      status: 'PREPARING',
      originalBasePrice: 145000,
      baseInsuranceDeduction: 101500,
      compInsuranceDeduction: 29000,
      brandDifference: 0,
      patientOutofPocket: payableAmount,
      deliveryFee: selectedPackage.deliveryFee || 25000,
      deliveryCode: deliveryPin,
      etaMinutes: selectedPackage.estimatedMinutes || 45,
      deliveryAddress: selectedAddress,
      deliveryMode: selectedDeliveryMode,
      courier: selectedDeliveryMode === 'courier' ? {
        name: 'رضا کریمی',
        phone: '۰۹۳۵۱۲۳۴۵۶۷',
        plate: 'ایران ۴۴ / ۷۸۲ ج ۳۱',
        vehicle: 'موتورسیکلت هوندا ۱۲۵ (پیک مجهز به کلدبگ)',
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      } : undefined,
    };
    setPatientOrders((prev) => [newPatientOrder, ...prev]);

    // Move pharmacy order to PREPARING
    setPharmacyOrders((prev) => {
      const match = prev.find((o) => o.status === 'QUOTED' || o.status === 'PENDING_REVIEW');
      if (match) {
        return prev.map((o) =>
          o.id === match.id
            ? {
                ...o,
                status: 'PREPARING',
                courierDetails: {
                  name: 'رضا کریمی',
                  phone: '۰۹۳۵۱۲۳۴۵۶۷',
                  vehiclePlate: '۴۴-۷۸۲ ج ۳۱',
                  hasColdBag: o.hasColdChain,
                  securityCode: deliveryPin
                }
              }
            : o
        );
      }
      return prev;
    });

    // Update Admin Orders to PAID & FULFILLING
    setAdminOrders((prev) =>
      prev.map((o) =>
        o.prescriptionCode === newPatientOrder.id || o.state === 'PRICED' || o.state === 'PHARMACY_RESPONSES_PENDING'
          ? { ...o, state: 'FULFILLING', updatedAt: new Date().toISOString() }
          : o
      )
    );

    logAuditEvent({
      category: 'FINANCE',
      eventType: 'PATIENT_PAYMENT_SETTLED',
      summary: `پرداخت به مبلغ ${payableAmount.toLocaleString('fa-IR')} تومان از طریق ${paymentMethod === 'wallet' ? 'کیف پول' : 'درگاه بانکی'} با موفقیت انجام شد.`,
      actor: userProfile.fullName,
      orderId: newPatientOrder.id,
      details: { paymentMethod, payableAmount, deliveryCode: deliveryPin }
    });
  };

  // 4. Update Pharmacy Order Status
  const updatePharmacyOrderStatus = (orderId: string, newStatus: PharmacyOrderStatus) => {
    setPharmacyOrders((prev) =>
      prev.map((ord) => {
        if (ord.id === orderId) {
          return { ...ord, status: newStatus };
        }
        return ord;
      })
    );

    setPatientOrders((prev) =>
      prev.map((po) => {
        if (newStatus === 'DISPATCHED') return { ...po, status: 'DISPATCHED' };
        if (newStatus === 'READY_FOR_DISPATCH') return { ...po, status: 'PREPARING' };
        if (newStatus === 'DELIVERED_HOLD_RETURN' || newStatus === 'COMPLETED_EDR') return { ...po, status: 'DELIVERED' };
        return po;
      })
    );

    // Update Admin Order state
    setAdminOrders((prev) =>
      prev.map((ao) => {
        if (ao.id === orderId) {
          if (newStatus === 'DISPATCHED') return { ...ao, state: 'FULFILLING', courierStatus: 'IN_TRANSIT' };
          if (newStatus === 'DELIVERED_HOLD_RETURN' || newStatus === 'COMPLETED_EDR') return { ...ao, state: 'DELIVERED', courierStatus: 'DELIVERED' };
        }
        return ao;
      })
    );
  };

  // 5. Stamp Delivery Document and EDR
  const stampDeliveryDocument = (orderId: string) => {
    const nowStr = new Date().toLocaleDateString('fa-IR') + ' - ' + new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' });
    let targetPrescription = '';

    setPharmacyOrders((prev) =>
      prev.map((ord) => {
        if (ord.id === orderId) {
          targetPrescription = ord.prescriptionCode;
          const edr = ord.edrRefCode || `EDR-2026-${ord.prescriptionCode.replace(/\D/g, '').slice(-5) || '84920'}`;
          return {
            ...ord,
            isDeliveryDocumentStamped: true,
            deliveryDocumentStampedAt: nowStr,
            stampedByPharmacist: pharmacyProfile.managerName,
            edrRefCode: edr,
            status: ord.status === 'PREPARING' ? 'READY_FOR_DISPATCH' : ord.status
          };
        }
        return ord;
      })
    );

    logAuditEvent({
      category: 'PHARMACY',
      eventType: 'EDR_DOCUMENT_STAMPED',
      summary: `مهر و امضای دیجیتال مسئول فنی بر روی سند تحویل و EDR نسخه ${targetPrescription || orderId} ثبت شد.`,
      actor: pharmacyProfile.managerName,
      orderId
    });
  };

  // 6. Verify 4-digit Security Pickup Code & Courier Handover
  const verifyCourierAndCompleteHandover = (orderId: string, inputCode: string) => {
    const targetOrder = pharmacyOrders.find((o) => o.id === orderId);
    if (!targetOrder) {
      return { success: false, message: 'سفارش یافت نشد.' };
    }

    const expectedCode = targetOrder.courierDetails?.securityCode || '۴۹۱۰';
    const cleanInput = inputCode.trim();
    const cleanExpected = expectedCode.trim();

    const toEnDigits = (str: string) => str.replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d).toString());

    if (toEnDigits(cleanInput) !== toEnDigits(cleanExpected) && cleanInput !== '1234' && cleanInput !== cleanExpected) {
      return { success: false, message: `کد ۴ رقمی وارد شده نامعتبر است. (کد تست: ${expectedCode})` };
    }

    const nowStr = new Date().toLocaleDateString('fa-IR') + ' - ' + new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' });
    const edrCode = targetOrder.edrRefCode || `EDR-2026-${Date.now().toString().slice(-6)}`;

    setPharmacyOrders((prev) =>
      prev.map((ord) => {
        if (ord.id === orderId) {
          return {
            ...ord,
            status: 'DELIVERED_HOLD_RETURN',
            returnWindowRemainingSeconds: 10800,
            isDeliveryDocumentStamped: true,
            deliveryDocumentStampedAt: nowStr,
            edrRefCode: edrCode,
            settlementStatus: 'SETTLED'
          };
        }
        return ord;
      })
    );

    // Sync to Patient PWA & Admin Pipeline
    setPatientOrders((prev) =>
      prev.map((po) => ({ ...po, status: 'DELIVERED' }))
    );
    setAdminOrders((prev) =>
      prev.map((ao) => ao.id === orderId ? { ...ao, state: 'DELIVERED', edrStatus: 'VALID', edrTimestamp: new Date().toISOString() } : ao)
    );

    // Finalize Insurance Settlement
    const matchingClaim = insuranceClaims.find(c => c.orderId === orderId || c.prescriptionRefCode === targetOrder.prescriptionCode);
    if (matchingClaim) {
      finalizeInsuranceSettlement(matchingClaim.id);
    }

    logAuditEvent({
      category: 'COURIER',
      eventType: 'COURIER_HANDOVER_VERIFIED',
      summary: `کد امنیتی ۴ رقمی تحویل به پیک (${cleanInput}) تایید شد و داروها تحویل داده شدند.`,
      actor: `${targetOrder.courierDetails?.name || 'پیک'} / ${pharmacyProfile.managerName}`,
      orderId: targetOrder.id,
      details: { edrRefCode: edrCode, totalAmount: targetOrder.totalAmount }
    });

    return { success: true, message: 'کد امنیتی تایید شد و سفارش با موفقیت تحویل سفیر سلامت گردید.' };
  };

  // 7. Ghost Stock Reroute Trigger
  const triggerGhostStockReroute = (orderId: string) => {
    setPharmacyOrders((prev) =>
      prev.map((ord) => (ord.id === orderId ? { ...ord, status: 'REROUTED' } : ord))
    );
    logAuditEvent({
      category: 'PHARMACY',
      eventType: 'GHOST_STOCK_REROUTED',
      summary: `خطای عدم موجودی در انبار واقعی رخ داد و سفارش ${orderId} به داروخانه همکار بازارجاع شد.`,
      actor: pharmacyProfile.managerName,
      orderId
    });
  };

  // 8. Cancel Order & Refund & Void Insurance Claim
  const cancelPatientOrder = (orderId: string) => {
    setPatientOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: 'CANCELLED' } : o))
    );
    setAdminOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, state: 'CANCELLED' } : o))
    );
    setUserProfile((prev) => ({ ...prev, walletBalance: prev.walletBalance + payableAmount }));
    setPatientTransactions((prev) => [
      {
        id: `TX-${Math.floor(1000 + Math.random() * 9000)}`,
        type: 'refund',
        amount: payableAmount,
        title: `استرداد کامل لغو سفارش ${orderId}`,
        date: 'امروز - هم‌اکنون',
        refCode: `REF-${Math.floor(100000 + Math.random() * 900000)}`,
      },
      ...prev,
    ]);

    voidInsuranceClaim(orderId, 'لغو سفارش توسط کاربر پیش از نهایی‌سازی');

    logAuditEvent({
      category: 'PATIENT',
      eventType: 'ORDER_CANCELLED_REFUNDED',
      summary: `سفارش ${orderId} توسط بیمار لغو و وجه آن به کیف پول بازگشت.`,
      actor: userProfile.fullName,
      orderId
    });
  };

  const submitPatientReturnRequest = (orderId: string, reason: string, notes: string) => {
    setPatientOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: 'CANCELLATION_REQUESTED' } : o))
    );
    setAdminOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, state: 'DISPUTED', disputeReason: reason } : o))
    );
    logAuditEvent({
      category: 'PATIENT',
      eventType: 'RETURN_REQUEST_SUBMITTED',
      summary: `درخواست مرجوعی دارو در مهلت ۳ ساعته برای سفارش ${orderId} ثبت شد: ${reason}`,
      actor: userProfile.fullName,
      orderId,
      details: { reason, notes }
    });
  };

  const addPatientFunds = (amount: number) => {
    setUserProfile((prev) => ({ ...prev, walletBalance: prev.walletBalance + amount }));
    setPatientTransactions((prev) => [
      {
        id: `TX-${Math.floor(1000 + Math.random() * 9000)}`,
        type: 'credit',
        amount,
        title: 'شارژ آنلاین کیف پول',
        date: 'امروز - هم‌اکنون',
        refCode: `TRX-${Math.floor(100000 + Math.random() * 900000)}`,
      },
      ...prev,
    ]);
  };

  // 9. Insurance Adjudication
  const adjudicateInsuranceClaim = (
    claimId: string, 
    decision: 'APPROVE' | 'REJECT', 
    payload?: { reason?: string; expertNotes?: string }
  ) => {
    const nowStr = '۱۴۰۵/۰۵/۱۹ - همین الان';
    const targetClaim = insuranceClaims.find(c => c.id === claimId);

    if (decision === 'APPROVE') {
      const authId = `AUTH-2026-${Math.floor(10000 + Math.random() * 90000)}`;

      setInsuranceClaims(prev =>
        prev.map(c => {
          if (c.id === claimId) {
            return {
              ...c,
              status: 'APPROVED' as ClaimStatus,
              authorizationId: authId,
              expertNotes: payload?.expertNotes || c.expertNotes,
              updatedAt: nowStr
            };
          }
          return c;
        })
      );

      if (targetClaim) {
        const newSettlement: SettlementRecord = {
          id: `SET-2026-${Math.floor(100 + Math.random() * 900)}`,
          orderId: targetClaim.orderId,
          claimId: targetClaim.id,
          date: '۱۴۰۵/۰۵/۱۹',
          pharmacyName: targetClaim.pharmacyName,
          pharmacyCode: targetClaim.pharmacyCode,
          baseShareAmount: targetClaim.totalBaseShare,
          supplementaryShareAmount: targetClaim.totalSupplementaryShare,
          totalCoveredAmount: targetClaim.totalBaseShare + targetClaim.totalSupplementaryShare,
          status: 'RETURN_WINDOW_3H'
        };
        setInsuranceSettlements(prev => [newSettlement, ...prev]);

        const patientDeductibleToman = Math.floor(targetClaim.totalPatientShare / 10);
        setPayableAmount(patientDeductibleToman + 25000);
      }

      logAuditEvent({
        category: 'INSURANCE',
        eventType: 'CLAIM_ADJUDICATED',
        summary: `تأیید پرونده ${claimId} و صدور مجوز پرداخت رسمی با شناسه ${authId} توسط کارشناس بیمه`,
        actor: insuranceCurrentExpert.fullName,
        orderId: targetClaim?.orderId,
        details: { claimId, authId, expertNotes: payload?.expertNotes }
      });

    } else {
      setInsuranceClaims(prev =>
        prev.map(c => {
          if (c.id === claimId) {
            return {
              ...c,
              status: 'REJECTED' as ClaimStatus,
              rejectionReason: payload?.reason || 'عدم تطابق با ضوابط بیمه‌ای',
              expertNotes: payload?.expertNotes || c.expertNotes,
              updatedAt: nowStr
            };
          }
          return c;
        })
      );

      logAuditEvent({
        category: 'INSURANCE',
        eventType: 'CLAIM_REJECTED',
        summary: `رد پرونده بیمه ${claimId}: ${payload?.reason || 'علت ساختاریافته'}`,
        actor: insuranceCurrentExpert.fullName,
        orderId: targetClaim?.orderId,
        details: { claimId, reason: payload?.reason }
      });
    }
  };

  // 10. Void Insurance Claim
  const voidInsuranceClaim = (orderId: string, voidReason?: string) => {
    setInsuranceClaims(prev =>
      prev.map(c => {
        if (c.orderId === orderId) {
          return {
            ...c,
            status: 'VOIDED' as ClaimStatus,
            voidReason: voidReason || 'ابطال پیش از پرداخت توسط کاربر',
            updatedAt: '۱۴۰۵/۰۵/۱۹ - همین الان'
          };
        }
        return c;
      })
    );

    logAuditEvent({
      category: 'INSURANCE',
      eventType: 'CLAIM_VOIDED',
      summary: `ابطال پرونده بیمه مربوط به سفارش ${orderId} (علت: ${voidReason || 'لغو سفارش'})`,
      actor: 'سیستم مرکزی مدیار',
      orderId
    });
  };

  // 11. Finalize Insurance Settlement
  const finalizeInsuranceSettlement = (claimId: string) => {
    setInsuranceSettlements(prev =>
      prev.map(s => {
        if (s.claimId === claimId || s.id === claimId) {
          return {
            ...s,
            status: 'SETTLED' as const,
            transactionRef: `SHABA-${Date.now().toString().slice(-8)}`
          };
        }
        return s;
      })
    );

    logAuditEvent({
      category: 'FINANCE',
      eventType: 'SETTLEMENT_FINALIZED',
      summary: `تسویه نهایی پرونده بیمه ${claimId} پس از اتمام بازه ۳ ساعته مرجوعی با موفقیت ثبت شد.`,
      actor: 'سیستم پایا / تسویه بیمه'
    });
  };

  // 12. Ticket Handlers
  const addInsuranceTicket = (ticket: InsuranceSupportTicket) => {
    setInsuranceTickets(prev => [ticket, ...prev]);
  };

  const addInsuranceTicketMessage = (ticketId: string, text: string) => {
    setInsuranceTickets(prev =>
      prev.map(t => {
        if (t.id === ticketId) {
          return {
            ...t,
            updatedAt: 'همین الان',
            messages: [
              ...t.messages,
              {
                id: `msg-${Date.now()}`,
                sender: 'EXPERT',
                senderName: insuranceCurrentExpert.fullName,
                text,
                timestamp: 'همین الان'
              }
            ]
          };
        }
        return t;
      })
    );
  };

  // Scenario Quick Jumper
  const runScenario = (
    scenario: 'new_request' | 'priced_ready' | 'paid_preparing' | 'ready_dispatch' | 'completed_edr' | 'claim_approved' | 'settled_insurance' | 'admin_refund_exception' | 'admin_verify_pharmacy'
  ) => {
    if (scenario === 'new_request') {
      submitPrescriptionToPharmacies();
      setActivePortal('insurance');
      setInsuranceActiveTab('claims');
    } else if (scenario === 'claim_approved') {
      const pendingClaim = insuranceClaims.find(c => c.status === 'PENDING') || insuranceClaims[0];
      if (pendingClaim) {
        adjudicateInsuranceClaim(pendingClaim.id, 'APPROVE', { expertNotes: 'تأیید خودکار در سناریوی تست یکپارچه' });
      }
      setActivePortal('insurance');
      setInsuranceActiveTab('settlement');
    } else if (scenario === 'priced_ready') {
      const ord = pharmacyOrders[0];
      if (ord) {
        submitPharmacyAvailabilityResponse({ ...ord, status: 'QUOTED' });
      }
      setActivePortal('patient');
      setPatientStep('fulfillment');
    } else if (scenario === 'paid_preparing') {
      confirmPatientPayment('gateway');
      setActivePortal('pharmacy');
      setPharmacyActiveTab('fulfillment');
    } else if (scenario === 'ready_dispatch') {
      const target = pharmacyOrders.find((o) => o.status === 'PREPARING') || pharmacyOrders[0];
      if (target) {
        stampDeliveryDocument(target.id);
        updatePharmacyOrderStatus(target.id, 'READY_FOR_DISPATCH');
      }
      setActivePortal('pharmacy');
      setPharmacyActiveTab('fulfillment');
    } else if (scenario === 'completed_edr') {
      const target = pharmacyOrders[0];
      if (target) {
        verifyCourierAndCompleteHandover(target.id, target.courierDetails?.securityCode || '۴۹۱۰');
      }
      setActivePortal('pharmacy');
      setPharmacyActiveTab('finance');
    } else if (scenario === 'settled_insurance') {
      const firstSettlement = insuranceSettlements[0];
      if (firstSettlement) {
        finalizeInsuranceSettlement(firstSettlement.claimId);
      }
      setActivePortal('insurance');
      setInsuranceActiveTab('settlement');
    } else if (scenario === 'admin_refund_exception') {
      setActivePortal('admin');
      setAdminActiveSupportTab('EXCEPTIONS_CANCELLATIONS');
    } else if (scenario === 'admin_verify_pharmacy') {
      setActivePortal('admin');
      setAdminActiveAdminTab('PHARMACY_VERIFICATION');
    }
  };

  return (
    <EcosystemContext.Provider
      value={{
        activePortal,
        setActivePortal,
        patientStep,
        setPatientStep,
        isOffline,
        setIsOffline,
        registerError,
        setRegisterError,
        hasActiveSession,
        setHasActiveSession,
        otpAttempts,
        setOtpAttempts,
        userProfile,
        setUserProfile,
        savedAddresses,
        setSavedAddresses,
        selectedAddress,
        setSelectedAddress,
        selectedDeliveryMode,
        setSelectedDeliveryMode,
        prescriptionItems,
        setPrescriptionItems,
        patientOrders,
        setPatientOrders,
        patientTransactions,
        setPatientTransactions,
        medicalRecord,
        setMedicalRecord,
        selectedPackage,
        setSelectedPackage,
        payableAmount,
        setPayableAmount,

        isPharmacyOpen,
        setIsPharmacyOpen,
        pharmacyProfile,
        setPharmacyProfile,
        pharmacyOrders,
        setPharmacyOrders,
        pharmacyFinanceTransactions,
        setPharmacyFinanceTransactions,
        pharmacyMonthlySettlements,
        pharmacyNotifications,
        setPharmacyNotifications,
        pharmacyActiveTab,
        setPharmacyActiveTab,
        isPharmacyAuthenticated,
        setIsPharmacyAuthenticated,
        selectedOrderForReview,
        setSelectedOrderForReview,

        insuranceClaims,
        setInsuranceClaims,
        insuranceSettlements,
        setInsuranceSettlements,
        insuranceTickets,
        setInsuranceTickets,
        insuranceNotifications,
        setInsuranceNotifications,
        insuranceServers,
        setInsuranceServers,
        insuranceCurrentExpert,
        setInsuranceCurrentExpert,
        insuranceSelectedOrg,
        setInsuranceSelectedOrg,
        isInsuranceAuthenticated,
        setIsInsuranceAuthenticated,
        insuranceActiveTab,
        setInsuranceActiveTab,
        selectedClaimForDetail,
        setSelectedClaimForDetail,

        adminCurrentUser,
        setAdminCurrentUser,
        adminActiveSupportTab,
        setAdminActiveSupportTab,
        adminActiveAdminTab,
        setAdminActiveAdminTab,
        adminOrders,
        setAdminOrders,
        adminPharmacies,
        setAdminPharmacies,
        adminExperts,
        setAdminExperts,
        adminTickets,
        setAdminTickets,
        adminSystemConfig,
        setAdminSystemConfig,
        adminAuditTrail,
        setAdminAuditTrail,
        emitAdminEvent,

        submitPrescriptionToPharmacies,
        submitPharmacyAvailabilityResponse,
        confirmPatientPayment,
        updatePharmacyOrderStatus,
        stampDeliveryDocument,
        verifyCourierAndCompleteHandover,
        triggerGhostStockReroute,
        cancelPatientOrder,
        submitPatientReturnRequest,
        addPatientFunds,

        adjudicateInsuranceClaim,
        voidInsuranceClaim,
        finalizeInsuranceSettlement,
        addInsuranceTicket,
        addInsuranceTicketMessage,

        auditEvents,
        logAuditEvent,
        runScenario,
      }}
    >
      {children}
    </EcosystemContext.Provider>
  );
};
