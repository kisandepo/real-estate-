
export enum PropertyStatus {
  AVAILABLE = 'Available',
  UNDER_CONTRACT = 'Under Contract',
  SOLD = 'Sold',
  OFF_MARKET = 'Off Market'
}

export enum LeadStatus {
  NEW = 'New',
  CONTACTED = 'Contacted',
  NEGOTIATING = 'Negotiating',
  CLOSED = 'Closed',
  LOST = 'Lost'
}

export interface Property {
  id: string;
  title: string;
  address: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  status: PropertyStatus;
  imageUrl: string;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  interest: string; // ID of property
  budget: number;
  status: LeadStatus;
  createdAt: string;
}

export interface Sale {
  id: string;
  propertyId: string;
  leadId: string;
  salePrice: number;
  commission: number;
  date: string;
}

export interface MarketInsight {
  title: string;
  content: string;
  type: 'TREND' | 'OPPORTUNITY' | 'WARNING';
}
