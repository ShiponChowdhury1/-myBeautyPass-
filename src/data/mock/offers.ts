import { Offer } from '../../types';

export const mockOffers: Offer[] = [
  { id: 'o1', title: '50% Off Facial', partnerId: 'p1', partnerName: 'Glow Spa', discountPercentage: 50, category: 'Spa', validFrom: '2024-03-01', validTo: '2024-04-01', promoCode: 'GLOW50', premiumOnly: true },
  { id: 'o2', title: 'Free Haircut', partnerId: 'p2', partnerName: 'Elite Barber', discountPercentage: 100, category: 'Barber', validFrom: '2024-03-15', validTo: '2024-03-20', promoCode: 'FREEBARBER', premiumOnly: false },
];
