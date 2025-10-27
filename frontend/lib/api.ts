import axios, { AxiosInstance, AxiosError } from 'axios';
import { 
  LoginRequest, 
  LoginResponse, 
  WorkspaceCreateRequest, 
  Workspace, 
  MenuItem, 
  MenuItemRequest, 
  OrderRequest, 
  Order,
  AnalyticsResponse,
  ApiResponse 
} from '@/types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api';

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor to add token
    this.client.interceptors.request.use(
      (config) => {
        const token = this.getToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        if (error.response?.status === 401) {
          this.clearToken();
          if (typeof window !== 'undefined') {
            window.location.href = '/login';
          }
        }
        return Promise.reject(error);
      }
    );
  }

  // Token management
  getToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('token');
    }
    return null;
  }

  setToken(token: string): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem('token', token);
    }
  }

  clearToken(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
  }

  // Auth endpoints
  async login(credentials: LoginRequest): Promise<ApiResponse<LoginResponse>> {
    const response = await this.client.post<ApiResponse<LoginResponse>>('/auth/login', credentials);
    if (response.data.success && response.data.data.token) {
      this.setToken(response.data.data.token);
      if (typeof window !== 'undefined') {
        localStorage.setItem('user', JSON.stringify(response.data.data));
      }
    }
    return response.data;
  }

  async logout(): Promise<void> {
    this.clearToken();
  }

  // Admin workspace endpoints
  async createWorkspace(data: WorkspaceCreateRequest): Promise<ApiResponse<Workspace>> {
    const response = await this.client.post<ApiResponse<Workspace>>('/admin/workspaces', data);
    return response.data;
  }

  async getAllWorkspaces(): Promise<ApiResponse<Workspace[]>> {
    const response = await this.client.get<ApiResponse<Workspace[]>>('/admin/workspaces');
    return response.data;
  }

  async getWorkspace(id: string): Promise<ApiResponse<Workspace>> {
    const response = await this.client.get<ApiResponse<Workspace>>(`/admin/workspaces/${id}`);
    return response.data;
  }

  async deleteWorkspace(id: string): Promise<ApiResponse<void>> {
    const response = await this.client.delete<ApiResponse<void>>(`/admin/workspaces/${id}`);
    return response.data;
  }

  // Owner menu endpoints
  async getOwnerMenu(workspaceId: string): Promise<ApiResponse<MenuItem[]>> {
    const response = await this.client.get<ApiResponse<MenuItem[]>>(`/owner/menu?workspaceId=${workspaceId}`);
    return response.data;
  }

  async createMenuItem(workspaceId: string, data: MenuItemRequest): Promise<ApiResponse<MenuItem>> {
    const response = await this.client.post<ApiResponse<MenuItem>>(`/owner/menu?workspaceId=${workspaceId}`, data);
    return response.data;
  }

  async updateMenuItem(id: string, workspaceId: string, data: MenuItemRequest): Promise<ApiResponse<MenuItem>> {
    const response = await this.client.put<ApiResponse<MenuItem>>(`/owner/menu/${id}?workspaceId=${workspaceId}`, data);
    return response.data;
  }

  async deleteMenuItem(id: string, workspaceId: string): Promise<ApiResponse<void>> {
    const response = await this.client.delete<ApiResponse<void>>(`/owner/menu/${id}?workspaceId=${workspaceId}`);
    return response.data;
  }

  // Public menu endpoint
  async getPublicMenu(workspaceId: string): Promise<ApiResponse<MenuItem[]>> {
    const response = await this.client.get<ApiResponse<MenuItem[]>>(`/menu/${workspaceId}`);
    return response.data;
  }

  // Order endpoints
  async createOrder(data: OrderRequest): Promise<ApiResponse<Order>> {
    const response = await this.client.post<ApiResponse<Order>>('/orders', data);
    return response.data;
  }

  // Analytics endpoints
  async getDailyAnalytics(workspaceId: string): Promise<ApiResponse<AnalyticsResponse>> {
    const response = await this.client.get<ApiResponse<AnalyticsResponse>>(`/analytics/daily?workspaceId=${workspaceId}`);
    return response.data;
  }

  async getWeeklyAnalytics(workspaceId: string): Promise<ApiResponse<AnalyticsResponse>> {
    const response = await this.client.get<ApiResponse<AnalyticsResponse>>(`/analytics/weekly?workspaceId=${workspaceId}`);
    return response.data;
  }

  async getYearlyAnalytics(workspaceId: string): Promise<ApiResponse<AnalyticsResponse>> {
    const response = await this.client.get<ApiResponse<AnalyticsResponse>>(`/analytics/yearly?workspaceId=${workspaceId}`);
    return response.data;
  }
}

export const api = new ApiClient();
