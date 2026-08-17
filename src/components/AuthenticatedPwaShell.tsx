import React from 'react';
import { AppHeader } from './AppHeader';
import { BottomNavBar } from './BottomNavBar';
import { MainTab, UserProfileData, OrderRecord } from '../types';

interface AuthenticatedPwaShellProps {
  userProfile: UserProfileData;
  activeTab: MainTab;
  onNavigate: (tab: MainTab) => void;
  activeOrder?: OrderRecord;
  children: React.ReactNode;
}

export const AuthenticatedPwaShell: React.FC<AuthenticatedPwaShellProps> = ({
  userProfile,
  activeTab,
  onNavigate,
  activeOrder,
  children,
}) => {
  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans dir-rtl text-right overflow-x-hidden">
      {/* Centered PWA Phone / Mobile Shell on Desktop */}
      <div className="max-w-md w-full min-h-screen bg-white shadow-2xl mx-auto flex flex-col relative pb-20 border-x border-slate-200">
        
        {/* Sticky App Header */}
        <AppHeader
          userProfile={userProfile}
          activeTab={activeTab}
          onNavigate={onNavigate}
          activeOrder={activeOrder}
        />

        {/* Scrollable Main In-App Content */}
        <main className="flex-1 p-4 sm:p-5 bg-white space-y-4">
          {children}
        </main>

        {/* Sticky / Fixed Bottom Navigation Bar */}
        <BottomNavBar
          activeTab={activeTab}
          onNavigate={onNavigate}
          activeOrder={activeOrder}
        />
      </div>
    </div>
  );
};
