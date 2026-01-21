# Migration Guide: From Session-Based to Token-Based Authentication

## Overview

This guide will help you migrate your existing React application from session-based authentication (with CORS) to token-based authentication using Next.js proxy (no CORS).

## Step-by-Step Migration

### Step 1: Update Frontend API Client

Replace the old API client with the new one:

**Old**: `frontend/src/api/client.ts`
**New**: `frontend/src/lib/api/client.ts`

**Action**: Update all imports in your API service files:

```typescript
// OLD
import { client } from '../api/client';

// NEW
import { client } from '../lib/api/client';
```

### Step 2: Update Auth Context

**File**: `frontend/src/contexts/AuthContext.tsx`

Replace the auth API calls:

```typescript
// OLD
import { authAPI } from '../services/api';

// NEW
import { authApi } from '../lib/api/auth.api';

// Update the methods:
const login = async (email: string, password: string) => {
  const response = await authApi.login({ email, password });
  setUser(response.data.user);
};

const register = async (name: string, email: string, password: string, password_confirmation: string) => {
  const response = await authApi.register({ name, email, password, password_confirmation });
  setUser(response.data.user);
};

const logout = async () => {
  await authApi.logout();
  setUser(null);
};

const checkAuth = async () => {
  try {
    const token = localStorage.getItem('auth_token');
    if (!token) {
      setUser(null);
      return;
    }
    const userData = await authApi.getUser();
    setUser(userData);
  } catch (error) {
    setUser(null);
  } finally {
    setLoading(false);
  }
};
```

### Step 3: Remove Old API Files

You can safely remove these files (they're replaced by the new architecture):

- `frontend/src/services/api.ts` (replaced by `lib/api/client.ts` and `lib/api/auth.api.ts`)
- `frontend/src/api/client.ts` (replaced by `lib/api/client.ts`)

### Step 4: Update Environment Variables

**Frontend**: Create or update `frontend/.env.local`:

```env
BACKEND_URL=http://localhost:8000
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

**Backend**: Update `backend/.env`:

```env
APP_URL=http://localhost:8000
FRONTEND_URL=http://localhost:3000
SANCTUM_STATEFUL_DOMAINS=localhost:3000,localhost
```

### Step 5: Test the Migration

1. **Clear browser storage**:
   - Open DevTools → Application → Local Storage
   - Clear all items
   - Close and reopen browser

2. **Start both servers**:
   ```bash
   # Terminal 1 - Backend
   cd backend
   php artisan serve

   # Terminal 2 - Frontend
   cd frontend
   npm run dev
   ```

3. **Test authentication**:
   - Go to http://localhost:3000/register
   - Register a new user
   - Check localStorage for `auth_token`
   - Navigate to dashboard
   - Logout
   - Login again

4. **Test API calls**:
   - Create a product
   - Adjust inventory
   - Process a sale
   - View dashboard

### Step 6: Verify Token Flow

**In Browser DevTools**:

1. **Network Tab**:
   - All requests should go to `/api/*` (same origin)
   - No requests to `http://localhost:8000` from browser
   - Check request headers for `Authorization: Bearer {token}`

2. **Console**:
   - No CORS errors
   - No authentication errors

3. **Application Tab**:
   - localStorage should have `auth_token` key
   - localStorage should have `user` key with user data

## Key Differences

### Before (Session-Based with CORS)

```typescript
// API client talked directly to Laravel
const api = axios.create({
  baseURL: 'http://localhost:8000',
  withCredentials: true,
});

// CSRF token required
await authAPI.getCsrfCookie();
await authAPI.login({ email, password });
```

### After (Token-Based with Proxy)

```typescript
// API client talks to Next.js proxy
const client = axios.create({
  baseURL: '/api', // Same origin
});

// Bearer token automatically attached
await authApi.login({ email, password });
```

## Troubleshooting

### Issue: Still getting CORS errors

**Solution**: Make sure all API calls use the new client from `lib/api/client.ts` and go through Next.js proxy routes.

### Issue: Token not being sent

**Solution**: 
1. Check localStorage for `auth_token`
2. Verify Axios interceptor is attaching token
3. Check Network tab for Authorization header

### Issue: 401 Unauthorized errors

**Solution**:
1. Clear localStorage
2. Login again
3. Check backend logs for token validation errors

### Issue: Auto logout still happening

**Solution**:
1. Make sure you're using the new client everywhere
2. Remove old `services/api.ts` file
3. Clear browser cache and localStorage

## Rollback Plan

If you need to rollback:

1. Keep the old files in a backup folder
2. Restore `frontend/src/services/api.ts`
3. Restore `frontend/src/api/client.ts`
4. Revert AuthContext changes
5. Restart frontend server

## Summary

**What Changed**:
- Session-based auth → Token-based auth
- Direct Laravel calls → Next.js proxy
- CSRF tokens → Bearer tokens
- `withCredentials: true` → `Authorization` header

**What Stayed the Same**:
- Your React components
- Your UI/UX
- Your business logic
- Your Laravel backend logic (mostly)

**Benefits**:
- No CORS configuration needed
- Cleaner architecture
- Better security
- Easier to scale
- More maintainable code

The migration is complete! Your application now uses a modern, scalable architecture with Bearer token authentication and Next.js proxy layer.

