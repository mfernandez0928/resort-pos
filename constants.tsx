
import React from 'react';
import { 
  LayoutDashboard, 
  Utensils, 
  Sparkles, 
  ShoppingBag, 
  CalendarDays, 
  Users, 
  Package, 
  BarChart3 
} from 'lucide-react';
import { View, Guest, Product } from './types';

export const COLORS = {
  beige: '#FAF9F6',
  ocean: '#0A2647',
  palm: '#2D5A27',
  gold: '#D4AF37'
};

export const MENU_ITEMS = [
  { id: View.DASHBOARD, label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
  { id: View.RESTAURANT, label: 'Restaurant & Bar', icon: <Utensils size={20} /> },
  { id: View.SPA, label: 'Spa & Wellness', icon: <Sparkles size={20} /> },
  { id: View.RETAIL, label: 'Gift Shop', icon: <ShoppingBag size={20} /> },
  { id: View.ACTIVITIES, label: 'Activities', icon: <CalendarDays size={20} /> },
  { id: View.GUESTS, label: 'Guest Profiles', icon: <Users size={20} /> },
  { id: View.INVENTORY, label: 'Inventory', icon: <Package size={20} /> },
  { id: View.REPORTS, label: 'Reports', icon: <BarChart3 size={20} /> },
];

export const MOCK_GUESTS: Guest[] = [
  {
    id: 'G101',
    name: 'Alexander Sterling',
    roomNumber: 'PH-01',
    status: 'VIP',
    lastVisit: '2024-05-15',
    preferences: ['Ocean view', 'No shellfish', 'Deep tissue massage'],
    totalSpend: 12450.00
  },
  {
    id: 'G102',
    name: 'Elena Rodriguez',
    roomNumber: '402',
    status: 'Checked-in',
    lastVisit: '2024-05-18',
    preferences: ['Late checkout', 'Yoga enthusiast'],
    totalSpend: 3200.50
  },
  {
    id: 'G103',
    name: 'Marcus Chen',
    roomNumber: '215',
    status: 'Checked-in',
    lastVisit: '2024-05-19',
    preferences: ['Morning coffee', 'Extra pillows'],
    totalSpend: 1850.75
  }
];

export const MOCK_PRODUCTS: Product[] = [
  // Restaurant
  { id: 'R1', name: 'Wagyu Beef Burger', price: 32.00, category: 'Food', image: 'https://picsum.photos/seed/burger/400/300', stock: 50 },
  { id: 'R2', name: 'Truffle Pasta', price: 28.00, category: 'Food', image: 'https://picsum.photos/seed/pasta/400/300', stock: 40 },
  { id: 'R3', name: 'Signature Mojito', price: 18.00, category: 'Drinks', image: 'https://picsum.photos/seed/cocktail/400/300', stock: 100 },
  { id: 'R4', name: 'Chardonnay Reserve', price: 85.00, category: 'Drinks', image: 'https://picsum.photos/seed/wine/400/300', stock: 24 },
  
  // Spa
  { id: 'S1', name: 'Deep Tissue Massage (60m)', price: 150.00, category: 'Massage', image: 'https://picsum.photos/seed/spa1/400/300', stock: 10 },
  { id: 'S2', name: 'Hydrating Facial', price: 120.00, category: 'Face', image: 'https://picsum.photos/seed/spa2/400/300', stock: 15 },
  
  // Retail
  { id: 'RT1', name: 'Resort Silk Kaftan', price: 240.00, category: 'Apparel', image: 'https://picsum.photos/seed/dress/400/300', stock: 5 },
  { id: 'RT2', name: 'Artisanal Sunscreen', price: 35.00, category: 'Essentials', image: 'https://picsum.photos/seed/cream/400/300', stock: 45 },
];
