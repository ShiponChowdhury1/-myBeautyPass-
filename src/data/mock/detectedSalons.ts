import { DetectedSalon } from '../../types';

export const mockDetectedSalons: DetectedSalon[] = [
  {
    id: 'ds1',
    name: 'Luxe Beauty Bar',
    city: 'New York',
    address: '123 Broadway, NY 10001',
    phone: '212-555-0199',
    website: 'https://luxebeauty.com',
    rating: 4.8,
    detectionDate: '2024-03-14',
    status: 'New',
    notes: 'High volume salon in Manhattan.'
  },
  {
    id: 'ds2',
    name: 'Serenity Nails',
    city: 'Los Angeles',
    address: '456 Sunset Blvd, CA 90028',
    phone: '310-555-0288',
    website: 'https://serenitynails.la',
    rating: 4.5,
    detectionDate: '2024-03-13',
    status: 'Contacted',
    notes: 'Spoke with manager, interested in partnership.'
  },
  {
    id: 'ds3',
    name: 'The Barber Shop',
    city: 'Chicago',
    address: '789 Michigan Ave, IL 60611',
    phone: '312-555-0377',
    website: 'https://thebarbershop.chi',
    rating: 4.2,
    detectionDate: '2024-03-12',
    status: 'Invited'
  }
];
