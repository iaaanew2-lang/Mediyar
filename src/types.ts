export type AuthStep = 
  | 'landing' 
  | 'login' 
  | 'register-step1' 
  | 'otp' 
  | 'locked' 
  | 'fetching' 
  | 'profile-review';

export type MainTab = 
  | 'dashboard' 
  | 'prescription-fetch' 
  | 'clinical-review' 
  | 'delivery-address'
  | 'fulfillment' 
  | 'payment' 
  | 'order-tracking' 
  | 'orders-history' 
  | 'wallet'
  | 'profile';

export type AppStep = AuthStep | MainTab;

export type RegisterErrorType = 'none' | 'format' | 'mismatch' | 'duplicate';

export interface DeliveryAddress {
  id: string;
  title: string;
  fullAddress: string;
  unit: string;
  floor: string;
  recipientName: string;
  recipientPhone: string;
  lat: number;
  lng: number;
  neighborhood?: string;
  isDefault?: boolean;
}

export type DeliveryMode = 'courier' | 'pickup';

export interface UserProfileData {
  fullName: string;
  nationalId: string;
  mobile: string;
  birthDate: string;
  gender: string;
  specialPatientStatus: string;
  baseInsurance: string;
  complementaryInsurance: string;
  verifiedAt: string;
  walletBalance: number;
  savedAddresses?: DeliveryAddress[];
}

export type BrandChoice = 'iranian' | 'foreign';

export interface PrescriptionDrugItem {
  id: string;
  name: string;
  genericName: string;
  dosage: string;
  quantity: number;
  instructions: string;
  iranianBrandName: string;
  iranianPrice: number;
  foreignBrandName: string;
  foreignPrice: number;
  selectedBrand: BrandChoice;
  baseInsuranceCoverage: number;
  compInsuranceCoverage: number;
  requiresSpecialApproval?: boolean;
}

export type InteractionSeverity = 'none' | 'moderate' | 'severe';

export interface ClinicalInteraction {
  drugA: string;
  drugB: string;
  severity: InteractionSeverity;
  description: string;
  recommendation: string;
}

export type PackageTaxonomyType = 'recommended_fast' | 'economical' | 'split_order' | 'pickup';

export interface SplitLegInfo {
  legNumber: number;
  pharmacyMasked: string;
  itemsCount: number;
  etaMinutes: number;
  itemsSummary: string;
}

export interface PharmacyPackage {
  id: string;
  packageType: PackageTaxonomyType;
  title: string;
  badgeText: string;
  maskedName: string;
  realName: string;
  pharmacyName: string;
  neighborhood: string;
  approximateDistanceKm: number;
  fullAddress: string;
  phone: string;
  operatingHours: string;
  completenessRate: number;
  etaDisplay: string;
  rating: number;
  distanceKm: number;
  estimatedMinutes: number;
  deliveryFee: number;
  isSinglePharmacy: boolean;
  legCount: number;
  splitLegs?: SplitLegInfo[];
  partnerPharmacies?: string[];
  totalPatientShare: number;
  lat?: number;
  lng?: number;
}

export type OrderLifecycleState = 
  | 'PRICED' 
  | 'PAYMENT_PENDING' 
  | 'PAID' 
  | 'EXPIRED' 
  | 'CANCELLED';

export type LegState = 
  | 'PENDING_HOLD' 
  | 'HELD' 
  | 'CONFIRMED' 
  | 'RELEASED' 
  | 'REROUTED';

export type OrderStatus = 
  | 'PRICED'
  | 'PAYMENT_PENDING'
  | 'PAID'
  | 'EXPIRED'
  | 'CLINICAL_REVIEW'
  | 'ORCHESTRATED'
  | 'PHARMACY_RESPONSES_PENDING'
  | 'RESERVED'
  | 'ORDER_PLACED'
  | 'SOURCED'
  | 'PREPARING'
  | 'DISPATCHED'
  | 'DELIVERED'
  | 'CANCELLED'
  | 'CANCELLATION_REQUESTED';

export interface CourierInfo {
  name: string;
  phone: string;
  plate: string;
  vehicle: string;
  avatarUrl: string;
}

export interface OrderRecord {
  id: string;
  date: string;
  doctorName: string;
  pharmacyName: string;
  pharmacyDetails?: PharmacyPackage;
  isPharmacyMasked?: boolean;
  items: PrescriptionDrugItem[];
  status: OrderStatus;
  originalBasePrice: number;
  baseInsuranceDeduction: number;
  compInsuranceDeduction: number;
  brandDifference: number;
  patientOutofPocket: number;
  deliveryFee: number;
  deliveryCode: string;
  etaMinutes: number;
  courier?: CourierInfo;
  interactionAcknowledged?: boolean;
  deliveryAddress?: DeliveryAddress;
  deliveryMode?: DeliveryMode;
}

export interface WalletTransaction {
  id: string;
  type: 'credit' | 'debit' | 'refund';
  amount: number;
  title: string;
  date: string;
  refCode: string;
}

export interface MedicalRecord {
  activeMedications: string[];
  allergies: string[];
  chronicConditions: string[];
}

