import { User } from '../../types';

export const mockUsers: User[] = [
  { id: '1', name: 'Alice Johnson', email: 'alice@example.com', city: 'New York', subscriptionStatus: 'Premium', joinedAt: '2023-10-01' },
  { id: '2', name: 'Bob Smith', email: 'bob@example.com', city: 'Los Angeles', subscriptionStatus: 'Free', joinedAt: '2023-11-15' },
  { id: '3', name: 'Charlie Brown', email: 'charlie@example.com', city: 'Chicago', subscriptionStatus: 'Premium', joinedAt: '2023-12-05' },
  { id: '4', name: 'Diana Prince', email: 'diana@example.com', city: 'Miami', subscriptionStatus: 'Expired', joinedAt: '2023-09-20' },
  { id: '5', name: 'Ethan Hunt', email: 'ethan@example.com', city: 'Seattle', subscriptionStatus: 'Free', joinedAt: '2024-01-10' },
];
