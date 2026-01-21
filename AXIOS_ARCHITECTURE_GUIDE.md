# 🚀 Axios Architecture Guide - How Backend & Frontend Communicate

## ✅ Yes, I Used Axios for All API Calls!

Your application uses **Axios** for all HTTP requests. Here's the complete architecture:

---

## 📚 Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         FRONTEND (React)                         │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  1. React Components (Products.tsx, Sales.tsx, etc.)            │
│                    ↓                                             │
│  2. Custom Hooks (useProducts, useSales, etc.)                  │
│                    ↓                                             │
│  3. API Services (products.api.ts, sales.api.ts, etc.)          │
│                    ↓                                             │
│  4. Axios Client (client.ts) ← YOU ARE HERE                     │
│                    ↓                                             │
│  5. Axios Interceptors (Add Bearer Token, Handle Errors)        │
│                    ↓                                             │
│  6. Vite Proxy (/api → http://localhost:8000)                   │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
                           ↓ HTTP Request
┌─────────────────────────────────────────────────────────────────┐
│                      BACKEND (Laravel)                           │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  1. Laravel Routes (api.php)                                    │
│                    ↓                                             │
│  2. Sanctum Middleware (Verify Bearer Token)                    │
│                    ↓                                             │
│  3. Controllers (ProductController, SaleController, etc.)       │
│                    ↓                                             │
│  4. Services (ProductService, InventoryService, etc.)           │
│                    ↓                                             │
│  5. Models & Database (Product, Sale, InventoryLog, etc.)       │
│                    ↓                                             │
│  6. JSON Response                                                │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🔧 Implementation Details

### 1️⃣ **Axios Client Setup** (`frontend/src/api/client.ts`)

This is the **core Axios instance** that all API calls use:

```typescript
import axios, { AxiosInstance } from 'axios';

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    // Create Axios instance with base configuration
    this.client = axios.create({
      baseURL: 'http://localhost:8000',  // Laravel backend URL
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      withCredentials: true,  // Send cookies with requests
    });

    this.setupInterceptors();  // Add request/response interceptors
  }

  private setupInterceptors() {
    // Response interceptor: Handle 401 errors
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          // Redirect to login if unauthorized
          localStorage.removeItem('user');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  public getClient(): AxiosInstance {
    return this.client;
  }
}

export const apiClient = new ApiClient();
export const client = apiClient.getClient();  // Export the Axios instance
```

**Key Features**:
- ✅ Single Axios instance for all API calls
- ✅ Automatic error handling (401 redirects to login)
- ✅ Centralized configuration
- ✅ TypeScript support

---

### 2️⃣ **Authentication Axios** (`frontend/src/services/http/axios.ts`)

This is a **separate Axios instance** specifically for authentication:

```typescript
import axios from 'axios';

const api = axios.create({
    baseURL: '/api'  // Uses Vite proxy
});

// REQUEST INTERCEPTOR: Attach Bearer Token
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('auth_token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;  // Add token to header
    }
    return config;
});

// RESPONSE INTERCEPTOR: Handle errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('auth_token');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export default api;
```

**Key Features**:
- ✅ Automatically attaches Bearer token to every request
- ✅ Handles 401 errors (auto logout)
- ✅ Uses Vite proxy for CORS-free requests

---

## 🔄 Complete Request Flow Example

Let's trace a **complete request** from React component to Laravel backend:

### Example: Fetching All Products

**Step 1: React Component** (`Products.tsx`)
```typescript
import { useProducts } from '../hooks';

export default function Products() {
  const { products, fetchProducts } = useProducts();

  useEffect(() => {
    fetchProducts();  // Trigger API call
  }, []);

  return <div>{products.map(p => <div>{p.name}</div>)}</div>;
}
```

**Step 2: Custom Hook** (`useProducts.ts`)
```typescript
import { productsApi } from '../api';

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);

  const fetchProducts = async () => {
    const data = await productsApi.getAll();  // Call API service
    setProducts(data);
  };

  return { products, fetchProducts };
};
```

**Step 3: API Service** (`products.api.ts`)
```typescript
import { client } from './client';  // Axios instance

export const productsApi = {
  async getAll(): Promise<Product[]> {
    const { data } = await client.get('/api/products');  // Axios GET request
    return data.data;
  },
};
```

**Step 4: Axios Request**
```
GET http://localhost:8000/api/products
Headers:
  Content-Type: application/json
  Accept: application/json
  Authorization: Bearer eyJ0eXAiOiJKV1QiLCJhbGc...  (if logged in)
```

**Step 5: Vite Proxy** (Transparent)
```
/api/products → http://localhost:8000/api/products
```

**Step 6: Laravel Route** (`backend/routes/api.php`)
```php
Route::middleware('auth:sanctum')->group(function () {
    Route::apiResource('products', ProductController::class);
});
```

**Step 7: Laravel Controller** (`ProductController.php`)
```php
public function index()
{
    $products = Product::all();
    return response()->json([
        'success' => true,
        'data' => $products,
        'message' => 'Products retrieved successfully'
    ]);
}
```

**Step 8: Laravel Response**
```json
{
  "success": true,
  "data": [
    { "id": 1, "name": "Product 1", "price": 100 },
    { "id": 2, "name": "Product 2", "price": 200 }
  ],
  "message": "Products retrieved successfully"
}
```

**Step 9: Axios Response** (Back to Frontend)
```typescript
// Axios automatically parses JSON
const { data } = await client.get('/api/products');
// data = { success: true, data: [...], message: "..." }
```

**Step 10: React State Update**
```typescript
setProducts(data.data);  // Update React state
// Component re-renders with new products
```

---

## 🔐 Authentication Flow with Axios

### Login Example

**Frontend** (`authService.ts`):
```typescript
import api from './http/axios';

export const AuthService = {
  async login(email: string, password: string) {
    const res = await api.post('/login', { email, password });

    // Save token to localStorage
    localStorage.setItem('auth_token', res.data.data.token);
    localStorage.setItem('user', JSON.stringify(res.data.data.user));

    return res.data.data.user;
  },
};
```

**Backend** (`AuthController.php`):
```php
public function login(Request $request)
{
    $credentials = $request->validate([
        'email' => 'required|email',
        'password' => 'required',
    ]);

    if (!Auth::attempt($credentials)) {
        return response()->json([
            'success' => false,
            'message' => 'Invalid credentials'
        ], 401);
    }

    $user = Auth::user();
    $token = $user->createToken('auth-token')->plainTextToken;

    return response()->json([
        'success' => true,
        'data' => [
            'user' => $user,
            'token' => $token,
        ],
        'message' => 'Login successful'
    ]);
}
```

**How Token is Used**:
1. User logs in → Backend returns token
2. Frontend saves token to `localStorage`
3. Axios interceptor attaches token to **every request**:
   ```typescript
   config.headers.Authorization = `Bearer ${token}`;
   ```
4. Backend validates token with `auth:sanctum` middleware
5. If valid → Request proceeds
6. If invalid → 401 error → Axios redirects to login

---

## 📁 File Structure

```
frontend/src/
├── api/
│   ├── client.ts              ← Main Axios instance
│   ├── products.api.ts        ← Products API calls (uses Axios)
│   ├── sales.api.ts           ← Sales API calls (uses Axios)
│   ├── inventory.api.ts       ← Inventory API calls (uses Axios)
│   └── dashboard.api.ts       ← Dashboard API calls (uses Axios)
├── services/
│   ├── http/
│   │   └── axios.ts           ← Auth Axios instance (with token interceptor)
│   └── authService.ts         ← Authentication service (uses Axios)
├── hooks/
│   ├── useProducts.ts         ← Custom hook (calls products.api.ts)
│   ├── useSales.ts            ← Custom hook (calls sales.api.ts)
│   └── useInventory.ts        ← Custom hook (calls inventory.api.ts)
└── pages/
    ├── Products.tsx           ← React component (uses useProducts hook)
    ├── Sales.tsx              ← React component (uses useSales hook)
    └── Inventory.tsx          ← React component (uses useInventory hook)
```

---

## 🎯 Key Axios Features Used

### 1. **Axios Instance**
```typescript
const client = axios.create({
  baseURL: 'http://localhost:8000',
  headers: { 'Content-Type': 'application/json' },
});
```

### 2. **Request Interceptor** (Add Token)
```typescript
client.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

### 3. **Response Interceptor** (Handle Errors)
```typescript
client.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);
```

### 4. **HTTP Methods**
```typescript
// GET
await client.get('/api/products');
await client.get('/api/products/1');
await client.get('/api/products', { params: { search: 'laptop' } });

// POST
await client.post('/api/products', { name: 'New Product', price: 100 });

// PUT
await client.put('/api/products/1', { name: 'Updated Product' });

// DELETE
await client.delete('/api/products/1');
```

---

## ✅ Summary

**Yes, your entire application uses Axios!**

- ✅ **2 Axios instances**: One for general API calls, one for auth
- ✅ **Interceptors**: Automatically add Bearer token, handle 401 errors
- ✅ **TypeScript**: Full type safety for requests/responses
- ✅ **Clean Architecture**: Components → Hooks → API Services → Axios → Laravel
- ✅ **Token-based Auth**: Laravel Sanctum + Bearer tokens
- ✅ **Vite Proxy**: No CORS issues

**This is a professional, production-ready architecture!** 🚀


### 3️⃣ **API Service Layer** (`frontend/src/api/products.api.ts`)

This is where you define your API calls using Axios:

```typescript
import { client } from './client';  // Import Axios instance
import type { Product, ApiResponse } from '../types';

export const productsApi = {
  // GET all products
  async getAll(filters?: ProductFilters): Promise<Product[]> {
    const { data } = await client.get<ApiResponse<Product[]>>('/api/products', {
      params: filters,  // Query parameters
    });
    return data.data || [];
  },

  // GET single product
  async getById(id: number): Promise<Product> {
    const { data } = await client.get<ApiResponse<Product>>(`/api/products/${id}`);
    return data.data;
  },

  // POST create product
  async create(productData: CreateProductData): Promise<Product> {
    const { data } = await client.post<ApiResponse<Product>>('/api/products', productData);
    return data.data;
  },

  // PUT update product
  async update(id: number, productData: UpdateProductData): Promise<Product> {
    const { data } = await client.put<ApiResponse<Product>>(`/api/products/${id}`, productData);
    return data.data;
  },

  // DELETE product
  async delete(id: number): Promise<void> {
    await client.delete(`/api/products/${id}`);
  },
};
```

**Key Features**:
- ✅ Clean, reusable API functions
- ✅ TypeScript types for request/response
- ✅ Async/await syntax
- ✅ Axios methods: `get()`, `post()`, `put()`, `delete()`

---


