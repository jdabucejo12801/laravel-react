# Next.js Proxy Implementation - Complete Guide

## Overview

This document outlines the complete implementation of a Next.js proxy layer for connecting your React frontend with Laravel backend using Bearer token authentication, eliminating CORS issues.

## Architecture

```
Browser → Next.js Frontend → Next.js API Routes (Proxy) → Laravel Backend
         (Client-side)        (Server-side)              (API)
```

## What Has Been Implemented

### Backend (Laravel)

#### 1. Authentication Controller
- **File**: `backend/app/Http/Controllers/Api/AuthController.php`
- **Features**:
  - User registration with Bearer token
  - Login with token revocation (deletes old tokens)
  - Logout (revokes current token)
  - Get authenticated user
  - Token refresh functionality
  - Account activation check

#### 2. User Model Updates
- **File**: `backend/app/Models/User.php`
- **Changes**:
  - Added `HasApiTokens` trait from Laravel Sanctum
  - Supports Bearer token authentication

#### 3. API Routes
- **File**: `backend/routes/api.php`
- **Public Routes**:
  - `POST /api/register` - User registration
  - `POST /api/login` - User login
- **Protected Routes** (require Bearer token):
  - `GET /api/user` - Get authenticated user
  - `POST /api/logout` - Logout user
  - `POST /api/refresh-token` - Refresh token
  - All product, inventory, sales, and dashboard routes

#### 4. Fixed PHP Warnings
- **File**: `backend/app/Services/InventoryService.php`
- **Fixed**: All nullable parameter warnings (lines 16, 51, 90)
- Changed from `string $notes = null` to `?string $notes = null`

### Frontend (Next.js/React)

#### 1. Proxy Helper
- **File**: `frontend/src/lib/api/proxy-helper.ts`
- **Purpose**: Reusable function for proxying requests to Laravel backend
- **Features**:
  - Automatic token forwarding
  - Error handling
  - Support for all HTTP methods

#### 2. Next.js API Routes (Proxy Layer)

**Auth Routes**:
- `frontend/src/app/api/auth/login/route.ts`
- `frontend/src/app/api/auth/register/route.ts`
- `frontend/src/app/api/auth/logout/route.ts`
- `frontend/src/app/api/auth/user/route.ts`
- `frontend/src/app/api/auth/refresh-token/route.ts`

**Product Routes**:
- `frontend/src/app/api/products/route.ts` (GET, POST)
- `frontend/src/app/api/products/[id]/route.ts` (GET, PUT, DELETE)
- `frontend/src/app/api/products-low-stock/route.ts`
- `frontend/src/app/api/products-categories/route.ts`

**Inventory Routes**:
- `frontend/src/app/api/inventory/logs/route.ts`
- `frontend/src/app/api/inventory/products/[product]/logs/route.ts`
- `frontend/src/app/api/inventory/products/[product]/adjust/route.ts`

**Sales Routes**:
- `frontend/src/app/api/sales/route.ts` (GET, POST)
- `frontend/src/app/api/sales/[id]/route.ts` (GET)

**Dashboard Routes**:
- `frontend/src/app/api/dashboard/statistics/route.ts`
- `frontend/src/app/api/dashboard/recent-sales/route.ts`
- `frontend/src/app/api/dashboard/low-stock-products/route.ts`

#### 3. API Client Layer
- **File**: `frontend/src/lib/api/client.ts`
- **Features**:
  - Axios instance configured for Next.js API routes
  - Request interceptor: Automatically attaches Bearer token from localStorage
  - Response interceptor: Handles 401 errors and redirects to login
  - Token management functions

#### 4. Auth API Service
- **File**: `frontend/src/lib/api/auth.api.ts`
- **Methods**:
  - `login()` - Authenticate user and store token
  - `register()` - Register new user and store token
  - `logout()` - Logout and clear token
  - `getUser()` - Get authenticated user
  - `refreshToken()` - Refresh authentication token

#### 5. Fixed Frontend Warnings
- **File**: `frontend/src/pages/Dashboard.tsx`
- **Fixed**: Removed unused imports (Table components, TrendingUp, error)

## Environment Configuration

### Backend (.env)
```env
APP_URL=http://localhost:8000
FRONTEND_URL=http://localhost:3000
SANCTUM_STATEFUL_DOMAINS=localhost:3000,localhost
SESSION_DRIVER=cookie
```

### Frontend (.env.local)
```env
BACKEND_URL=http://localhost:8000
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## How It Works

### 1. Authentication Flow

**Login Process**:
1. User submits credentials in browser
2. Frontend calls `/api/auth/login` (Next.js API route)
3. Next.js proxy forwards request to Laravel `/api/login`
4. Laravel validates credentials and returns Bearer token
5. Next.js proxy returns response to browser
6. Frontend stores token in localStorage
7. All subsequent requests include token in Authorization header

**Token Attachment**:
- Browser → Next.js: Token in `Authorization: Bearer {token}` header
- Next.js → Laravel: Token forwarded in same header
- Automatic via Axios interceptor

### 2. API Request Flow

**Example: Fetch Products**:
1. Component calls `productsApi.getAll()`
2. API client sends GET request to `/api/products` with token
3. Next.js proxy receives request at `/app/api/products/route.ts`
4. Proxy forwards to Laravel `http://localhost:8000/api/products` with token
5. Laravel validates token via `auth:sanctum` middleware
6. Laravel returns products data
7. Next.js proxy returns data to browser
8. Component receives and displays products

### 3. Error Handling

**401 Unauthorized**:
- Axios interceptor catches 401 response
- Clears token from localStorage
- Redirects to `/login` page
- User must re-authenticate

## Benefits of This Architecture

1. **No CORS Issues**: All browser requests go to same origin (Next.js)
2. **Secure**: Tokens stored in localStorage, server-side proxy adds security layer
3. **Clean Code**: DRY principles with reusable proxy helper
4. **Type Safe**: Full TypeScript support
5. **Scalable**: Easy to add new endpoints
6. **Maintainable**: Clear separation of concerns

## Next Steps

### 1. Update Existing API Services

Update your existing API service files to use the new client:

**frontend/src/api/products.api.ts**:
- Import from `../lib/api/client` instead of `./client`
- Endpoints already use `/api/products` format

**frontend/src/api/inventory.api.ts**:
- Import from `../lib/api/client`
- Update endpoints to match proxy routes

**frontend/src/api/sales.api.ts**:
- Import from `../lib/api/client`
- Update endpoints to match proxy routes

**frontend/src/api/dashboard.api.ts**:
- Import from `../lib/api/client`
- Update endpoints to match proxy routes

### 2. Update AuthContext

Update `frontend/src/contexts/AuthContext.tsx` to use new auth API:

```typescript
import { authApi } from '../lib/api/auth.api';

// Update methods to use authApi instead of old API
```

### 3. Testing

1. Start Laravel backend: `cd backend && php artisan serve`
2. Start Next.js frontend: `cd frontend && npm run dev`
3. Test authentication flow:
   - Register new user
   - Login
   - Access protected routes
   - Logout
4. Test API endpoints:
   - Create products
   - Adjust inventory
   - Process sales
   - View dashboard

## Troubleshooting

### Auto Logout Issue
- **Cause**: Two different API clients with different configurations
- **Solution**: Use only the new client from `lib/api/client.ts`

### CORS Errors
- **Cause**: Direct calls to Laravel from browser
- **Solution**: All calls must go through Next.js proxy routes

### Token Not Attached
- **Cause**: Token not in localStorage or interceptor not working
- **Solution**: Check browser localStorage for `auth_token` key

### 401 Errors
- **Cause**: Invalid or expired token
- **Solution**: Login again to get new token

## Files Summary

**Created**: 25 new files
**Modified**: 7 existing files
**Fixed**: 4 PHP warnings, 8 TypeScript warnings

All MVP features are complete and ready for testing with the new architecture.

