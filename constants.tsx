
import { Property, Lead, Sale, PropertyStatus, LeadStatus } from './types';

export const MOCK_PROPERTIES: Property[] = [
  {
    id: 'p1',
    title: 'Skyline Luxury Penthouse',
    address: '123 Downtown Ave, Metropolis',
    price: 2450000,
    bedrooms: 4,
    bathrooms: 3.5,
    sqft: 3200,
    status: PropertyStatus.AVAILABLE,
    imageUrl: 'https://picsum.photos/seed/p1/800/600'
  },
  {
    id: 'p2',
    title: 'Serene Garden Villa',
    address: '45 Willow Lane, Suburbia',
    price: 890000,
    bedrooms: 3,
    bathrooms: 2,
    sqft: 2100,
    status: PropertyStatus.UNDER_CONTRACT,
    imageUrl: 'https://picsum.photos/seed/p2/800/600'
  },
  {
    id: 'p3',
    title: 'Modern Waterfront Condo',
    address: '88 Bay View Dr, Harbor City',
    price: 1200000,
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1500,
    status: PropertyStatus.AVAILABLE,
    imageUrl: 'https://picsum.photos/seed/p3/800/600'
  }
];

export const MOCK_LEADS: Lead[] = [
  {
    id: 'l1',
    name: 'John Doe',
    email: 'john@example.com',
    phone: '555-0101',
    interest: 'p1',
    budget: 2500000,
    status: LeadStatus.CONTACTED,
    createdAt: '2023-11-20'
  },
  {
    id: 'l2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    phone: '555-0102',
    interest: 'p2',
    budget: 900000,
    status: LeadStatus.NEGOTIATING,
    createdAt: '2023-11-22'
  }
];

export const MOCK_SALES: Sale[] = [
  {
    id: 's1',
    propertyId: 'p2',
    leadId: 'l2',
    salePrice: 875000,
    commission: 26250,
    date: '2023-11-25'
  }
];
