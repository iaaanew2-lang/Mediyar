import React, { useState } from 'react';
import {
  SupportNavTab,
  AdminNavTab,
  StandardEvent,
} from '../../types/fsd';
import { DEMO_SUPPORT_USER, DEMO_ADMIN_USER } from '../../data/adminMockData';
import { EmitEventParams } from '../../services/eventEngine';
import { LoginGate } from './LoginGate';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { EventToastNotification } from './EventToastNotification';
import { EventDrawer } from './EventDrawer';
import { useEcosystem } from '../../context/EcosystemContext';

// Support Role Views
import { LiveOperationsDashboard } from './views/support/LiveOperationsDashboard';
import { ExceptionsCancellationsView } from './views/support/ExceptionsCancellationsView';
import { ReturnsDisputesView } from './views/support/ReturnsDisputesView';
import { UnifiedTicketsView } from './views/support/UnifiedTicketsView';

// Super Admin Role Views
import { SystemPipelineMonitorView } from './views/admin/SystemPipelineMonitorView';
import { PharmacyVerificationView } from './views/admin/PharmacyVerificationView';
import { InsuranceExpertsView } from './views/admin/InsuranceExpertsView';
import { InsuranceHealthView } from './views/admin/InsuranceHealthView';
import { SystemConfigView } from './views/admin/SystemConfigView';
import { GlobalAuditTrailView } from './views/admin/GlobalAuditTrailView';

export const AdminPortal: React.FC = () => {
  const {
    adminCurrentUser,
    setAdminCurrentUser,
    adminActiveSupportTab,
    setAdminActiveSupportTab,
    adminActiveAdminTab,
    setAdminActiveAdminTab,
    adminOrders,
    adminPharmacies,
    adminExperts,
    adminTickets,
    adminSystemConfig,
    adminAuditTrail,
    emitAdminEvent
  } = useEcosystem();

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isEventDrawerOpen, setIsEventDrawerOpen] = useState<boolean>(false);
  const [activeToastEvent, setActiveToastEvent] = useState<StandardEvent | null>(null);

  // Dispatch event conforming to Medyar event architecture
  const handleEmitEvent = (params: EmitEventParams) => {
    if (!adminCurrentUser) return;
    const event = emitAdminEvent(params);
    setActiveToastEvent(event);
  };

  // Quick switch role between Support and Super Admin
  const handleSwitchRole = () => {
    if (adminCurrentUser?.role === 'SUPPORT_AGENT') {
      setAdminCurrentUser(DEMO_ADMIN_USER);
    } else {
      setAdminCurrentUser(DEMO_SUPPORT_USER);
    }
  };

  // If not logged in, render the LoginGate
  if (!adminCurrentUser) {
    return <LoginGate onLogin={(user) => setAdminCurrentUser(user)} />;
  }

  const isSupport = adminCurrentUser.role === 'SUPPORT_AGENT';

  return (
    <div className="flex h-screen w-screen bg-slate-100 overflow-hidden font-sans text-slate-800 dir-rtl antialiased selection:bg-teal-500 selection:text-white">
      {/* Fixed Right Navigation Sidebar */}
      <Sidebar
        currentUser={adminCurrentUser}
        activeSupportTab={adminActiveSupportTab}
        setActiveSupportTab={setAdminActiveSupportTab}
        activeAdminTab={adminActiveAdminTab}
        setActiveAdminTab={setAdminActiveAdminTab}
        orders={adminOrders}
        pharmacies={adminPharmacies}
        tickets={adminTickets}
        emittedEventsCount={adminAuditTrail.length}
        onLogout={() => setAdminCurrentUser(null)}
        onSwitchRole={handleSwitchRole}
      />

      {/* Main Content Workspace */}
      <div className="flex-1 mr-64 flex flex-col min-w-0 h-full overflow-hidden">
        {/* Top Desktop Portal Header */}
        <Header
          currentUser={adminCurrentUser}
          activeSupportTab={adminActiveSupportTab}
          activeAdminTab={adminActiveAdminTab}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onOpenEventDrawer={() => setIsEventDrawerOpen(true)}
          emittedEventsCount={adminAuditTrail.length}
        />

        {/* Scrollable View Area */}
        <main className="flex-1 overflow-y-auto p-6 bg-slate-100/90 custom-scrollbar">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* WORKSPACE A: SUPPORT & OPERATIONS AGENT VIEWS */}
            {isSupport && (
              <>
                {adminActiveSupportTab === 'SUPPORT_DASHBOARD' && (
                  <LiveOperationsDashboard
                    orders={adminOrders}
                    tickets={adminTickets}
                    setActiveTab={setAdminActiveSupportTab}
                    searchQuery={searchQuery}
                  />
                )}

                {adminActiveSupportTab === 'EXCEPTIONS_CANCELLATIONS' && (
                  <ExceptionsCancellationsView
                    orders={adminOrders}
                    emitEvent={handleEmitEvent}
                    searchQuery={searchQuery}
                  />
                )}

                {adminActiveSupportTab === 'RETURNS_DISPUTES' && (
                  <ReturnsDisputesView
                    orders={adminOrders}
                    emitEvent={handleEmitEvent}
                    searchQuery={searchQuery}
                  />
                )}

                {adminActiveSupportTab === 'UNIFIED_TICKETS' && (
                  <UnifiedTicketsView
                    tickets={adminTickets}
                    emitEvent={handleEmitEvent}
                    searchQuery={searchQuery}
                  />
                )}
              </>
            )}

            {/* WORKSPACE B: SUPER ADMIN & OVERSEER VIEWS */}
            {!isSupport && (
              <>
                {adminActiveAdminTab === 'ADMIN_PIPELINE' && (
                  <SystemPipelineMonitorView
                    orders={adminOrders}
                    searchQuery={searchQuery}
                  />
                )}

                {adminActiveAdminTab === 'PHARMACY_VERIFICATION' && (
                  <PharmacyVerificationView
                    pharmacies={adminPharmacies}
                    emitEvent={handleEmitEvent}
                    searchQuery={searchQuery}
                  />
                )}

                {adminActiveAdminTab === 'INSURANCE_EXPERTS' && (
                  <InsuranceExpertsView
                    experts={adminExperts}
                    emitEvent={handleEmitEvent}
                    searchQuery={searchQuery}
                  />
                )}

                {adminActiveAdminTab === 'INSURANCE_HEALTH' && (
                  <InsuranceHealthView />
                )}

                {adminActiveAdminTab === 'SYSTEM_CONFIG' && (
                  <SystemConfigView
                    systemConfig={adminSystemConfig}
                    emitEvent={handleEmitEvent}
                  />
                )}

                {adminActiveAdminTab === 'GLOBAL_AUDIT_TRAIL' && (
                  <GlobalAuditTrailView
                    auditTrail={adminAuditTrail}
                    searchQuery={searchQuery}
                  />
                )}
              </>
            )}
          </div>
        </main>
      </div>

      {/* Floating Standard Event Toast Notification */}
      <EventToastNotification
        event={activeToastEvent}
        onClose={() => setActiveToastEvent(null)}
        onOpenDrawer={() => setIsEventDrawerOpen(true)}
      />

      {/* Real-time Standard Event JSON Stream Drawer */}
      <EventDrawer
        isOpen={isEventDrawerOpen}
        onClose={() => setIsEventDrawerOpen(false)}
        auditTrail={adminAuditTrail}
      />
    </div>
  );
};
