# Testing Guide - Token-Based Authentication with Next.js Proxy

## Pre-Testing Checklist

### 1. Clear Browser Data
Before testing, clear all browser data to ensure a fresh start:

1. Open DevTools (F12)
2. Go to **Application** tab
3. Under **Storage**, click **Clear site data**
4. Close and reopen your browser

### 2. Verify Environment Files

**Backend** (`backend/.env`):
```env
APP_URL=http://localhost:8000
FRONTEND_URL=http://localhost:3000
SANCTUM_STATEFUL_DOMAINS=localhost:3000,localhost
```

**Frontend** (`frontend/.env.local`):
```env
BACKEND_URL=http://localhost:8000
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Starting the Application

### Terminal 1 - Backend (Laravel)
```bash
cd backend
php artisan serve
```

Expected output:
```
INFO  Server running on [http://127.0.0.1:8000].
```

### Terminal 2 - Frontend (Next.js)
```bash
cd frontend
npm run dev
```

Expected output:
```
- ready started server on 0.0.0.0:3000, url: http://localhost:3000
```

## Test Scenarios

### Test 1: User Registration

**Steps**:
1. Navigate to http://localhost:3000/register
2. Fill in the registration form:
   - Name: Test User
   - Email: test@example.com
   - Password: password123
   - Confirm Password: password123
3. Click "Register"

**Expected Results**:
- ✅ No CORS errors in console
- ✅ Redirected to dashboard
- ✅ User name displayed in header
- ✅ localStorage has `auth_token` key
- ✅ localStorage has `user` key with user data

**Verify in DevTools**:
```javascript
// Console
localStorage.getItem('auth_token')  // Should return a token string
localStorage.getItem('user')        // Should return user JSON
```

**Network Tab**:
- Request to `/api/auth/register` (not `http://localhost:8000`)
- Status: 201 Created
- Response includes `success: true`, `data.token`, `data.user`

---

### Test 2: User Logout

**Steps**:
1. While logged in, click "Logout" button
2. Observe the behavior

**Expected Results**:
- ✅ Redirected to login page
- ✅ localStorage `auth_token` removed
- ✅ localStorage `user` removed
- ✅ No errors in console

**Verify in DevTools**:
```javascript
// Console
localStorage.getItem('auth_token')  // Should return null
localStorage.getItem('user')        // Should return null
```

---

### Test 3: User Login

**Steps**:
1. Navigate to http://localhost:3000/login
2. Enter credentials:
   - Email: test@example.com
   - Password: password123
3. Click "Login"

**Expected Results**:
- ✅ No CORS errors
- ✅ Redirected to dashboard
- ✅ Token stored in localStorage
- ✅ User data displayed

**Network Tab**:
- Request to `/api/auth/login`
- Status: 200 OK
- Response includes new token

---

### Test 4: Protected Route Access

**Steps**:
1. While logged in, navigate to:
   - http://localhost:3000/products
   - http://localhost:3000/inventory
   - http://localhost:3000/sales

**Expected Results**:
- ✅ All pages load successfully
- ✅ Data fetched from API
- ✅ No 401 errors
- ✅ Authorization header present in all requests

**Network Tab**:
- All requests to `/api/*` endpoints
- Request headers include: `Authorization: Bearer {token}`

---

### Test 5: Create Product

**Steps**:
1. Navigate to Products page
2. Click "Add Product" button
3. Fill in product details:
   - Name: Test Product
   - SKU: TEST-001
   - Category: Electronics
   - Unit: pcs
   - Cost Price: 100
   - Selling Price: 150
   - Min Stock: 10
   - Initial Stock: 50
4. Click "Save"

**Expected Results**:
- ✅ Product created successfully
- ✅ Product appears in list
- ✅ Success message displayed
- ✅ No errors in console

**Network Tab**:
- POST request to `/api/products`
- Authorization header present
- Status: 201 Created

---

### Test 6: Adjust Inventory

**Steps**:
1. Navigate to Inventory page
2. Click "Adjust Stock" for a product
3. Enter new stock quantity
4. Add notes (optional)
5. Click "Save"

**Expected Results**:
- ✅ Stock updated successfully
- ✅ Inventory log created
- ✅ New stock reflected in product list
- ✅ Success message displayed

**Network Tab**:
- POST request to `/api/inventory/products/{id}/adjust`
- Authorization header present
- Status: 200 OK

---

### Test 7: Process Sale

**Steps**:
1. Navigate to Sales page
2. Add products to cart
3. Select payment method
4. Enter customer name (optional)
5. Click "Complete Sale"

**Expected Results**:
- ✅ Sale created successfully
- ✅ Stock automatically deducted
- ✅ Sale appears in recent sales
- ✅ Cart cleared
- ✅ Success message displayed

**Network Tab**:
- POST request to `/api/sales`
- Authorization header present
- Status: 201 Created

---

### Test 8: View Dashboard

**Steps**:
1. Navigate to Dashboard
2. Observe statistics and charts

**Expected Results**:
- ✅ Statistics loaded (total products, sales, revenue)
- ✅ Recent sales displayed
- ✅ Low stock products shown
- ✅ All data accurate

**Network Tab**:
- Multiple GET requests to `/api/dashboard/*`
- All requests include Authorization header
- All responses successful

---

### Test 9: Token Expiration (401 Handling)

**Steps**:
1. While logged in, open DevTools Console
2. Clear the token:
   ```javascript
   localStorage.removeItem('auth_token')
   ```
3. Try to navigate to any protected page or perform any action

**Expected Results**:
- ✅ Automatically redirected to login page
- ✅ No infinite redirect loops
- ✅ Clean error handling

---

### Test 10: Direct Backend Access (Should Fail)

**Steps**:
1. Open a new tab
2. Try to access: http://localhost:8000/api/products

**Expected Results**:
- ✅ 401 Unauthorized error
- ✅ Message: "Unauthenticated"
- This confirms API is protected

---

## Common Issues and Solutions

### Issue 1: CORS Errors
**Symptom**: Console shows CORS policy errors
**Solution**: 
- Make sure all API calls go to `/api/*` not `http://localhost:8000/api/*`
- Check that you're using the updated client from `lib/api/client.ts`

### Issue 2: 401 Errors on All Requests
**Symptom**: Every request returns 401
**Solution**:
- Check localStorage for `auth_token`
- Verify token is being attached in request headers
- Try logging out and logging in again

### Issue 3: Auto Logout Still Happening
**Symptom**: User gets logged out unexpectedly
**Solution**:
- Clear browser cache and localStorage
- Make sure using `auth_token` key (not `token`)
- Check that all API services import from `lib/api/client.ts`

### Issue 4: Next.js API Routes Not Found
**Symptom**: 404 errors on `/api/*` routes
**Solution**:
- Verify all route files are in `frontend/src/app/api/` directory
- Check file naming: `route.ts` not `route.tsx`
- Restart Next.js dev server

### Issue 5: Token Not Persisting
**Symptom**: Token disappears after page refresh
**Solution**:
- Check browser localStorage settings
- Verify token is being saved in authService
- Check for any code clearing localStorage

---

## Success Criteria

All tests should pass with:
- ✅ No CORS errors
- ✅ No 401 errors (except when testing unauthorized access)
- ✅ Token properly stored and attached
- ✅ All CRUD operations working
- ✅ Proper redirects on login/logout
- ✅ Clean error handling

## Performance Checks

**Network Tab**:
- All requests should be to same origin (`/api/*`)
- Response times should be fast (< 500ms for most requests)
- No duplicate requests

**Console**:
- No errors or warnings
- Clean logs

**Application Tab**:
- localStorage properly managed
- No memory leaks

---

## Next Steps After Testing

Once all tests pass:

1. **Remove old files** (if not needed):
   - `frontend/src/services/api.ts` (if exists)
   - Old API client files

2. **Update documentation**:
   - Add API endpoint documentation
   - Update README with new architecture

3. **Add features**:
   - Implement remaining MVP features
   - Add error boundaries
   - Improve loading states

4. **Production preparation**:
   - Add environment-specific configs
   - Set up proper error logging
   - Add rate limiting
   - Implement token refresh logic

---

## Debugging Tips

**Enable Verbose Logging**:
```typescript
// In lib/api/client.ts, add:
this.client.interceptors.request.use((config) => {
  console.log('Request:', config.method?.toUpperCase(), config.url);
  console.log('Headers:', config.headers);
  return config;
});
```

**Check Backend Logs**:
```bash
# In backend directory
tail -f storage/logs/laravel.log
```

**Monitor Network Traffic**:
- Use DevTools Network tab
- Filter by "Fetch/XHR"
- Check request/response details

Happy Testing! 🚀

