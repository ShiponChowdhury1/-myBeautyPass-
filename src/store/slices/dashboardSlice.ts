import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type {
  AnalyticsData,
  DetectedSalon,
  DetectedSalonStatus,
  Notification,
  NotificationInput,
  Offer,
  OfferInput,
  Partner,
  PartnerStatus,
  PartnershipRequest,
  RequestStatus,
  Subscription,
  SubscriptionPlan,
  SubscriptionStatus,
  SystemSettings,
  User,
} from '../../types';
import { notificationsApi, offersApi, partnersApi, pendingPartnersApi, settingsApi, usersApi, dashboardApi, subscriptionsApi, aiSalonDetectionApi } from '../../api';
import type { DashboardOverviewData } from '../../api/dashboard';
import {
  mockAnalytics,
  mockDetectedSalons,
  mockNotifications,
  mockOffers,
  mockPartners,
  mockRequests,
  mockSubscriptions,
  mockSystemSettings,
  mockUsers,
} from '../../data/mock';

type DashboardState = {
  analytics: AnalyticsData[];
  users: User[];
  partners: Partner[];
  requests: PartnershipRequest[];
  offers: Offer[];
  subscriptions: Subscription[];
  notifications: Notification[];
  detectedSalons: DetectedSalon[];
  systemSettings: SystemSettings;
  isScanning: boolean;
  usersSearch: string;
  usersCityFilter: string;
  usersSubFilter: string;
  isOfferModalOpen: boolean;
  editingOfferId: string | null;
  isNotificationModalOpen: boolean;
  isSalonDetailsOpen: boolean;
  selectedSalonId: string | null;
  settingsTab: string;
  settingsDraft: SystemSettings;
  overview: DashboardOverviewData;
  overviewLoading: boolean;
  overviewError: string | null;
  usersLoading: boolean;
  usersError: string | null;
  partnersLoading: boolean;
  partnersError: string | null;
  offersLoading: boolean;
  offersError: string | null;
  settingsSaving: boolean;
  settingsError: string | null;
  notificationsLoading: boolean;
  notificationsError: string | null;
  requestsLoading: boolean;
  requestsError: string | null;
  subscriptionPlans: SubscriptionPlan[];
  monthlyRevenue: number;
  conversionRate: number;
  subscriptionInsightsLoading: boolean;
  subscriptionInsightsError: string | null;
  subscriptionPlansLoading: boolean;
  subscriptionPlansError: string | null;
  detectedSalonsLoading: boolean;
  detectedSalonsError: string | null;
};

const initialOverview: DashboardOverviewData = {
  cards: {
    totalUsers: mockUsers.length,
    totalPartners: mockPartners.length,
    activeOffers: mockOffers.length,
    premiumUsers: mockUsers.filter((u) => u.subscriptionStatus === 'Premium').length,
  },
  cardTrends: {
    totalUsers: { value: 12, label: '+12%', isPositive: true },
    totalPartners: { value: 5, label: '+5%', isPositive: true },
    activeOffers: { value: 2, label: '-2%', isPositive: false },
    premiumUsers: { value: 18, label: '+18%', isPositive: true },
  },
  userGrowth: mockAnalytics.map((a) => ({ date: a.date, count: a.newUsers })),
  activeUsers: mockAnalytics.map((a) => ({ date: a.date, count: a.activeUsers })),
  recentActivity: [
    {
      type: 'user',
      message: 'New user registered: Sarah Connor',
      user_id: 1,
      city: 'New York',
      created_at: new Date().toISOString(),
    },
  ],
  topPartners: mockPartners.slice(0, 3).map((p, idx) => ({
    id: idx + 1,
    name: p.businessName,
    redemptions: p.metrics.redemptions,
    status: p.status,
  })),
};

const initialState: DashboardState = {
  analytics: mockAnalytics,
  users: mockUsers,
  partners: mockPartners,
  requests: mockRequests,
  offers: mockOffers,
  subscriptions: mockSubscriptions,
  notifications: mockNotifications,
  detectedSalons: mockDetectedSalons,
  systemSettings: mockSystemSettings,
  isScanning: false,
  usersSearch: '',
  usersCityFilter: 'All',
  usersSubFilter: 'All',
  isOfferModalOpen: false,
  editingOfferId: null,
  isNotificationModalOpen: false,
  isSalonDetailsOpen: false,
  selectedSalonId: null,
  settingsTab: 'Profile',
  settingsDraft: mockSystemSettings,
  overview: initialOverview,
  overviewLoading: false,
  overviewError: null,
  usersLoading: false,
  usersError: null,
  partnersLoading: false,
  partnersError: null,
  offersLoading: false,
  offersError: null,
  settingsSaving: false,
  settingsError: null,
  notificationsLoading: false,
  notificationsError: null,
  requestsLoading: false,
  requestsError: null,
  subscriptionPlans: [],
  monthlyRevenue: 0,
  conversionRate: 0,
  subscriptionInsightsLoading: false,
  subscriptionInsightsError: null,
  subscriptionPlansLoading: false,
  subscriptionPlansError: null,
  detectedSalonsLoading: false,
  detectedSalonsError: null,
};

export const fetchRequests = createAsyncThunk(
  'dashboard/fetchRequests',
  async (_, { rejectWithValue }) => {
    try {
      const response = await pendingPartnersApi.list();
      const rawRequests = response.data || [];
      return rawRequests.map((r: any) => ({
        id: String(r.userId),
        businessName: r.profile?.brandName || r.profile?.serviceProviderName || '',
        contactName: r.profile?.contactPersonName || '',
        city: r.profile?.cityLocation || '',
        phone: r.profile?.phoneNumber || '',
        email: r.email || '',
        status: r.approvalStatus === 'pending' ? 'Pending' as const
              : r.approvalStatus === 'approved' ? 'Approved' as const
              : 'Rejected' as const,
        submittedAt: r.createdAt || new Date().toISOString(),
      }));
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to load requests';
      return rejectWithValue(message);
    }
  }
);

export const handleRequest = createAsyncThunk(
  'dashboard/handleRequest',
  async (payload: { id: string; status: RequestStatus }, { rejectWithValue }) => {
    try {
      const action = payload.status === 'Approved' ? 'approve' : 'reject';
      await pendingPartnersApi.approveReject(Number(payload.id), action);
      return payload;
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to process request';
      return rejectWithValue(message);
    }
  }
);

export const fetchUsers = createAsyncThunk(
  'dashboard/fetchUsers',
  async (params: { search?: string; city?: string; status?: string } | undefined, { rejectWithValue }) => {
    try {
      const response = await usersApi.list(params);
      return response.data;
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to load users';
      return rejectWithValue(message);
    }
  }
);

export const fetchDashboardOverview = createAsyncThunk(
  'dashboard/fetchOverview',
  async (_, { rejectWithValue }) => {
    try {
      const response = await dashboardApi.getOverview();
      return response.data;
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to load dashboard overview';
      return rejectWithValue(message);
    }
  }
);

export const fetchPartners = createAsyncThunk(
  'dashboard/fetchPartners',
  async (_, { rejectWithValue }) => {
    try {
      const response = await partnersApi.list();
      const rawPartners = response.data || [];
      return rawPartners.map((p: any) => ({
        id: String(p.id),
        businessName: p.businessName,
        contactName: p.ownerName,
        city: p.city,
        phone: '',
        email: '',
        status: (p.status || 'Active') as PartnerStatus,
        metrics: {
          clicks: p.performance?.clicks ?? 0,
          favorites: 0,
          redemptions: p.performance?.used ?? 0,
        },
      }));
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to load partners';
      return rejectWithValue(message);
    }
  }
);

export const fetchOffers = createAsyncThunk(
  'dashboard/fetchOffers',
  async (_, { rejectWithValue }) => {
    try {
      const response = await offersApi.list();
      const rawOffers = response.data || [];
      return rawOffers.map((o: any) => ({
        id: String(o.id),
        title: o.offerTitle || '',
        partnerId: '',
        partnerName: o.partner || '',
        discountPercentage: o.discount ?? 0,
        category: '',
        validFrom: '',
        validTo: o.validUntil || '',
        promoCode: o.code || '',
        premiumOnly: o.premium?.toUpperCase() === 'PREMIUM ONLY',
      }));
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to load offers';
      return rejectWithValue(message);
    }
  }
);

export const fetchSubscriptionInsights = createAsyncThunk(
  'dashboard/fetchSubscriptionInsights',
  async (_, { rejectWithValue }) => {
    try {
      const response = await subscriptionsApi.getInsights();
      const insightsData = response.data || { monthlyRevenue: 0, premiumConversion: 0, subscriptions: [] };
      return {
        monthlyRevenue: insightsData.monthlyRevenue,
        premiumConversion: insightsData.premiumConversion,
        subscriptions: (insightsData.subscriptions || []).map((sub: any) => ({
          id: String(sub.id),
          userId: '',
          userName: sub.user || '',
          plan: sub.plan || '',
          startDate: sub.startDate || '',
          endDate: sub.endDate || '',
          status: sub.status?.toUpperCase() === 'ACTIVE' ? 'Active' as const : 'Expired' as const,
        })),
      };
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to load subscription insights';
      return rejectWithValue(message);
    }
  }
);

export const fetchSubscriptionPlans = createAsyncThunk(
  'dashboard/fetchSubscriptionPlans',
  async (_, { rejectWithValue }) => {
    try {
      const response = await subscriptionsApi.getPlans();
      const rawPlans = response.data || [];
      return rawPlans.map((plan: any) => ({
        id: String(plan.id),
        name: plan.name || '',
        displayName: plan.display_name || '',
        price: plan.price || '0.00',
        currency: plan.currency || 'EUR',
        billingCycle: plan.billing_cycle || 'monthly',
        discountText: plan.discount_text || '',
        features: plan.features || [],
        isPopular: !!plan.is_popular,
        themeColor: plan.theme_color || '#FF69B4',
        isActive: !!plan.is_active,
      }));
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to load subscription plans';
      return rejectWithValue(message);
    }
  }
);

export const updateSubscriptionPlan = createAsyncThunk(
  'dashboard/updateSubscriptionPlan',
  async (
    payload: { id: string; price: string; discountText: string; isPopular: boolean },
    { rejectWithValue }
  ) => {
    try {
      const response = await subscriptionsApi.updatePlan(payload.id, {
        price: payload.price,
        discount_text: payload.discountText,
        is_popular: payload.isPopular,
      });
      const plan = response.data;
      return {
        id: String(plan.id),
        name: plan.name || '',
        displayName: plan.display_name || '',
        price: plan.price || '0.00',
        currency: plan.currency || 'EUR',
        billingCycle: plan.billing_cycle || 'monthly',
        discountText: plan.discount_text || '',
        features: plan.features || [],
        isPopular: !!plan.is_popular,
        themeColor: plan.theme_color || '#FF69B4',
        isActive: !!plan.is_active,
      };
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to update plan';
      return rejectWithValue(message);
    }
  }
);

export const fetchDetectedSalons = createAsyncThunk(
  'dashboard/fetchDetectedSalons',
  async (_, { rejectWithValue }) => {
    try {
      const response = await aiSalonDetectionApi.list();
      const rawSalons = response.data || [];
      return rawSalons.map((salon: any) => {
        let mappedStatus: DetectedSalonStatus = 'New';
        const rawStatus = String(salon.status || '').toLowerCase();
        if (rawStatus === 'new') mappedStatus = 'New';
        else if (rawStatus === 'contacted') mappedStatus = 'Contacted';
        else if (rawStatus === 'invited') mappedStatus = 'Invited';
        else if (rawStatus === 'partnered') mappedStatus = 'Partnered';
        
        return {
          id: String(salon.id),
          name: salon.salonName || '',
          city: salon.city || '',
          address: salon.address || '',
          phone: salon.phone || '',
          website: salon.website || '',
          rating: salon.rating ?? 0,
          detectionDate: salon.detected || '',
          status: mappedStatus,
          notes: '',
        };
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to load detected salons';
      return rejectWithValue(message);
    }
  }
);

export const fetchNotifications = createAsyncThunk(
  'dashboard/fetchNotifications',
  async (_, { rejectWithValue }) => {
    try {
      const response = await notificationsApi.list();
      return response.items;
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to load notifications';
      return rejectWithValue(message);
    }
  }
);

export const saveSystemSettings = createAsyncThunk(
  'dashboard/saveSystemSettings',
  async (payload: SystemSettings, { rejectWithValue }) => {
    try {
      return await settingsApi.update(payload);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to save settings';
      return rejectWithValue(message);
    }
  }
);

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    deleteUser(state, action: PayloadAction<string>) {
      state.users = state.users.filter((user) => user.id !== action.payload);
    },
    togglePremium(state, action: PayloadAction<{ id: string; status: SubscriptionStatus }>) {
      state.users = state.users.map((user) =>
        user.id === action.payload.id
          ? { ...user, subscriptionStatus: action.payload.status }
          : user
      );
    },
    deletePartner(state, action: PayloadAction<string>) {
      state.partners = state.partners.filter((partner) => partner.id !== action.payload);
    },
    togglePartnerStatus(state, action: PayloadAction<{ id: string; status: PartnerStatus }>) {
      state.partners = state.partners.map((partner) =>
        partner.id === action.payload.id ? { ...partner, status: action.payload.status } : partner
      );
    },
    handleOfferSubmit(state, action: PayloadAction<{ data: OfferInput; isEdit: boolean }>) {
      const { data, isEdit } = action.payload;

      if (isEdit) {
        if (!state.offers.length) return;
        const firstOfferId = state.offers[0].id;
        state.offers = state.offers.map((offer) =>
          offer.id === firstOfferId ? ({ ...offer, ...data } as Offer) : offer
        );
        return;
      }

      const newOffer: Offer = {
        id: `o${Date.now()}`,
        title: data.title || '',
        partnerId: data.partnerId || '',
        partnerName: data.partnerName || '',
        discountPercentage: data.discountPercentage || 0,
        category: data.category || '',
        validFrom: data.validFrom || '',
        validTo: data.validTo || '',
        promoCode: data.promoCode || '',
        premiumOnly: Boolean(data.premiumOnly),
      };

      state.offers = [newOffer, ...state.offers];
    },
    deleteOffer(state, action: PayloadAction<string>) {
      state.offers = state.offers.filter((offer) => offer.id !== action.payload);
    },
    sendNotification(state, action: PayloadAction<NotificationInput>) {
      const data = action.payload;
      const newNotification: Notification = {
        id: `n${Date.now()}`,
        title: data.title || '',
        message: data.message || '',
        targetAudience: (data.targetAudience || 'All Users') as Notification['targetAudience'],
        targetCity: data.targetCity,
        sentAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
        openRate: 0,
      };

      state.notifications = [newNotification, ...state.notifications];
    },
    addNotification(state, action: PayloadAction<Notification>) {
      state.notifications = [action.payload, ...state.notifications];
    },
    setNotifications(state, action: PayloadAction<Notification[]>) {
      state.notifications = action.payload;
    },
    setIsScanning(state, action: PayloadAction<boolean>) {
      state.isScanning = action.payload;
    },
    addDetectedSalons(state, action: PayloadAction<DetectedSalon[]>) {
      state.detectedSalons = [...action.payload, ...state.detectedSalons];
    },
    updateSalonStatus(state, action: PayloadAction<{ id: string; status: DetectedSalonStatus }>) {
      state.detectedSalons = state.detectedSalons.map((salon) =>
        salon.id === action.payload.id ? { ...salon, status: action.payload.status } : salon
      );
    },
    ignoreSalon(state, action: PayloadAction<string>) {
      state.detectedSalons = state.detectedSalons.filter((salon) => salon.id !== action.payload);
    },
    updateSalonNotes(state, action: PayloadAction<{ id: string; notes: string }>) {
      state.detectedSalons = state.detectedSalons.map((salon) =>
        salon.id === action.payload.id ? { ...salon, notes: action.payload.notes } : salon
      );
    },
    setSystemSettings(state, action: PayloadAction<SystemSettings>) {
      state.systemSettings = action.payload;
    },
    setUsersSearch(state, action: PayloadAction<string>) {
      state.usersSearch = action.payload;
    },
    setUsersCityFilter(state, action: PayloadAction<string>) {
      state.usersCityFilter = action.payload;
    },
    setUsersSubFilter(state, action: PayloadAction<string>) {
      state.usersSubFilter = action.payload;
    },
    openOfferModal(state, action: PayloadAction<string | null>) {
      state.isOfferModalOpen = true;
      state.editingOfferId = action.payload;
    },
    closeOfferModal(state) {
      state.isOfferModalOpen = false;
      state.editingOfferId = null;
    },
    setNotificationsModalOpen(state, action: PayloadAction<boolean>) {
      state.isNotificationModalOpen = action.payload;
    },
    openSalonDetails(state, action: PayloadAction<string>) {
      state.isSalonDetailsOpen = true;
      state.selectedSalonId = action.payload;
    },
    closeSalonDetails(state) {
      state.isSalonDetailsOpen = false;
      state.selectedSalonId = null;
    },
    setSettingsTab(state, action: PayloadAction<string>) {
      state.settingsTab = action.payload;
    },
    setSettingsDraft(state, action: PayloadAction<SystemSettings>) {
      state.settingsDraft = action.payload;
    },
    updateSettingsDraftField(
      state,
      action: PayloadAction<{ field: keyof SystemSettings; value: string }>
    ) {
      state.settingsDraft = {
        ...state.settingsDraft,
        [action.payload.field]: action.payload.value,
      };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDashboardOverview.pending, (state) => {
        state.overviewLoading = true;
        state.overviewError = null;
      })
      .addCase(fetchDashboardOverview.fulfilled, (state, action) => {
        state.overviewLoading = false;
        if (action.payload) {
          state.overview = action.payload;
        }
      })
      .addCase(fetchDashboardOverview.rejected, (state, action) => {
        state.overviewLoading = false;
        state.overviewError = (action.payload as string) || 'Failed to load dashboard overview';
      })
      .addCase(fetchUsers.pending, (state) => {
        state.usersLoading = true;
        state.usersError = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.usersLoading = false;
        const rawUsers = action.payload || [];
        state.users = rawUsers.map((u: any) => ({
          id: String(u.id),
          name: u.name,
          email: u.email,
          city: u.city,
          subscriptionStatus: (u.status || 'Free') as SubscriptionStatus,
          joinedAt: u.joinedAt || new Date().toISOString(),
        }));
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.usersLoading = false;
        state.usersError = (action.payload as string) || 'Failed to load users';
      })
      .addCase(fetchPartners.pending, (state) => {
        state.partnersLoading = true;
        state.partnersError = null;
      })
      .addCase(fetchPartners.fulfilled, (state, action) => {
        state.partnersLoading = false;
        state.partners = action.payload;
      })
      .addCase(fetchPartners.rejected, (state, action) => {
        state.partnersLoading = false;
        state.partnersError = (action.payload as string) || 'Failed to load partners';
      })
      .addCase(fetchOffers.pending, (state) => {
        state.offersLoading = true;
        state.offersError = null;
      })
      .addCase(fetchOffers.fulfilled, (state, action) => {
        state.offersLoading = false;
        state.offers = action.payload;
      })
      .addCase(fetchOffers.rejected, (state, action) => {
        state.offersLoading = false;
        state.offersError = (action.payload as string) || 'Failed to load offers';
      })
      .addCase(saveSystemSettings.pending, (state) => {
        state.settingsSaving = true;
        state.settingsError = null;
      })
      .addCase(saveSystemSettings.fulfilled, (state, action) => {
        state.settingsSaving = false;
        state.systemSettings = action.payload;
        state.settingsDraft = action.payload;
      })
      .addCase(saveSystemSettings.rejected, (state, action) => {
        state.settingsSaving = false;
        state.settingsError = (action.payload as string) || 'Failed to save settings';
      })
      .addCase(fetchNotifications.pending, (state) => {
        state.notificationsLoading = true;
        state.notificationsError = null;
      })
      .addCase(fetchNotifications.fulfilled, (state, action) => {
        state.notificationsLoading = false;
        state.notifications = action.payload;
      })
      .addCase(fetchNotifications.rejected, (state, action) => {
        state.notificationsLoading = false;
        state.notificationsError = (action.payload as string) || 'Failed to load notifications';
      })
      .addCase(fetchRequests.pending, (state) => {
        state.requestsLoading = true;
        state.requestsError = null;
      })
      .addCase(fetchRequests.fulfilled, (state, action) => {
        state.requestsLoading = false;
        state.requests = action.payload;
      })
      .addCase(fetchRequests.rejected, (state, action) => {
        state.requestsLoading = false;
        state.requestsError = (action.payload as string) || 'Failed to load requests';
      })
      .addCase(handleRequest.pending, (state) => {
        state.requestsLoading = true;
        state.requestsError = null;
      })
      .addCase(handleRequest.fulfilled, (state, action) => {
        state.requestsLoading = false;
        const { id, status } = action.payload;
        const request = state.requests.find((req) => req.id === id);

        if (status === 'Approved' && request) {
          const newPartner: Partner = {
            id: `p${Date.now()}`,
            businessName: request.businessName,
            contactName: request.contactName,
            city: request.city,
            phone: request.phone,
            email: request.email,
            status: 'Active',
            metrics: { clicks: 0, favorites: 0, redemptions: 0 },
          };
          state.partners = [...state.partners, newPartner];
        }

        state.requests = state.requests.map((req) =>
          req.id === id ? { ...req, status } : req
        );
      })
      .addCase(handleRequest.rejected, (state, action) => {
        state.requestsLoading = false;
        state.requestsError = (action.payload as string) || 'Failed to process request';
      })
      .addCase(fetchSubscriptionInsights.pending, (state) => {
        state.subscriptionInsightsLoading = true;
        state.subscriptionInsightsError = null;
      })
      .addCase(fetchSubscriptionInsights.fulfilled, (state, action) => {
        state.subscriptionInsightsLoading = false;
        state.monthlyRevenue = action.payload.monthlyRevenue;
        state.conversionRate = action.payload.premiumConversion;
        state.subscriptions = action.payload.subscriptions;
      })
      .addCase(fetchSubscriptionInsights.rejected, (state, action) => {
        state.subscriptionInsightsLoading = false;
        state.subscriptionInsightsError = (action.payload as string) || 'Failed to load subscription insights';
      })
      .addCase(fetchSubscriptionPlans.pending, (state) => {
        state.subscriptionPlansLoading = true;
        state.subscriptionPlansError = null;
      })
      .addCase(fetchSubscriptionPlans.fulfilled, (state, action) => {
        state.subscriptionPlansLoading = false;
        state.subscriptionPlans = action.payload;
      })
      .addCase(fetchSubscriptionPlans.rejected, (state, action) => {
        state.subscriptionPlansLoading = false;
        state.subscriptionPlansError = (action.payload as string) || 'Failed to load subscription plans';
      })
      .addCase(updateSubscriptionPlan.pending, (state) => {
        state.subscriptionPlansLoading = true;
        state.subscriptionPlansError = null;
      })
      .addCase(updateSubscriptionPlan.fulfilled, (state, action) => {
        state.subscriptionPlansLoading = false;
        const updatedPlan = action.payload;
        state.subscriptionPlans = state.subscriptionPlans.map((plan) =>
          plan.id === updatedPlan.id ? updatedPlan : plan
        );
      })
      .addCase(updateSubscriptionPlan.rejected, (state, action) => {
        state.subscriptionPlansLoading = false;
        state.subscriptionPlansError = (action.payload as string) || 'Failed to update plan';
      })
      .addCase(fetchDetectedSalons.pending, (state) => {
        state.detectedSalonsLoading = true;
        state.detectedSalonsError = null;
      })
      .addCase(fetchDetectedSalons.fulfilled, (state, action) => {
        state.detectedSalonsLoading = false;
        state.detectedSalons = action.payload;
      })
      .addCase(fetchDetectedSalons.rejected, (state, action) => {
        state.detectedSalonsLoading = false;
        state.detectedSalonsError = (action.payload as string) || 'Failed to load detected salons';
      });
  },
});

export const {
  deleteUser,
  togglePremium,
  deletePartner,
  togglePartnerStatus,
  handleOfferSubmit,
  deleteOffer,
  sendNotification,
  addNotification,
  setNotifications,
  setIsScanning,
  addDetectedSalons,
  updateSalonStatus,
  ignoreSalon,
  updateSalonNotes,
  setSystemSettings,
  setUsersSearch,
  setUsersCityFilter,
  setUsersSubFilter,
  openOfferModal,
  closeOfferModal,
  setNotificationsModalOpen,
  openSalonDetails,
  closeSalonDetails,
  setSettingsTab,
  setSettingsDraft,
  updateSettingsDraftField,
} = dashboardSlice.actions;
export default dashboardSlice.reducer;
