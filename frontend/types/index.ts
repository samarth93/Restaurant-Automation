export interface User {
  id: string;
  email: string;
  role: 'ADMIN' | 'OWNER';
  createdAt: string;
  lastLogin?: string;
}

export interface Workspace {
  id: string;
  name: string;
  ownerId: string;
  ownerEmail: string;
  qrCode: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface MenuItem {
  id: string;
  workspaceId: string;
  name: string;
  description: string;
  price: number;
  ingredients: string[];
  category: string;
  imageUrl?: string;
  isAvailable: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Customer {
  id: string;
  workspaceId: string;
  name: string;
  phone: string;
  dateOfBirth: string;
  createdAt: string;
}

export interface OrderItem {
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  workspaceId: string;
  customerId: string;
  items: OrderItem[];
  totalAmount: number;
  orderDate: string;
  tableIdentifier: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  email: string;
  role: 'ADMIN' | 'OWNER';
  userId: string;
  workspaceId?: string;
}

export interface WorkspaceCreateRequest {
  name: string;
  ownerEmail: string;
  ownerPassword: string;
}

export interface MenuItemRequest {
  name: string;
  description: string;
  price: number;
  ingredients: string[];
  category: string;
  imageUrl?: string;
  isAvailable: boolean;
}

export interface OrderRequest {
  workspaceId: string;
  customerName: string;
  customerPhone: string;
  customerDateOfBirth: string;
  items: {
    menuItemId: string;
    quantity: number;
  }[];
  tableIdentifier?: string;
}

export interface DailyData {
  date: string;
  orders: number;
  revenue: number;
}

export interface RecentOrder {
  orderId: string;
  customerName: string;
  totalAmount: number;
  orderDate: string;
  itemCount: number;
}

export interface AnalyticsResponse {
  totalOrders: number;
  totalRevenue: number;
  averageOrderValue: number;
  uniqueCustomers: number;
  dailyData: DailyData[];
  popularCategories: Record<string, number>;
  recentOrders: RecentOrder[];
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface CartItem extends MenuItem {
  quantity: number;
}
