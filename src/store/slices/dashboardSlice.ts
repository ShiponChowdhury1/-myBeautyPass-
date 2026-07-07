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
  SubscriptionStatus,
  SystemSettings,
  User,
} from '../../types';
import { notificationsApi, offersApi, partnersApi, settingsApi, usersApi } from '../../api';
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
};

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

export const fetchPartners = createAsyncThunk(
  'dashboard/fetchPartners',
  async (_, { rejectWithValue }) => {
    try {
      const response = await partnersApi.list();
      return response.items;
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
      return response.items;
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to load offers';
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
    handleRequest(state, action: PayloadAction<{ id: string; status: RequestStatus }>) {
      const request = state.requests.find((req) => req.id === action.payload.id);

      if (action.payload.status === 'Approved' && request) {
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
        req.id === action.payload.id ? { ...req, status: action.payload.status } : req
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
      });
  },
});

export const {
  deleteUser,
  togglePremium,
  deletePartner,
  togglePartnerStatus,
  handleRequest,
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
