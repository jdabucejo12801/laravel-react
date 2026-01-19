import { client } from './client';
import type {
  DashboardStatistics,
  Sale,
  Product,
  TopSellingProduct,
  SalesChartData,
  InventoryLog,
  InventorySummary,
  PaymentMethodBreakdown,
  ApiResponse,
} from '../types';

export const dashboardApi = {
  async getStatistics(): Promise<DashboardStatistics> {
    const { data } = await client.get<ApiResponse<DashboardStatistics>>('/dashboard/statistics');
    if (!data.data) throw new Error('Failed to fetch statistics');
    return data.data;
  },

  async getRecentSales(limit: number = 10): Promise<Sale[]> {
    const { data } = await client.get<ApiResponse<Sale[]>>('/dashboard/recent-sales', {
      params: { limit },
    });
    return data.data || [];
  },

  async getLowStockProducts(limit: number = 10): Promise<Product[]> {
    const { data } = await client.get<ApiResponse<Product[]>>('/dashboard/low-stock-products', {
      params: { limit },
    });
    return data.data || [];
  },

  async getTopSellingProducts(limit: number = 10, period: string = 'month'): Promise<TopSellingProduct[]> {
    const { data } = await client.get<ApiResponse<TopSellingProduct[]>>('/dashboard/top-selling-products', {
      params: { limit, period },
    });
    return data.data || [];
  },

  async getSalesChart(days: number = 7): Promise<SalesChartData[]> {
    const { data } = await client.get<ApiResponse<SalesChartData[]>>('/dashboard/sales-chart', {
      params: { days },
    });
    return data.data || [];
  },

  async getRecentInventoryActivities(limit: number = 10): Promise<InventoryLog[]> {
    const { data } = await client.get<ApiResponse<InventoryLog[]>>('/dashboard/recent-inventory-activities', {
      params: { limit },
    });
    return data.data || [];
  },

  async getInventorySummary(): Promise<InventorySummary[]> {
    const { data } = await client.get<ApiResponse<InventorySummary[]>>('/dashboard/inventory-summary');
    return data.data || [];
  },

  async getPaymentMethodBreakdown(period: string = 'month'): Promise<PaymentMethodBreakdown[]> {
    const { data } = await client.get<ApiResponse<PaymentMethodBreakdown[]>>('/dashboard/payment-method-breakdown', {
      params: { period },
    });
    return data.data || [];
  },
};

