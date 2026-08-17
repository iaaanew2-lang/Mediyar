import React, { useState } from 'react';
import { 
  X, 
  History 
} from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';
import { Sidebar } from './layout/Sidebar';
import { Header } from './layout/Header';
import { DashboardOverview } from './dashboard/DashboardOverview';
import { NewRequestsModule } from './orders/NewRequestsModule';
import { FulfillmentModule } from './fulfillment/FulfillmentModule';
import { FinanceModule } from './finance/FinanceModule';
import { PharmacyProfileModule } from './profile/PharmacyProfileModule';
import { PrescriptionReviewModal } from './orders/PrescriptionReviewModal';
import { NotificationDrawer } from './common/NotificationDrawer';
import { AuthModule } from './auth/AuthModule';
import { PharmacyProfile } from '../../types/pharmacy';

export const PharmacyPortal: React.FC = () => {
  const {
    isPharmacyOpen,
    setIsPharmacyOpen,
    pharmacyProfile,
    setPharmacyProfile,
    pharmacyOrders,
    pharmacyFinanceTransactions,
    pharmacyMonthlySettlements,
    pharmacyNotifications,
    setPharmacyNotifications,
    pharmacyActiveTab,
    setPharmacyActiveTab,
    isPharmacyAuthenticated,
    setIsPharmacyAuthenticated,
    selectedOrderForReview,
    setSelectedOrderForReview,
    submitPharmacyAvailabilityResponse,
    updatePharmacyOrderStatus,
    stampDeliveryDocument,
    triggerGhostStockReroute,
    auditEvents
  } = useEcosystem();

  const [isNotificationDrawerOpen, setIsNotificationDrawerOpen] = useState(false);
  const [showAuditModal, setShowAuditModal] = useState(false);

  const handleLoginSuccess = (userProfile: PharmacyProfile) => {
    setPharmacyProfile(userProfile);
    setIsPharmacyAuthenticated(true);
    setPharmacyActiveTab('dashboard');
  };

  const handleLogout = () => {
    setIsPharmacyAuthenticated(false);
  };

  const handleMarkAllNotificationsRead = () => {
    setPharmacyNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  if (!isPharmacyAuthenticated) {
    return (
      <div className="relative min-h-screen bg-slate-50">
        <AuthModule onLoginSuccess={handleLoginSuccess} currentProfile={pharmacyProfile} />
      </div>
    );
  }

  const pendingRequestsCount = pharmacyOrders.filter((o) => o.status === 'PENDING_REVIEW').length;
  const preparingCount = pharmacyOrders.filter(
    (o) => o.status === 'PREPARING' || o.status === 'READY_FOR_DISPATCH'
  ).length;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-['Vazirmatn',sans-serif] dir-rtl selection:bg-teal-500 selection:text-white relative">
      {/* Desktop Fixed Right Sidebar */}
      <Sidebar
        activeTab={pharmacyActiveTab}
        setActiveTab={setPharmacyActiveTab}
        profile={pharmacyProfile}
        pendingRequestsCount={pendingRequestsCount}
        preparingCount={preparingCount}
        onLogout={handleLogout}
      />

      {/* Fixed Top Header */}
      <Header
        isPharmacyOpen={isPharmacyOpen}
        setIsPharmacyOpen={setIsPharmacyOpen}
        profile={pharmacyProfile}
        notifications={pharmacyNotifications}
        onOpenNotifications={() => setIsNotificationDrawerOpen(true)}
        activeTab={pharmacyActiveTab}
      />

      {/* Main SaaS Workspace Content */}
      <main className="pr-64 pt-20 min-h-screen p-6 bg-slate-50">
        <div className="max-w-7xl mx-auto space-y-6">
          {pharmacyActiveTab === 'dashboard' && (
            <DashboardOverview
              orders={pharmacyOrders}
              onSelectOrderForReview={(ord) => setSelectedOrderForReview(ord)}
              onUpdateOrderStatus={updatePharmacyOrderStatus}
              onTriggerReroute={triggerGhostStockReroute}
              onNavigateTab={(tab) => setPharmacyActiveTab(tab)}
              isPharmacyOpen={isPharmacyOpen}
            />
          )}

          {pharmacyActiveTab === 'new-requests' && (
            <NewRequestsModule
              orders={pharmacyOrders}
              onSelectOrderForReview={(ord) => setSelectedOrderForReview(ord)}
              onUpdateOrderStatus={updatePharmacyOrderStatus}
              onTriggerReroute={triggerGhostStockReroute}
              isPharmacyOpen={isPharmacyOpen}
            />
          )}

          {pharmacyActiveTab === 'fulfillment' && (
            <FulfillmentModule
              orders={pharmacyOrders}
              profile={pharmacyProfile}
              onUpdateOrderStatus={updatePharmacyOrderStatus}
              onTriggerReroute={triggerGhostStockReroute}
              onStampDeliveryDocument={stampDeliveryDocument}
            />
          )}

          {pharmacyActiveTab === 'finance' && (
            <FinanceModule
              transactions={pharmacyFinanceTransactions}
              monthlyStatements={pharmacyMonthlySettlements}
            />
          )}

          {pharmacyActiveTab === 'profile' && (
            <PharmacyProfileModule
              profile={pharmacyProfile}
              onUpdateProfile={(updated) => setPharmacyProfile(updated)}
            />
          )}
        </div>
      </main>

      {/* Modals & Overlay Drawers */}
      <PrescriptionReviewModal
        order={selectedOrderForReview}
        onClose={() => setSelectedOrderForReview(null)}
        onSubmitAvailability={submitPharmacyAvailabilityResponse}
      />

      <NotificationDrawer
        isOpen={isNotificationDrawerOpen}
        onClose={() => setIsNotificationDrawerOpen(false)}
        notifications={pharmacyNotifications}
        onMarkAllAsRead={handleMarkAllNotificationsRead}
        onNotificationClick={(notif) => {
          setPharmacyNotifications((prev) =>
            prev.map((n) => (n.id === notif.id ? { ...n, isRead: true } : n))
          );
        }}
      />

      {/* Audit Trail Modal */}
      {showAuditModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl border border-slate-200">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-teal-100 text-teal-800 flex items-center justify-center">
                  <History className="w-4 h-4 text-teal-800" />
                </div>
                <div>
                  <h3 className="font-extrabold text-sm text-slate-900">
                    لاگ رویدادهای همگام‌سازی بین پورتال‌ها (Audit Trail)
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    رویدادهای ثبت نسخه، اعلام موجودی، پرداخت، EDR و تحویل به پیک
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowAuditModal(false)}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 overflow-y-auto space-y-2.5 flex-1">
              {auditEvents.map((evt) => (
                <div
                  key={evt.id}
                  className="p-3 bg-slate-50 border border-slate-200/80 rounded-xl text-xs space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        evt.category === 'PATIENT' ? 'bg-teal-100 text-teal-800' :
                        evt.category === 'PHARMACY' ? 'bg-emerald-100 text-emerald-800' :
                        evt.category === 'FINANCE' ? 'bg-amber-100 text-amber-800' :
                        evt.category === 'COURIER' ? 'bg-purple-100 text-purple-800' :
                        'bg-slate-200 text-slate-700'
                      }`}>
                        {evt.category}
                      </span>
                      <span className="font-mono text-slate-400 text-[10px]">{evt.eventType}</span>
                    </div>
                    <span className="text-[10px] text-slate-400">{evt.timestamp}</span>
                  </div>

                  <p className="text-slate-800 font-medium pt-1">{evt.summary}</p>
                  <div className="text-[11px] text-slate-500 flex items-center justify-between pt-1 border-t border-slate-200/50">
                    <span>انجام‌دهنده: {evt.actor}</span>
                    {evt.orderId && <span className="font-mono">سفارش: {evt.orderId}</span>}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3 bg-slate-50 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setShowAuditModal(false)}
                className="px-4 py-2 bg-slate-800 text-white rounded-xl text-xs font-bold hover:bg-slate-700 cursor-pointer"
              >
                بستن
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
