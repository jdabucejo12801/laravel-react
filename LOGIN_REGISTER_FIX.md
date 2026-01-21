# Login & Register Fix - API Endpoint Mismatch

## 🐛 Issue Found

**Problem**: Registration and login were failing with errors:
- "Registration failed. Please try again."
- "Invalid email or password. Please try again."

**Root Cause**: API endpoint mismatch between frontend and backend

### Frontend was calling:
```
POST /api/auth/register
POST /api/auth/login
POST /api/auth/logout
GET  /api/auth/user
```

### Backend routes were:
```
POST /api/register
POST /api/login
POST /api/logout
GET  /api/user
```

**Result**: 404 errors because `/auth` prefix doesn't exist in backend routes

---

## ✅ Solution

Updated `frontend/src/services/authService.ts` to remove the `/auth` prefix from all API calls:

### Changes Made:

| Before | After |
|--------|-------|
| `/auth/login` | `/login` |
| `/auth/register` | `/register` |
| `/auth/logout` | `/logout` |
| `/auth/user` | `/user` |

---

## 📝 Investigation Notes

### What We Checked:

1. ✅ **Migration** - `role` and `is_active` columns are properly defined with defaults
2. ✅ **User Model** - Both fields are in `$fillable` array
3. ✅ **AuthController** - Properly sets `role: 'staff'` and `is_active: true` during registration
4. ✅ **Backend Routes** - Routes are at `/api/register` and `/api/login` (no `/auth` prefix)
5. ❌ **Frontend Service** - Was calling `/api/auth/*` endpoints (MISMATCH!)

### Why This Happened:

The Next.js proxy implementation guide created routes at `/api/auth/*`, but since you're using **Vite + React** (not Next.js), those proxy routes don't exist. The frontend needs to call the Laravel backend routes directly.

---

## 🧪 Testing Instructions

### 1. Clear Browser Data
```
1. Open DevTools (F12)
2. Go to Application tab
3. Clear localStorage
4. Clear cookies
5. Refresh page
```

### 2. Test Registration
```
1. Go to http://localhost:5173/register
2. Fill in the form:
   - Name: Test User
   - Email: test@example.com
   - Password: password123
   - Confirm Password: password123
3. Click "Create Account"
4. Should redirect to dashboard
```

### 3. Test Login
```
1. Go to http://localhost:5173/login
2. Fill in credentials:
   - Email: test@example.com
   - Password: password123
3. Click "Sign In"
4. Should redirect to dashboard
```

### 4. Verify in Browser Console
```
Network tab should show:
✅ POST /api/register → 201 Created
✅ POST /api/login → 200 OK
✅ GET /api/user → 200 OK

NOT:
❌ POST /api/auth/register → 404 Not Found
```

---

## 🔧 Technical Details

### Backend Routes (Laravel)
```php
// backend/routes/api.php

// Public routes
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Protected routes
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', [AuthController::class, 'user']);
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::post('/refresh-token', [AuthController::class, 'refreshToken']);
});
```

### Frontend Service (React)
```typescript
// frontend/src/services/authService.ts

export const AuthService = {
  login: async (data: LoginData) => {
    const res = await api.post('/login', data);  // ✅ Correct
    // ...
  },

  register: async (data: RegisterData) => {
    const res = await api.post('/register', data);  // ✅ Correct
    // ...
  },

  logout: async () => {
    await api.post('/logout');  // ✅ Correct
    // ...
  },

  me: async () => {
    const res = await api.get('/user');  // ✅ Correct
    // ...
  },
};
```

### Axios Configuration
```typescript
// frontend/src/services/http/axios.ts

const api = axios.create({
    baseURL: '/api'  // All requests go to /api/*
});
```

**Full URL Examples**:
- `api.post('/login')` → `POST /api/login`
- `api.post('/register')` → `POST /api/register`
- `api.get('/user')` → `GET /api/user`

---

## 🎯 What About CORS?

Since you're using Vite + React (not Next.js), you need to configure Vite proxy to avoid CORS issues:

### Check `frontend/vite.config.ts`:
```typescript
export default defineConfig({
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      }
    }
  }
})
```

This makes:
- Browser calls: `http://localhost:5173/api/login`
- Vite proxies to: `http://localhost:8000/api/login`
- No CORS issues!

---

## 📊 Summary

**Issue**: API endpoint mismatch  
**Cause**: Frontend calling `/api/auth/*` but backend expects `/api/*`  
**Fix**: Removed `/auth` prefix from frontend service  
**Files Modified**: 1 (`frontend/src/services/authService.ts`)  
**Status**: ✅ Fixed  

---

## ✅ Checklist

- [x] Identified the issue (API endpoint mismatch)
- [x] Fixed authService.ts endpoints
- [x] Verified backend routes are correct
- [x] Verified User model has role and is_active in $fillable
- [x] Verified AuthController sets default values
- [ ] Test registration (user to test)
- [ ] Test login (user to test)
- [ ] Test logout (user to test)

---

## 🚀 Next Steps

1. **Clear browser localStorage** (important!)
2. **Test registration** with a new account
3. **Test login** with the new account
4. **Verify dashboard** loads correctly

If you still have issues, check:
- Backend server is running (`php artisan serve`)
- Frontend server is running (`npm run dev`)
- Browser console for errors
- Network tab for failed requests

---

**Status**: ✅ Ready to test!

