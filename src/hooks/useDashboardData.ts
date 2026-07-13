import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../store';
import {
  addDetectedSalons,
  addNotification,
  closeOfferModal,
  closeSalonDetails,
  deleteOffer as deleteOfferAction,
  deletePartner as deletePartnerAction,
  deleteUser as deleteUserAction,
  fetchOffers,
  fetchPartners,
  fetchNotifications,
  fetchRequests,
  fetchUsers,
  fetchDashboardOverview,
  fetchSubscriptionInsights,
  fetchSubscriptionPlans,
  updateSubscriptionPlan,
  fetchDetectedSalons,
  handleOfferSubmit as handleOfferSubmitAction,
  handleRequest as handleRequestAction,
  ignoreSalon as ignoreSalonAction,
  openOfferModal,
  openSalonDetails,
  saveSystemSettings,
  sendNotification as sendNotificationAction,
  setIsScanning,
  setNotificationsModalOpen,
  setSettingsDraft,
  setSettingsTab,
  setUsersCityFilter,
  setUsersSearch,
  setUsersSubFilter,
  togglePartnerStatus as togglePartnerStatusAction,
  togglePremium as togglePremiumAction,
  updateSalonNotes as updateSalonNotesAction,
  updateSalonStatus as updateSalonStatusAction,
  updateSettingsDraftField,
} from '../store';
import {
  DetectedSalon,
  DetectedSalonStatus,
  Notification,
  NotificationInput,
  OfferInput,
  PartnerStatus,
  RequestStatus,
  SubscriptionStatus,
  SystemSettings,
} from '../types/index';

export function useDashboardData() {
  const dispatch = useAppDispatch();
  const {
    analytics,
    users,
    partners,
    requests,
    offers,
    subscriptions,
    notifications,
    notificationsLoading,
    notificationsError,
    detectedSalons,
    systemSettings,
    isScanning,
    usersLoading,
    usersError,
    partnersLoading,
    partnersError,
    offersLoading,
    offersError,
    requestsLoading,
    requestsError,
    settingsSaving,
    settingsError,
    usersSearch,
    usersCityFilter,
    usersSubFilter,
    isOfferModalOpen,
    editingOfferId,
    isNotificationModalOpen,
    isSalonDetailsOpen,
    selectedSalonId,
    settingsTab,
    settingsDraft,
    overview,
    overviewLoading,
    overviewError,
    subscriptionPlans,
    monthlyRevenue,
    conversionRate,
    subscriptionInsightsLoading,
    subscriptionInsightsError,
    subscriptionPlansLoading,
    subscriptionPlansError,
    detectedSalonsLoading,
    detectedSalonsError,
  } = useAppSelector((state) => state.dashboard);

  const deleteUser = (id: string) => dispatch(deleteUserAction(id));

  const togglePremium = (id: string, status: SubscriptionStatus) =>
    dispatch(togglePremiumAction({ id, status }));

  const deletePartner = (id: string) => dispatch(deletePartnerAction(id));

  const togglePartnerStatus = (id: string, status: PartnerStatus) =>
    dispatch(togglePartnerStatusAction({ id, status }));

  const handleRequest = (id: string, status: RequestStatus) =>
    dispatch(handleRequestAction({ id, status }));

  const handleOfferSubmit = (offerData: OfferInput, isEdit: boolean) =>
    dispatch(handleOfferSubmitAction({ data: offerData, isEdit }));

  const deleteOffer = (id: string) => dispatch(deleteOfferAction(id));

  const sendNotification = (data: NotificationInput) => dispatch(sendNotificationAction(data));



  const handleScan = () => {
    dispatch(setIsScanning(true));
    setTimeout(() => {
      const newSalons: DetectedSalon[] = [
        {
          id: `ds${Date.now()}`,
          name: 'Radiant Glow Studio',
          city: 'Miami',
          address: '789 Ocean Dr, FL 33139',
          phone: '305-555-0922',
          website: 'https://radiantglow.miami',
          rating: 4.7,
          detectionDate: new Date().toISOString().split('T')[0],
          status: 'New',
        },
        {
          id: `ds${Date.now() + 1}`,
          name: 'Urban Cuts',
          city: 'Seattle',
          address: '101 Pine St, WA 98101',
          phone: '206-555-0833',
          website: 'https://urbancuts.sea',
          rating: 4.4,
          detectionDate: new Date().toISOString().split('T')[0],
          status: 'New',
        },
      ];

      dispatch(addDetectedSalons(newSalons));

      const scanNotif: Notification = {
        id: `n${Date.now()}`,
        title: 'AI Scan Complete',
        message: 'New beauty salons detected in configured cities.',
        targetAudience: 'All Users',
        sentAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
        openRate: 0,
      };
      dispatch(addNotification(scanNotif));
      dispatch(setIsScanning(false));
    }, 2000);
  };

  const refreshNotifications = useCallback(() => dispatch(fetchNotifications()), [dispatch]);
  const refreshUsers = useCallback(
    (params?: { search?: string; city?: string; status?: string }) =>
      dispatch(fetchUsers(params)),
    [dispatch]
  );
  const refreshPartners = useCallback(() => dispatch(fetchPartners()), [dispatch]);
  const refreshOffers = useCallback(() => dispatch(fetchOffers()), [dispatch]);
  const refreshRequests = useCallback(() => dispatch(fetchRequests()), [dispatch]);
  const refreshDashboardOverview = useCallback(() => dispatch(fetchDashboardOverview()), [dispatch]);
  const refreshSubscriptionInsights = useCallback(() => dispatch(fetchSubscriptionInsights()), [dispatch]);
  const refreshSubscriptionPlans = useCallback(() => dispatch(fetchSubscriptionPlans()), [dispatch]);
  const refreshDetectedSalons = useCallback(() => dispatch(fetchDetectedSalons()), [dispatch]);

  const updateSalonStatus = (id: string, status: DetectedSalonStatus) =>
    dispatch(updateSalonStatusAction({ id, status }));

  const ignoreSalon = (id: string) => dispatch(ignoreSalonAction(id));

  const updateSalonNotes = (id: string, notes: string) =>
    dispatch(updateSalonNotesAction({ id, notes }));

  return {
    analytics,
    users,
    partners,
    requests,
    offers,
    subscriptions,
    notifications,
    notificationsLoading,
    notificationsError,
    detectedSalons,
    systemSettings,
    isScanning,
    usersLoading,
    usersError,
    partnersLoading,
    partnersError,
    offersLoading,
    offersError,
    requestsLoading,
    requestsError,
    setSystemSettings: (settings: SystemSettings) => dispatch(saveSystemSettings(settings)),
    settingsSaving,
    settingsError,
    overview,
    overviewLoading,
    overviewError,
    subscriptionPlans,
    monthlyRevenue,
    conversionRate,
    subscriptionInsightsLoading,
    subscriptionInsightsError,
    subscriptionPlansLoading,
    subscriptionPlansError,
    detectedSalonsLoading,
    detectedSalonsError,
    usersSearch,
    usersCityFilter,
    usersSubFilter,
    isOfferModalOpen,
    editingOfferId,
    isNotificationModalOpen,
    isSalonDetailsOpen,
    selectedSalonId,
    settingsTab,
    settingsDraft,
    setUsersSearch: (value: string) => dispatch(setUsersSearch(value)),
    setUsersCityFilter: (value: string) => dispatch(setUsersCityFilter(value)),
    setUsersSubFilter: (value: string) => dispatch(setUsersSubFilter(value)),
    openOfferModal: (offerId: string | null) => dispatch(openOfferModal(offerId)),
    closeOfferModal: () => dispatch(closeOfferModal()),
    setNotificationsModalOpen: (open: boolean) => dispatch(setNotificationsModalOpen(open)),
    openSalonDetails: (salonId: string) => dispatch(openSalonDetails(salonId)),
    closeSalonDetails: () => dispatch(closeSalonDetails()),
    setSettingsTab: (tab: string) => dispatch(setSettingsTab(tab)),
    setSettingsDraft: (settings: SystemSettings) => dispatch(setSettingsDraft(settings)),
    updateSettingsDraftField: (field: keyof SystemSettings, value: string) =>
      dispatch(updateSettingsDraftField({ field, value })),
    deleteUser,
    togglePremium,
    deletePartner,
    togglePartnerStatus,
    updatePlan: (payload: { id: string; price: string; discountText: string; isPopular: boolean }) =>
      dispatch(updateSubscriptionPlan(payload)),
    handleRequest,
    handleOfferSubmit,
    deleteOffer,
    sendNotification,
    handleScan,
    updateSalonStatus,
    ignoreSalon,
    updateSalonNotes,
    refreshNotifications,
    refreshUsers,
    refreshPartners,
    refreshOffers,
    refreshRequests,
    refreshDashboardOverview,
    refreshSubscriptionInsights,
    refreshSubscriptionPlans,
    refreshDetectedSalons,
  };
}
