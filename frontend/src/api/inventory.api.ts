import { client } from './client';
import type {
  InventoryLog,
  ApiResponse,
  InventoryFilters,
  StockAdjustmentData,
} from '../types';

export const inventoryApi = {
  async getAllLogs(filters?: InventoryFilters): Promise<InventoryLog[]> {
    const { data } = await client.get<ApiResponse<InventoryLog[]>>('/inventory/logs', {
      params: filters,
    });
    return data.data || [];
  },

  async getProductLogs(productId: number, filters?: InventoryFilters): Promise<InventoryLog[]> {
    const { data } = await client.get<ApiResponse<InventoryLog[]>>(
      `/inventory/products/${productId}/logs`,
      { params: filters }
    );
    return data.data || [];
  },

  async adjustStock(productId: number, adjustmentData: StockAdjustmentData): Promise<InventoryLog> {
    const { data } = await client.post<ApiResponse<InventoryLog>>(
      `/inventory/products/${productId}/adjust`,
      adjustmentData
    );
    if (!data.data) throw new Error('Failed to adjust stock');
    return data.data;
  },
};

