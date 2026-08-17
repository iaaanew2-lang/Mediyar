import React, { useState } from 'react';
import { useEcosystem } from '../../context/EcosystemContext';
import { Sidebar, ActiveTab } from './layout/Sidebar';
import { Header } from './layout/Header';
import { DashboardView } from './dashboard/DashboardView';
import { ClaimsQueueView } from './claims/ClaimsQueueView';
import { ClaimDetailModal } from './claims/ClaimDetailModal';
import { SettlementReportsView } from './settlements/SettlementReportsView';
import { ServerMonitoringView } from './monitoring/ServerMonitoringView';
import { SupportTicketsView } from './support/SupportTicketsView';
import { ExpertProfileView } from './profile/ExpertProfileView';
import { NotificationDrawer } from './common/NotificationDrawer';
import { AuthLogin } from './auth/AuthLogin';
import { ORGANIZATIONS } from '../../data/insuranceMockData';
import { ClaimRecord, ExpertUser } from '../../types/insurance';

export const InsurancePortal: React.FC = () => {
  const {
    insuranceClaims,
    insuranceSettlements,
    insuranceTickets,
    insuranceNotifications,
    setInsuranceNotifications,
    insuranceServers,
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
    adjudicateInsuranceClaim,
    addInsuranceTicket,
    addInsuranceTicketMessage,
  } = useEcosystem();

  const [isNotificationDrawerOpen, setIsNotificationDrawerOpen] = useState<boolean>(false);
  const [claimsFilterInitial, setClaimsFilterInitial] = useState<string>('ALL');

  // Login handler
  const handleLoginSuccess = (expert: ExpertUser, org: string) => {
    setInsuranceCurrentExpert(expert);
    setInsuranceSelectedOrg(org);
    setIsInsuranceAuthenticated(true);
    setInsuranceActiveTab('dashboard');
  };

  // Logout handler
  const handleLogout = () => {
    setIsInsuranceAuthenticated(false);
  };

  // Notification Drawer Handlers
  const handleMarkAllNotificationsRead = () => {
    setInsuranceNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const handleSelectNotificationClaim = (claimId: string) => {
    const claim = insuranceClaims.find((c) => c.id === claimId);
    if (claim) {
      setSelectedClaimForDetail(claim);
    }
  };

  const pendingCount = insuranceClaims.filter((c) => c.status === 'PENDING').length;
  const unreadNotificationCount = insuranceNotifications.filter((n) => !n.read).length;

  if (!isInsuranceAuthenticated) {
    return <AuthLogin onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen bg-slate-100 font-['Vazirmatn'] text-slate-900 dir-rtl antialiased flex">
      {/* Fixed RTL Sidebar */}
      <Sidebar
        activeTab={insuranceActiveTab as ActiveTab}
        setActiveTab={(tab) => setInsuranceActiveTab(tab)}
        currentExpert={insuranceCurrentExpert}
        pendingCount={pendingCount}
        onLogout={handleLogout}
      />

      {/* Main Content Area (Offset for right fixed sidebar w-64) */}
      <div className="flex-1 mr-64 flex flex-col min-h-screen min-w-0">
        {/* Sticky Header */}
        <Header
          currentExpert={insuranceCurrentExpert}
          organizations={ORGANIZATIONS}
          selectedOrganization={insuranceSelectedOrg}
          onOrganizationChange={setInsuranceSelectedOrg}
          notifications={insuranceNotifications}
          onOpenNotifications={() => setIsNotificationDrawerOpen(true)}
          unreadNotificationCount={unreadNotificationCount}
          activeTab={insuranceActiveTab}
        />

        {/* Dynamic Main Body Page View */}
        <main className="p-6 flex-1 bg-slate-50">
          {insuranceActiveTab === 'dashboard' && (
            <DashboardView
              claims={insuranceClaims}
              onSelectClaim={(claim) => setSelectedClaimForDetail(claim)}
              onNavigateToQueue={(filter) => {
                setClaimsFilterInitial(filter || 'ALL');
                setInsuranceActiveTab('claims');
              }}
            />
          )}

          {insuranceActiveTab === 'claims' && (
            <ClaimsQueueView
              claims={insuranceClaims}
              onSelectClaim={(claim) => setSelectedClaimForDetail(claim)}
              initialFilter={claimsFilterInitial}
            />
          )}

          {insuranceActiveTab === 'settlement' && (
            <SettlementReportsView settlements={insuranceSettlements} />
          )}

          {insuranceActiveTab === 'servers' && (
            <ServerMonitoringView servers={insuranceServers} />
          )}

          {insuranceActiveTab === 'tickets' && (
            <SupportTicketsView
              tickets={insuranceTickets}
              currentExpert={insuranceCurrentExpert}
              onAddTicket={addInsuranceTicket}
              onAddMessage={addInsuranceTicketMessage}
            />
          )}

          {insuranceActiveTab === 'profile' && (
            <ExpertProfileView currentExpert={insuranceCurrentExpert} />
          )}
        </main>

        {/* Detailed Transparent Claim Adjudication Modal */}
        {selectedClaimForDetail && (
          <ClaimDetailModal
            claim={selectedClaimForDetail}
            onClose={() => setSelectedClaimForDetail(null)}
            onApprove={(claimId, notes) => {
              adjudicateInsuranceClaim(claimId, 'APPROVE', { expertNotes: notes });
            }}
            onReject={(claimId, reason, notes) => {
              adjudicateInsuranceClaim(claimId, 'REJECT', { reason, expertNotes: notes });
            }}
            onAddTicket={addInsuranceTicket}
          />
        )}

        {/* Notifications Slideover Drawer */}
        <NotificationDrawer
          isOpen={isNotificationDrawerOpen}
          onClose={() => setIsNotificationDrawerOpen(false)}
          notifications={insuranceNotifications}
          onMarkAllAsRead={handleMarkAllNotificationsRead}
          onSelectNotificationClaim={handleSelectNotificationClaim}
        />
      </div>
    </div>
  );
};
