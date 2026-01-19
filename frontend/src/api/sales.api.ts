import { client } from './client';
import type {
  Sale,
  ApiResponse,
  SaleFilters,
  CreateSaleData,
} from '../types';

export const salesApi = {
  async getAll(filters?: SaleFilters): Promise<Sale[]> {
    const { data } = await client.get<ApiResponse<Sale[]>>('/sales', {
      params: filters,
    });
    return data.data || [];
  },

  async getById(id: number): Promise<Sale> {
    const { data } = await client.get<ApiResponse<Sale>>(`/sales/${id}`);
    if (!data.data) throw new Error('Sale not found');
    return data.data;
  },

  async create(saleData: CreateSaleData): Promise<Sale> {
    const { data } = await client.post<ApiResponse<Sale>>('/sales', saleData);
    if (!data.data) throw new Error('Failed to create sale');
    return data.data;
  },
};

