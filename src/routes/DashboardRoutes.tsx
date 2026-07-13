import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { APP_ROUTES } from '../constants/navigation';
import {
  DashboardSection,
  UsersSection,
  PartnersSection,
  RequestsSection,
  OffersSection,
  SubscriptionsSection,
  NotificationsSection,
  AISalonDetectionSection,
  SettingsSection,
} from '../components/sections';
import type { useDashboardData } from '../hooks/useDashboardData';

type DashboardData = ReturnType<typeof useDashboardData>;

interface DashboardRoutesProps {
  data: DashboardData;
}

export const DashboardRoutes: React.FC<DashboardRoutesProps> = ({ data }) => {
  return (
    <Routes>
      <Route
        path={APP_ROUTES.dashboard}
        element={
          <DashboardSection
            overview={data.overview}
            loading={data.overviewLoading}
            error={data.overviewError}
            onFetchOverview={data.refreshDashboardOverview}
          />
        }
      />
      <Route
        path={APP_ROUTES.users}
        element={
          <UsersSection
            users={data.users}
            onDeleteUser={data.deleteUser}
            onTogglePremium={data.togglePremium}
            searchValue={data.usersSearch}
            cityFilter={data.usersCityFilter}
            subFilter={data.usersSubFilter}
            onSearchChange={data.setUsersSearch}
            onCityFilterChange={data.setUsersCityFilter}
            onSubFilterChange={data.setUsersSubFilter}
            onFetchUsers={data.refreshUsers}
            loading={data.usersLoading}
            error={data.usersError}
          />
        }
      />
      <Route
        path={APP_ROUTES.partners}
        element={
          <PartnersSection
            partners={data.partners}
            onDeletePartner={data.deletePartner}
            onTogglePartnerStatus={data.togglePartnerStatus}
            onFetchPartners={data.refreshPartners}
            loading={data.partnersLoading}
            error={data.partnersError}
          />
        }
      />
      <Route
        path={APP_ROUTES.requests}
        element={
          <RequestsSection
            requests={data.requests}
            onHandleRequest={data.handleRequest}
            onFetchRequests={data.refreshRequests}
            loading={data.requestsLoading}
            error={data.requestsError}
          />
        }
      />
      <Route
        path={APP_ROUTES.offers}
        element={
          <OffersSection
            offers={data.offers}
            partners={data.partners}
            onDeleteOffer={data.deleteOffer}
            onSubmitOffer={data.handleOfferSubmit}
            isOfferModalOpen={data.isOfferModalOpen}
            editingOfferId={data.editingOfferId}
            onOpenOfferModal={data.openOfferModal}
            onCloseOfferModal={data.closeOfferModal}
          />
        }
      />
      <Route
        path={APP_ROUTES.subscriptions}
        element={<SubscriptionsSection subscriptions={data.subscriptions} analytics={data.analytics} />}
      />
      <Route
        path={APP_ROUTES.notifications}
        element={
          <NotificationsSection
            notifications={data.notifications}
            onSendNotification={data.sendNotification}
            isNotificationModalOpen={data.isNotificationModalOpen}
            onNotificationModalChange={data.setNotificationsModalOpen}
          />
        }
      />
      <Route
        path={APP_ROUTES.aiSalonDetection}
        element={
          <AISalonDetectionSection
            detectedSalons={data.detectedSalons}
            isScanning={data.isScanning}
            onScan={data.handleScan}
            onUpdateSalonStatus={data.updateSalonStatus}
            onIgnoreSalon={data.ignoreSalon}
            onUpdateSalonNotes={data.updateSalonNotes}
            isSalonDetailsOpen={data.isSalonDetailsOpen}
            selectedSalonId={data.selectedSalonId}
            onOpenSalonDetails={data.openSalonDetails}
            onCloseSalonDetails={data.closeSalonDetails}
          />
        }
      />
      <Route
        path={APP_ROUTES.settings}
        element={
          <SettingsSection
            onUpdateSettings={data.setSystemSettings}
            settingsTab={data.settingsTab}
            settingsDraft={data.settingsDraft}
            onSettingsTabChange={data.setSettingsTab}
            onSettingsDraftChange={data.updateSettingsDraftField}
            settingsSaving={data.settingsSaving}
            settingsError={data.settingsError}
          />
        }
      />
      <Route path="*" element={<Navigate to={APP_ROUTES.dashboard} replace />} />
    </Routes>
  );
};
