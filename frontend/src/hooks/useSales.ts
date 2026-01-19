import { useState, useCallback } from 'react';
import { salesApi } from '../api';
import type {
  Sale,
  SaleFilters,
  CreateSaleData,
} from '../types';

export const useSales = () => {
  const [sales, setSales] = useState<Sale[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchSales = useCallback(async (filters?: SaleFilters) => {
    setLoading(true);
    setError(null);
    try {
      const data = await salesApi.getAll(filters);
      setSales(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch sales');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchSaleById = useCallback(async (id: number): Promise<Sale | null> => {
    setLoading(true);
    setError(null);
    try {
      return await salesApi.getById(id);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch sale');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const createSale = useCallback(async (saleData: CreateSaleData): Promise<Sale | null> => {
    setLoading(true);
    setError(null);
    try {
      const sale = await salesApi.create(saleData);
      setSales((prev) => [sale, ...prev]);
      return sale;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create sale');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    sales,
    loading,
    error,
    fetchSales,
    fetchSaleById,
    createSale,
  };
};

