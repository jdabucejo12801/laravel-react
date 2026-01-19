import { useState, useCallback } from 'react';
import { dashboardApi } from '../api';
import type {
  DashboardStatistics,
  Sale,
  Product,
  TopSellingProduct,
  SalesChartData,
  InventoryLog,
  InventorySummary,
  PaymentMethodBreakdown,
} from '../types';

export const useDashboard = () => {
  const [statistics, setStatistics] = useState<DashboardStatistics | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchStatistics = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await dashboardApi.getStatistics();
      setStatistics(data);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch statistics');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchRecentSales = useCallback(async (limit: number = 10): Promise<Sale[]> => {
    setLoading(true);
    setError(null);
    try {
      return await dashboardApi.getRecentSales(limit);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch recent sales');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchLowStockProducts = useCallback(async (limit: number = 10): Promise<Product[]> => {
    setLoading(true);
    setError(null);
    try {
      return await dashboardApi.getLowStockProducts(limit);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch low stock products');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchTopSellingProducts = useCallback(async (
    limit: number = 10,
    period: string = 'month'
  ): Promise<TopSellingProduct[]> => {
    setLoading(true);
    setError(null);
    try {
      return await dashboardApi.getTopSellingProducts(limit, period);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch top selling products');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchSalesChart = useCallback(async (days: number = 7): Promise<SalesChartData[]> => {
    setLoading(true);
    setError(null);
    try {
      return await dashboardApi.getSalesChart(days);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch sales chart data');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchRecentInventoryActivities = useCallback(async (limit: number = 10): Promise<InventoryLog[]> => {
    setLoading(true);
    setError(null);
    try {
      return await dashboardApi.getRecentInventoryActivities(limit);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch inventory activities');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchInventorySummary = useCallback(async (): Promise<InventorySummary[]> => {
    setLoading(true);
    setError(null);
    try {
      return await dashboardApi.getInventorySummary();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch inventory summary');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchPaymentMethodBreakdown = useCallback(async (period: string = 'month'): Promise<PaymentMethodBreakdown[]> => {
    setLoading(true);
    setError(null);
    try {
      return await dashboardApi.getPaymentMethodBreakdown(period);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch payment method breakdown');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    statistics,
    loading,
    error,
    fetchStatistics,
    fetchRecentSales,
    fetchLowStockProducts,
    fetchTopSellingProducts,
    fetchSalesChart,
    fetchRecentInventoryActivities,
    fetchInventorySummary,
    fetchPaymentMethodBreakdown,
  };
};

