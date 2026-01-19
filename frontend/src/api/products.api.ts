import { client } from './client';
import type {
  Product,
  ApiResponse,
  ProductFilters,
  CreateProductData,
  UpdateProductData,
} from '../types';

export const productsApi = {
  async getAll(filters?: ProductFilters): Promise<Product[]> {
    const { data } = await client.get<ApiResponse<Product[]>>('/api/products', {
      params: filters,
    });
    return data.data || [];
  },

  async getById(id: number): Promise<Product> {
    const { data } = await client.get<ApiResponse<Product>>(`/api/products/${id}`);
    if (!data.data) throw new Error('Product not found');
    return data.data;
  },

  async create(productData: CreateProductData): Promise<Product> {
    const { data } = await client.post<ApiResponse<Product>>('/api/products', productData);
    if (!data.data) throw new Error('Failed to create product');
    return data.data;
  },

  async update(id: number, productData: UpdateProductData): Promise<Product> {
    const { data } = await client.put<ApiResponse<Product>>(`/api/products/${id}`, productData);
    if (!data.data) throw new Error('Failed to update product');
    return data.data;
  },

  async delete(id: number): Promise<void> {
    await client.delete(`/api/products/${id}`);
  },

  async getLowStock(): Promise<Product[]> {
    const { data } = await client.get<ApiResponse<Product[]>>('/api/products-low-stock');
    return data.data || [];
  },

  async getCategories(): Promise<string[]> {
    const { data } = await client.get<ApiResponse<string[]>>('/api/products-categories');
    return data.data || [];
  },
};

