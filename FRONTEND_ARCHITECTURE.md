# Frontend Architecture - Clean & Composable

## Architecture Overview

The frontend follows a clean, layered architecture with clear separation of concerns:

```
src/
├── types/           # TypeScript type definitions
├── api/             # API client and service layer
├── hooks/           # React hooks (composables)
├── components/      # Reusable UI components
├── pages/           # Page components
└── contexts/        # React contexts
```

## Layer Responsibilities

### 1. Types Layer (`src/types/`)

**Purpose:** Centralized type definitions for the entire application

**Files:**
- `index.ts` - All TypeScript interfaces and types

**Key Types:**
- `User` - User entity
- `Product` - Product entity
- `Sale` - Sale entity
- `InventoryLog` - Inventory log entity
- `DashboardStatistics` - Dashboard data
- `ApiResponse<T>` - Generic API response wrapper
- `CreateProductData` - Product creation DTO
- `UpdateProductData` - Product update DTO
- `StockAdjustmentData` - Stock adjustment DTO
- `CreateSaleData` - Sale creation DTO
- `CartItem` - Shopping cart item

### 2. API Layer (`src/api/`)

**Purpose:** HTTP communication with backend API

**Files:**
- `client.ts` - Axios instance with interceptors
- `products.api.ts` - Product endpoints
- `inventory.api.ts` - Inventory endpoints
- `sales.api.ts` - Sales endpoints
- `dashboard.api.ts` - Dashboard endpoints
- `index.ts` - Barrel export

**Features:**
- Centralized axios configuration
- CSRF token handling
- Automatic 401 redirect
- Type-safe API calls
- Error handling

**Example:**
```typescript
// products.api.ts
export const productsApi = {
  async getAll(filters?: ProductFilters): Promise<Product[]> {
    const { data } = await client.get<ApiResponse<Product[]>>('/products', {
      params: filters,
    });
    return data.data || [];
  },
  // ... other methods
};
```

### 3. Hooks Layer (`src/hooks/`)

**Purpose:** Business logic and state management (composables)

**Files:**
- `useProducts.ts` - Product operations
- `useInventory.ts` - Inventory operations
- `useSales.ts` - Sales operations
- `useDashboard.ts` - Dashboard data
- `useCart.ts` - Shopping cart logic
- `index.ts` - Barrel export

**Features:**
- State management
- Loading states
- Error handling
- Memoization
- Callback optimization

**Example:**
```typescript
// useProducts.ts
export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = useCallback(async (filters?: ProductFilters) => {
    setLoading(true);
    setError(null);
    try {
      const data = await productsApi.getAll(filters);
      setProducts(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch products');
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    products,
    loading,
    error,
    fetchProducts,
    // ... other methods
  };
};
```

## Data Flow

```
Component
    ↓ (calls hook)
Hook (useProducts, useSales, etc.)
    ↓ (calls API)
API Service (productsApi, salesApi, etc.)
    ↓ (HTTP request)
Backend API
    ↓ (HTTP response)
API Service (transforms data)
    ↓ (returns typed data)
Hook (updates state)
    ↓ (re-renders)
Component (displays data)
```

## Usage Example

```typescript
// In a component
import { useProducts } from '../hooks';

function ProductList() {
  const { products, loading, error, fetchProducts } = useProducts();

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  if (loading) return <Spinner />;
  if (error) return <Alert>{error}</Alert>;

  return (
    <div>
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
```

## Benefits

1. **Type Safety** - Full TypeScript coverage
2. **Separation of Concerns** - Clear layer boundaries
3. **Reusability** - Hooks can be used in multiple components
4. **Testability** - Each layer can be tested independently
5. **Maintainability** - Easy to locate and modify code
6. **Scalability** - Easy to add new features

## API Services

### Products API
- `getAll(filters?)` - Fetch all products
- `getById(id)` - Fetch single product
- `create(data)` - Create product
- `update(id, data)` - Update product
- `delete(id)` - Delete product
- `getLowStock()` - Fetch low stock products
- `getCategories()` - Fetch categories

### Inventory API
- `getAllLogs(filters?)` - Fetch all logs
- `getProductLogs(productId, filters?)` - Fetch product logs
- `adjustStock(productId, data)` - Adjust stock

### Sales API
- `getAll(filters?)` - Fetch all sales
- `getById(id)` - Fetch single sale
- `create(data)` - Create sale

### Dashboard API
- `getStatistics()` - Fetch statistics
- `getRecentSales(limit?)` - Fetch recent sales
- `getLowStockProducts(limit?)` - Fetch low stock
- `getTopSellingProducts(limit?, period?)` - Fetch top sellers
- `getSalesChart(days?)` - Fetch chart data
- `getRecentInventoryActivities(limit?)` - Fetch activities
- `getInventorySummary()` - Fetch summary
- `getPaymentMethodBreakdown(period?)` - Fetch breakdown

## Next Steps

Now we'll build the UI components and pages using this architecture:

1. Products Module - List, Create, Edit, Delete
2. Inventory Module - Stock Adjustments, Logs
3. Sales Module - POS Interface
4. Dashboard Module - Statistics and Charts


