import { Partner } from '../../types';

export const mockPartners: Partner[] = [
  { 
    id: 'p1', 
    businessName: 'Glow Spa', 
    contactName: 'Sarah Miller', 
    city: 'New York', 
    phone: '555-0101', 
    email: 'contact@glowspa.com', 
    status: 'Active',
    metrics: { clicks: 1250, favorites: 450, redemptions: 89 }
  },
  { 
    id: 'p2', 
    businessName: 'Elite Barber', 
    contactName: 'John Cutter', 
    city: 'Los Angeles', 
    phone: '555-0102', 
    email: 'info@elitebarber.com', 
    status: 'Active',
    metrics: { clicks: 850, favorites: 210, redemptions: 45 }
  },
  { 
    id: 'p3', 
    businessName: 'Zen Yoga', 
    contactName: 'Maya Zen', 
    city: 'Chicago', 
    phone: '555-0103', 
    email: 'hello@zenyoga.com', 
    status: 'Inactive',
    metrics: { clicks: 420, favorites: 115, redemptions: 12 }
  },
];
