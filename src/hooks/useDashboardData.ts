import { useState } from 'react';
import {
  User,
  Partner,
  PartnershipRequest,
  Offer,
  OfferInput,
  Subscription,
  Notification,
  NotificationInput,
  DetectedSalon,
  SystemSettings,
  SubscriptionStatus,
  PartnerStatus,
  RequestStatus,
  DetectedSalonStatus,
} from '../types/index';
import {
  mockUsers,
  mockPartners,
  mockRequests,
  mockOffers,
  mockSubscriptions,
  mockNotifications,
  mockAnalytics,
  mockDetectedSalons,
  mockSystemSettings,
} from '../data/mock';

export function useDashboardData() {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [partners, setPartners] = useState<Partner[]>(mockPartners);
  const [requests, setRequests] = useState<PartnershipRequest[]>(mockRequests);
  const [offers, setOffers] = useState<Offer[]>(mockOffers);
  const [subscriptions, setSubscriptions] = useState<Subscription[]>(mockSubscriptions);
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [detectedSalons, setDetectedSalons] = useState<DetectedSalon[]>(mockDetectedSalons);
  const [systemSettings, setSystemSettings] = useState<SystemSettings>(mockSystemSettings);
  const [isScanning, setIsScanning] = useState(false);

  const deleteUser = (id: string) => setUsers((prev) => prev.filter((u) => u.id !== id));

  const togglePremium = (id: string, status: SubscriptionStatus) => {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, subscriptionStatus: status } : u)));
  };

  const deletePartner = (id: string) => setPartners((prev) => prev.filter((p) => p.id !== id));

  const togglePartnerStatus = (id: string, status: PartnerStatus) => {
    setPartners((prev) => prev.map((p) => (p.id === id ? { ...p, status } : p)));
  };

  const handleRequest = (id: string, status: RequestStatus) => {
    const request = requests.find((r) => r.id === id);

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
      setPartners((prev) => [...prev, newPartner]);
    }

    setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
  };

  const handleOfferSubmit = (offerData: OfferInput, isEdit: boolean) => {
    if (isEdit) {
      setOffers((prev) => {
        if (!prev.length) return prev;
        const firstOfferId = prev[0].id;
        return prev.map((o) => (o.id === firstOfferId ? { ...o, ...offerData } as Offer : o));
      });
      return;
    }

    const newOffer: Offer = {
      id: `o${Date.now()}`,
      title: offerData.title || '',
      partnerId: offerData.partnerId || '',
      partnerName: offerData.partnerName || '',
      discountPercentage: offerData.discountPercentage || 0,
      category: offerData.category || '',
      validFrom: offerData.validFrom || '',
      validTo: offerData.validTo || '',
      promoCode: offerData.promoCode || '',
      premiumOnly: Boolean(offerData.premiumOnly),
    };

    setOffers((prev) => [newOffer, ...prev]);
  };

  const deleteOffer = (id: string) => {
    setOffers((prev) => prev.filter((o) => o.id !== id));
  };

  const sendNotification = (data: NotificationInput) => {
    const newNotif: Notification = {
      id: `n${Date.now()}`,
      title: data.title || '',
      message: data.message || '',
      targetAudience: (data.targetAudience || 'All Users') as Notification['targetAudience'],
      targetCity: data.targetCity,
      sentAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
      openRate: 0,
    };

    setNotifications((prev) => [newNotif, ...prev]);
  };

  const handleScan = () => {
    setIsScanning(true);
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

      setDetectedSalons((prev) => [...newSalons, ...prev]);

      const scanNotif: Notification = {
        id: `n${Date.now()}`,
        title: 'AI Scan Complete',
        message: 'New beauty salons detected in configured cities.',
        targetAudience: 'All Users',
        sentAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
        openRate: 0,
      };
      setNotifications((prev) => [scanNotif, ...prev]);
      setIsScanning(false);
    }, 2000);
  };

  const updateSalonStatus = (id: string, status: DetectedSalonStatus) => {
    setDetectedSalons((prev) => prev.map((s) => (s.id === id ? { ...s, status } : s)));
  };

  const ignoreSalon = (id: string) => {
    setDetectedSalons((prev) => prev.filter((s) => s.id !== id));
  };

  const updateSalonNotes = (id: string, notes: string) => {
    setDetectedSalons((prev) => prev.map((s) => (s.id === id ? { ...s, notes } : s)));
  };

  return {
    analytics: mockAnalytics,
    users,
    partners,
    requests,
    offers,
    subscriptions,
    notifications,
    detectedSalons,
    systemSettings,
    isScanning,
    setSystemSettings,
    deleteUser,
    togglePremium,
    deletePartner,
    togglePartnerStatus,
    handleRequest,
    handleOfferSubmit,
    deleteOffer,
    sendNotification,
    handleScan,
    updateSalonStatus,
    ignoreSalon,
    updateSalonNotes,
  };
}
