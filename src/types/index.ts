/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// ========================================
// USER TYPES
// ========================================
export type UserStatus = 'Active' | 'Inactive' | 'Pending';

export interface User {
  id: string;
  name: string;
  email: string;
  city: string;
  subscriptionStatus: SubscriptionStatus;
  joinedAt: string;
}

// ========================================
// SUBSCRIPTION TYPES
// ========================================
export type SubscriptionStatus = 'Premium' | 'Free' | 'Expired';

export interface Subscription {
  id: string;
  userId: string;
  userName: string;
  plan: string;
  startDate: string;
  endDate: string;
  status: 'Active' | 'Expired';
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  displayName: string;
  price: string;
  currency: string;
  billingCycle: string;
  discountText: string;
  features: string[];
  isPopular: boolean;
  themeColor: string;
  isActive: boolean;
}

// ========================================
// PARTNER TYPES
// ========================================
export type PartnerStatus = 'Active' | 'Inactive' | 'Pending';

export interface Partner {
  id: string;
  businessName: string;
  contactName: string;
  city: string;
  phone: string;
  email: string;
  status: PartnerStatus;
  metrics: {
    clicks: number;
    favorites: number;
    redemptions: number;
  };
}

// ========================================
// PARTNERSHIP REQUEST TYPES
// ========================================
export type RequestStatus = 'Pending' | 'Approved' | 'Rejected';

export interface PartnershipRequest {
  id: string;
  businessName: string;
  contactName: string;
  city: string;
  phone: string;
  email: string;
  status: RequestStatus;
  notes?: string;
  submittedAt: string;
}

// ========================================
// OFFER TYPES
// ========================================
export interface Offer {
  id: string;
  title: string;
  partnerId: string;
  partnerName: string;
  discountPercentage: number;
  category: string;
  validFrom: string;
  validTo: string;
  promoCode: string;
  premiumOnly: boolean;
}

export interface OfferInput {
  title: string;
  partnerId: string;
  partnerName: string;
  discountPercentage: number;
  category: string;
  validFrom: string;
  validTo: string;
  promoCode: string;
  premiumOnly: boolean;
}

// ========================================
// NOTIFICATION TYPES
// ========================================
export interface Notification {
  id: string;
  title: string;
  message: string;
  targetAudience: 'All Users' | 'Premium Users' | 'Specific City';
  targetCity?: string;
  sentAt: string;
  openRate: number;
}

export interface NotificationInput {
  title: string;
  message: string;
  targetAudience: Notification['targetAudience'];
  targetCity?: string;
}

// ========================================
// ANALYTICS TYPES
// ========================================
export interface AnalyticsData {
  date: string;
  newUsers: number;
  activeUsers: number;
  revenue: number;
}

// ========================================
// DETECTED SALON TYPES
// ========================================
export type DetectedSalonStatus = 'New' | 'Contacted' | 'Invited' | 'Partnered';

export interface DetectedSalon {
  id: string;
  name: string;
  city: string;
  address: string;
  phone: string;
  website: string;
  rating: number;
  detectionDate: string;
  status: DetectedSalonStatus;
  notes?: string;
}

// ========================================
// SYSTEM SETTINGS TYPES
// ========================================
export interface SystemSettings {
  adminName: string;
  adminEmail: string;
  aboutUs: string;
  privacyPolicy: string;
  termsOfService: string;
}

// ========================================
// AUTH TYPES
// ========================================
export type AuthMode = 'login' | 'forgot-password' | 'verify-otp' | 'reset-password';
