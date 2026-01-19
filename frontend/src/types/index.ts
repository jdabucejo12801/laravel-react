export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'staff';
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Product {
  id: number;
  name: string;
  description: string | null;
  sku: string;
  barcode: string | null;
  category: string | null;
  unit: string;
  cost_price: string;
  selling_price: string;
  current_stock: number;
  min_stock_level: number;
  image_path: string | null;
  is_active: boolean;
  created_by: number;
  created_at: string;
  updated_at: string;
  creator?: User;
}

export interface InventoryLog {
  id: number;
  product_id: number;
  type: 'in' | 'out' | 'adjustment';
  quantity: number;
  previous_stock: number;
  new_stock: number;
  reference_type: string | null;
  reference_id: number | null;
  notes: string | null;
  created_by: number;
  created_at: string;
  product?: Product;
  creator?: User;
}

export interface Sale {
  id: number;
  sale_number: string;
  customer_name: string | null;
  customer_phone: string | null;
  subtotal: string;
  tax: string;
  discount: string;
  total: string;
  payment_method: 'cash' | 'card' | 'transfer';
  payment_status: 'paid' | 'pending' | 'partial';
  amount_paid: string;
  change_amount: string;
  notes: string | null;
  sold_by: number;
  created_at: string;
  updated_at: string;
  seller?: User;
  items?: SaleItem[];
}

export interface SaleItem {
  id: number;
  sale_id: number;
  product_id: number;
  product_name: string;
  quantity: number;
  unit_price: string;
  subtotal: string;
  created_at: string;
  product?: Product;
}

export interface DashboardStatistics {
  total_products: number;
  low_stock_products: number;
  total_sales_today: number;
  revenue_today: string;
  total_sales_this_month: number;
  revenue_this_month: string;
  total_inventory_value: string;
}

export interface SalesChartData {
  date: string;
  count: number;
  revenue: string;
}

export interface TopSellingProduct {
  id: number;
  name: string;
  sku: string;
  total_quantity: number;
  total_revenue: string;
}

export interface InventorySummary {
  category: string;
  product_count: number;
  total_stock: number;
  total_value: string;
}

export interface PaymentMethodBreakdown {
  payment_method: string;
  count: number;
  total_amount: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface ApiError {
  success: false;
  message: string;
  error?: string;
  errors?: Record<string, string[]>;
}

export interface PaginatedResponse<T> {
  data: T[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

export interface ProductFilters {
  search?: string;
  category?: string;
  is_active?: boolean;
}

export interface SaleFilters {
  start_date?: string;
  end_date?: string;
  payment_status?: 'paid' | 'pending' | 'partial';
  sold_by?: number;
}

export interface InventoryFilters {
  type?: 'in' | 'out' | 'adjustment';
  product_id?: number;
}

export interface CreateProductData {
  name: string;
  description?: string;
  sku: string;
  barcode?: string;
  category?: string;
  unit: string;
  cost_price: number;
  selling_price: number;
  min_stock_level: number;
  initial_stock?: number;
  image_path?: string;
}

export interface UpdateProductData {
  name?: string;
  description?: string;
  sku?: string;
  barcode?: string;
  category?: string;
  unit?: string;
  cost_price?: number;
  selling_price?: number;
  min_stock_level?: number;
  image_path?: string;
  is_active?: boolean;
}

export interface StockAdjustmentData {
  type: 'in' | 'out' | 'adjustment';
  quantity?: number;
  new_stock?: number;
  notes?: string;
}

export interface CreateSaleData {
  customer_name?: string;
  customer_phone?: string;
  payment_method: 'cash' | 'card' | 'transfer';
  payment_status?: 'paid' | 'pending' | 'partial';
  amount_paid: number;
  tax?: number;
  discount?: number;
  notes?: string;
  items: SaleItemInput[];
}

export interface SaleItemInput {
  product_id: number;
  quantity: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  subtotal: number;
}

