import { useState, useCallback } from 'react';
import { inventoryApi } from '../api';
import type {
  InventoryLog,
  InventoryFilters,
  StockAdjustmentData,
} from '../types';

export const useInventory = () => {
  const [logs, setLogs] = useState<InventoryLog[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchLogs = useCallback(async (filters?: InventoryFilters) => {
    setLoading(true);
    setError(null);
    try {
      const data = await inventoryApi.getAllLogs(filters);
      setLogs(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch inventory logs');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchProductLogs = useCallback(async (productId: number, filters?: InventoryFilters) => {
    setLoading(true);
    setError(null);
    try {
      const data = await inventoryApi.getProductLogs(productId, filters);
      setLogs(data);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch product logs');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const adjustStock = useCallback(async (
    productId: number,
    adjustmentData: StockAdjustmentData
  ): Promise<InventoryLog | null> => {
    setLoading(true);
    setError(null);
    try {
      const log = await inventoryApi.adjustStock(productId, adjustmentData);
      setLogs((prev) => [log, ...prev]);
      return log;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to adjust stock');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    logs,
    loading,
    error,
    fetchLogs,
    fetchProductLogs,
    adjustStock,
  };
};

