
export enum View {
  DASHBOARD = 'DASHBOARD',
  RESTAURANT = 'RESTAURANT',
  SPA = 'SPA',
  RETAIL = 'RETAIL',
  ACTIVITIES = 'ACTIVITIES',
  GUESTS = 'GUESTS',
  INVENTORY = 'INVENTORY',
  REPORTS = 'REPORTS'
}

export interface Guest {
  id: string;
  name: string;
  roomNumber: string;
  status: 'Checked-in' | 'VIP' | 'Checked-out';
  lastVisit: string;
  preferences: string[];
  totalSpend: number;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  stock: number;
}

export interface OrderItem {
  product: Product;
  quantity: number;
}

export interface SaleRecord {
  id: string;
  timestamp: string;
  amount: number;
  department: View;
  guestId?: string;
  items: OrderItem[];
}

export interface DashboardStats {
  dailyRevenue: number;
  activeTabs: number;
  occupancy: number;
  pendingPayments: number;
}
