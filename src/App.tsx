import React, { useState } from 'react';
import { 
  MainTab, 
  PharmacyPackage, 
} from './types';
import { EcosystemProvider, useEcosystem } from './context/EcosystemContext';
import { BrandingPanel } from './components/BrandingPanel';
import { DevControlToolbar } from './components/DevControlToolbar';
import { OfflineBanner } from './components/OfflineBanner';
import { AuthenticatedPwaShell } from './components/AuthenticatedPwaShell';

import { LandingScreen } from './components/screens/LandingScreen';
import { LoginScreen } from './components/screens/LoginScreen';
import { RegisterStep1Screen } from './components/screens/RegisterStep1Screen';
import { OtpVerificationScreen } from './components/screens/OtpVerificationScreen';
import { LockedAccountScreen } from './components/screens/LockedAccountScreen';
import { FetchingDataScreen } from './components/screens/FetchingDataScreen';
import { ProfileReviewScreen } from './components/screens/ProfileReviewScreen';

import { DashboardScreen } from './components/screens/DashboardScreen';
import { PrescriptionFetchScreen } from './components/screens/PrescriptionFetchScreen';
import { ClinicalReviewScreen } from './components/screens/ClinicalReviewScreen';
import { DeliveryAddressScreen } from './components/screens/DeliveryAddressScreen';
import { FulfillmentScreen } from './components/screens/FulfillmentScreen';
import { PaymentScreen } from './components/screens/PaymentScreen';
import { OrderTrackingScreen } from './components/screens/OrderTrackingScreen';
import { OrdersHistoryScreen } from './components/screens/OrdersHistoryScreen';
import { WalletScreen } from './components/screens/WalletScreen';
import { ProfileScreen } from './components/screens/ProfileScreen';

import { ForgotPasswordModal } from './components/screens/ForgotPasswordModal';
import { PharmacyPortal } from './components/pharmacy/PharmacyPortal';
import { InsurancePortal } from './components/insurance/InsurancePortal';
import { AdminPortal } from './components/admin/AdminPortal';

function MediyarAppContent() {
  const {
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
    patientTransactions,
    medicalRecord,
    setMedicalRecord,
    selectedPackage,
    setSelectedPackage,
    payableAmount,
    setPayableAmount,
    pharmacyActiveTab,
    setPharmacyActiveTab,
    insuranceActiveTab,
    setInsuranceActiveTab,
    adminActiveSupportTab,
    setAdminActiveSupportTab,
    adminActiveAdminTab,
    setAdminActiveAdminTab,
    submitPrescriptionToPharmacies,
    confirmPatientPayment,
    cancelPatientOrder,
    submitPatientReturnRequest,
    addPatientFunds,
    runScenario
  } = useEcosystem();

  const [showForgotPassword, setShowForgotPassword] = useState<boolean>(false);
  const [userMobile, setUserMobile] = useState<string>('09123456789');
  const [userNationalId, setUserNationalId] = useState<string>('0012345678');
  const [, setInteractionAcknowledged] = useState<boolean>(false);

  const isMainTab = [
    'dashboard', 
    'prescription-fetch', 
    'clinical-review', 
    'delivery-address',
    'fulfillment', 
    'payment', 
    'order-tracking', 
    'orders-history', 
    'wallet',
    'profile'
  ].includes(patientStep);

  const activeOrder = patientOrders.find((o) => o.status !== 'DELIVERED' && o.status !== 'CANCELLED') || patientOrders[0];

  const handleResetLockout = () => {
    setOtpAttempts(0);
    setPatientStep('otp');
  };

  const handleRegisterStep1Success = (nationalId: string, mobile: string) => {
    setUserNationalId(nationalId);
    setUserMobile(mobile);
    setUserProfile((prev) => ({
      ...prev,
      nationalId,
      mobile,
    }));
    setPatientStep('otp');
  };

  const handleOtpSuccess = () => {
    setOtpAttempts(0);
    setPatientStep('fetching');
  };

  const handleFetchingComplete = () => {
    setPatientStep('profile-review');
  };

  const handleSelectPackageAndProceed = (
    pkg: PharmacyPackage, 
    invoiceSummary: { basePrice: number; baseInsurance: number; compInsurance: number; brandDiff: number; patientShare: number; deliveryFee: number }
  ) => {
    setSelectedPackage(pkg);
    const total = invoiceSummary.patientShare + invoiceSummary.deliveryFee;
    setPayableAmount(total);
  };

  const handlePaymentSuccess = (paymentMethod: 'wallet' | 'gateway') => {
    confirmPatientPayment(paymentMethod);
  };

  // 1. If Admin & Support Portal is selected, render the AdminPortal
  if (activePortal === 'admin') {
    return (
      <div className="relative min-h-screen">
        <AdminPortal />
        
        {/* Dev Control Toolbar available across portals */}
        <DevControlToolbar
          currentStep={patientStep}
          onNavigate={(step) => setPatientStep(step)}
          isOffline={isOffline}
          onToggleOffline={() => setIsOffline(!isOffline)}
          registerError={registerError}
          onSetRegisterError={(err) => setRegisterError(err)}
          hasActiveSession={hasActiveSession}
          onToggleActiveSession={() => setHasActiveSession(!hasActiveSession)}
          otpAttempts={otpAttempts}
          onSetOtpAttempts={(count) => setOtpAttempts(count)}
          onResetLockout={handleResetLockout}
          activePortal={activePortal}
          onSwitchPortal={setActivePortal}
          pharmacyActiveTab={pharmacyActiveTab}
          onNavigatePharmacyTab={setPharmacyActiveTab}
          insuranceActiveTab={insuranceActiveTab}
          onNavigateInsuranceTab={setInsuranceActiveTab}
          adminActiveSupportTab={adminActiveSupportTab}
          onNavigateAdminSupportTab={setAdminActiveSupportTab}
          adminActiveAdminTab={adminActiveAdminTab}
          onNavigateAdminTab={setAdminActiveAdminTab}
          onRunScenario={runScenario}
        />
      </div>
    );
  }

  // 2. If Pharmacy Portal is selected, render the dedicated Pharmacy SaaS
  if (activePortal === 'pharmacy') {
    return (
      <div className="relative min-h-screen">
        <PharmacyPortal />
        
        {/* Dev Control Toolbar available across portals */}
        <DevControlToolbar
          currentStep={patientStep}
          onNavigate={(step) => setPatientStep(step)}
          isOffline={isOffline}
          onToggleOffline={() => setIsOffline(!isOffline)}
          registerError={registerError}
          onSetRegisterError={(err) => setRegisterError(err)}
          hasActiveSession={hasActiveSession}
          onToggleActiveSession={() => setHasActiveSession(!hasActiveSession)}
          otpAttempts={otpAttempts}
          onSetOtpAttempts={(count) => setOtpAttempts(count)}
          onResetLockout={handleResetLockout}
          activePortal={activePortal}
          onSwitchPortal={setActivePortal}
          pharmacyActiveTab={pharmacyActiveTab}
          onNavigatePharmacyTab={setPharmacyActiveTab}
          insuranceActiveTab={insuranceActiveTab}
          onNavigateInsuranceTab={setInsuranceActiveTab}
          adminActiveSupportTab={adminActiveSupportTab}
          onNavigateAdminSupportTab={setAdminActiveSupportTab}
          adminActiveAdminTab={adminActiveAdminTab}
          onNavigateAdminTab={setAdminActiveAdminTab}
          onRunScenario={runScenario}
        />
      </div>
    );
  }

  // 3. If Insurance Portal is selected, render the dedicated Insurance Panel
  if (activePortal === 'insurance') {
    return (
      <div className="relative min-h-screen">
        <InsurancePortal />
        
        {/* Dev Control Toolbar available across portals */}
        <DevControlToolbar
          currentStep={patientStep}
          onNavigate={(step) => setPatientStep(step)}
          isOffline={isOffline}
          onToggleOffline={() => setIsOffline(!isOffline)}
          registerError={registerError}
          onSetRegisterError={(err) => setRegisterError(err)}
          hasActiveSession={hasActiveSession}
          onToggleActiveSession={() => setHasActiveSession(!hasActiveSession)}
          otpAttempts={otpAttempts}
          onSetOtpAttempts={(count) => setOtpAttempts(count)}
          onResetLockout={handleResetLockout}
          activePortal={activePortal}
          onSwitchPortal={setActivePortal}
          pharmacyActiveTab={pharmacyActiveTab}
          onNavigatePharmacyTab={setPharmacyActiveTab}
          insuranceActiveTab={insuranceActiveTab}
          onNavigateInsuranceTab={setInsuranceActiveTab}
          adminActiveSupportTab={adminActiveSupportTab}
          onNavigateAdminSupportTab={setAdminActiveSupportTab}
          adminActiveAdminTab={adminActiveAdminTab}
          onNavigateAdminTab={setAdminActiveAdminTab}
          onRunScenario={runScenario}
        />
      </div>
    );
  }

  // 4. Patient PWA Portal (Authenticated or Onboarding)
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans dir-rtl text-right overflow-x-hidden">
      {/* Offline Alert Top Banner */}
      <OfflineBanner isOffline={isOffline} onRetry={() => setIsOffline(false)} />

      {/* ========================================================================= */}
      {/* AUTHENTICATED IN-APP STATE (CENTERED STANDALONE PWA WITH PORTAL SWITCH) */}
      {/* ========================================================================= */}
      {isMainTab ? (
        <AuthenticatedPwaShell
          userProfile={userProfile}
          activeTab={patientStep as MainTab}
          onNavigate={(tab) => setPatientStep(tab)}
          activeOrder={activeOrder}
        >
          {patientStep === 'dashboard' && (
            <DashboardScreen
              userProfile={userProfile}
              activeOrder={activeOrder}
              medicalRecord={medicalRecord}
              onUpdateMedicalRecord={setMedicalRecord}
              onNavigateTab={(tab) => setPatientStep(tab)}
            />
          )}

          {patientStep === 'prescription-fetch' && (
            <PrescriptionFetchScreen
              prescriptionItems={prescriptionItems}
              onUpdateItems={(items) => {
                setPrescriptionItems(items);
                submitPrescriptionToPharmacies(items);
              }}
              onNavigateTab={(tab) => {
                if (tab === 'clinical-review') {
                  submitPrescriptionToPharmacies(prescriptionItems);
                }
                setPatientStep(tab);
              }}
            />
          )}

          {patientStep === 'clinical-review' && (
            <ClinicalReviewScreen
              onNavigateTab={(tab) => setPatientStep(tab)}
              onSetInteractionAcknowledged={setInteractionAcknowledged}
              onSetOrderClinicalReview={() => {
                // Confirm prescription safety review
              }}
            />
          )}

          {patientStep === 'delivery-address' && (
            <DeliveryAddressScreen
              userProfile={userProfile}
              savedAddresses={savedAddresses}
              onSaveNewAddress={(newAddr) => {
                setSavedAddresses((prev) => [...prev, newAddr]);
                setSelectedAddress(newAddr);
              }}
              onSelectAddressAndMode={(addr, mode) => {
                setSelectedAddress(addr);
                setSelectedDeliveryMode(mode);
                setPatientStep('fulfillment');
              }}
              onNavigateTab={(tab) => setPatientStep(tab)}
              initialMode={selectedDeliveryMode}
              initialAddressId={selectedAddress?.id}
            />
          )}

          {patientStep === 'fulfillment' && (
            <FulfillmentScreen
              prescriptionItems={prescriptionItems}
              deliveryAddress={selectedAddress}
              initialDeliveryMode={selectedDeliveryMode}
              onSelectPackageAndProceed={handleSelectPackageAndProceed}
              onNavigateTab={(tab) => setPatientStep(tab)}
            />
          )}

          {patientStep === 'payment' && (
            <PaymentScreen
              userProfile={userProfile}
              selectedPackage={selectedPackage}
              payableAmount={payableAmount}
              onPaymentSuccess={handlePaymentSuccess}
              onNavigateTab={(tab) => setPatientStep(tab)}
            />
          )}

          {patientStep === 'order-tracking' && (
            <OrderTrackingScreen
              order={activeOrder}
              onNavigateTab={(tab) => setPatientStep(tab)}
            />
          )}

          {patientStep === 'orders-history' && (
            <OrdersHistoryScreen
              orders={patientOrders}
              onCancelOrder={cancelPatientOrder}
              onSubmitReturnRequest={submitPatientReturnRequest}
              onNavigateTab={(tab) => setPatientStep(tab)}
            />
          )}

          {patientStep === 'wallet' && (
            <WalletScreen
              userProfile={userProfile}
              transactions={patientTransactions}
              onAddFunds={addPatientFunds}
              onNavigateTab={(tab) => setPatientStep(tab)}
            />
          )}

          {patientStep === 'profile' && (
            <ProfileScreen
              userProfile={userProfile}
              onUpdateProfile={setUserProfile}
              onNavigateTab={(tab) => setPatientStep(tab)}
            />
          )}
        </AuthenticatedPwaShell>
      ) : (
        /* ========================================================================= */
        /* UNAUTHENTICATED ONBOARDING STATE (SPLIT-VIEW WITH BRANDING BILLBOARD)     */
        /* ========================================================================= */
        <main className="flex-1 flex flex-col lg:flex-row w-full max-w-7xl mx-auto my-0 lg:my-6 xl:my-8 bg-white lg:rounded-3xl lg:shadow-[0_20px_50px_rgba(15,118,110,0.08)] border-0 lg:border border-slate-100 overflow-hidden min-h-[640px]">
          
          {/* RIGHT CONTAINER: Branding Panel (~55% width on desktop) */}
          <BrandingPanel />

          {/* LEFT CONTAINER: Interactive PWA Form Shell (~45% width on desktop) */}
          <div className="flex-1 lg:w-[45%] bg-[#F8FAFC] p-4 sm:p-6 xl:p-10 flex items-center justify-center relative">
            
            {/* PWA Shell Card */}
            <div className="max-w-md w-full mx-auto p-5 sm:p-7 bg-white shadow-[0_20px_50px_rgba(15,118,110,0.08)] rounded-3xl border border-slate-100 transition-all duration-300">
              
              {patientStep === 'landing' && (
                <LandingScreen
                  onLogin={() => setPatientStep('login')}
                  onRegister={() => {
                    setRegisterError('none');
                    setPatientStep('register-step1');
                  }}
                  hasActiveSession={hasActiveSession}
                  onContinueSession={() => setPatientStep('dashboard')}
                />
              )}

              {patientStep === 'login' && (
                <LoginScreen
                  onBack={() => setPatientStep('landing')}
                  onSuccess={() => setPatientStep('dashboard')}
                  onGoToRegister={() => {
                    setRegisterError('none');
                    setPatientStep('register-step1');
                  }}
                  onForgotPassword={() => setShowForgotPassword(true)}
                />
              )}

              {patientStep === 'register-step1' && (
                <RegisterStep1Screen
                  onBack={() => setPatientStep('landing')}
                  onSuccess={handleRegisterStep1Success}
                  onGoToLogin={() => setPatientStep('login')}
                  initialError={registerError}
                />
              )}

              {patientStep === 'otp' && (
                <OtpVerificationScreen
                  mobileNumber={userMobile}
                  onBack={() => setPatientStep('register-step1')}
                  onSuccess={handleOtpSuccess}
                  onLockout={() => setPatientStep('locked')}
                  otpAttempts={otpAttempts}
                  onSetOtpAttempts={setOtpAttempts}
                />
              )}

              {patientStep === 'locked' && (
                <LockedAccountScreen
                  onResetLockout={handleResetLockout}
                />
              )}

              {patientStep === 'fetching' && (
                <FetchingDataScreen
                  onComplete={handleFetchingComplete}
                />
              )}

              {patientStep === 'profile-review' && (
                <ProfileReviewScreen
                  userProfile={userProfile}
                  onEnterDashboard={() => setPatientStep('dashboard')}
                />
              )}
            </div>
          </div>
        </main>
      )}

      {/* Forgot Password Modal */}
      {showForgotPassword && (
        <ForgotPasswordModal
          onClose={() => setShowForgotPassword(false)}
          onSendResetCode={(natId, mob) => {
            setUserNationalId(natId);
            setUserMobile(mob);
            setShowForgotPassword(false);
            setPatientStep('otp');
          }}
        />
      )}

      {/* Dev Control Toolbar */}
      <DevControlToolbar
        currentStep={patientStep}
        onNavigate={(step) => setPatientStep(step)}
        isOffline={isOffline}
        onToggleOffline={() => setIsOffline(!isOffline)}
        registerError={registerError}
        onSetRegisterError={(err) => setRegisterError(err)}
        hasActiveSession={hasActiveSession}
        onToggleActiveSession={() => setHasActiveSession(!hasActiveSession)}
        otpAttempts={otpAttempts}
        onSetOtpAttempts={(count) => setOtpAttempts(count)}
        onResetLockout={handleResetLockout}
        activePortal={activePortal}
        onSwitchPortal={setActivePortal}
        pharmacyActiveTab={pharmacyActiveTab}
        onNavigatePharmacyTab={setPharmacyActiveTab}
        insuranceActiveTab={insuranceActiveTab}
        onNavigateInsuranceTab={setInsuranceActiveTab}
        adminActiveSupportTab={adminActiveSupportTab}
        onNavigateAdminSupportTab={setAdminActiveSupportTab}
        adminActiveAdminTab={adminActiveAdminTab}
        onNavigateAdminTab={setAdminActiveAdminTab}
        onRunScenario={runScenario}
      />
    </div>
  );
}

export default function App() {
  return (
    <EcosystemProvider>
      <MediyarAppContent />
    </EcosystemProvider>
  );
}
