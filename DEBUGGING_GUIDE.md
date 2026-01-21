# Debugging Guide - Login & Registration Issues

## 🔍 What Was Added

### Frontend Logging (Browser Console)
Added comprehensive console logging to:
- ✅ `frontend/src/services/authService.ts` - All auth operations
- ✅ `frontend/src/services/http/axios.ts` - All HTTP requests/responses

### Backend Logging (Laravel Log)
Added comprehensive logging to:
- ✅ `backend/app/Http/Controllers/Api/AuthController.php` - Register & Login

### Vite Proxy Configuration
Added proxy configuration to:
- ✅ `frontend/vite.config.ts` - Proxy `/api` to `http://localhost:8000`

---

## 🧪 Testing Steps

### 1. Restart Frontend Server (IMPORTANT!)
The Vite proxy configuration requires a restart:

```bash
# Stop the frontend server (Ctrl+C)
# Then restart:
cd frontend
npm run dev
```

### 2. Make Sure Backend is Running
```bash
cd backend
php artisan serve
```

### 3. Clear Browser Data
```
1. Open DevTools (F12)
2. Go to Console tab
3. Clear console
4. Go to Application tab
5. Clear localStorage
6. Refresh page
```

### 4. Try Registration
```
1. Go to http://localhost:5173/register
2. Open Browser Console (F12)
3. Fill in the form:
   - Name: Test User
   - Email: test@example.com
   - Password: password123
   - Confirm Password: password123
4. Click "Create Account"
5. Watch the console logs
```

---

## 📊 What to Look For

### Browser Console Logs

You should see logs like this:

```
📝 [AuthService] Register attempt: { name: "Test User", email: "test@example.com", ... }
🌐 [Axios] Request: { method: "POST", url: "/register", fullURL: "/api/register", ... }
🌐 [Vite Proxy] Request: POST /api/register → /api/register
✅ [Vite Proxy] Response: POST /api/register → 201
✅ [Axios] Response: { status: 201, data: { success: true, ... } }
✅ [AuthService] Register response: { success: true, data: { user: {...}, token: "..." } }
💾 [AuthService] Token and user saved to localStorage
```

### If There's an Error:

```
❌ [Axios] Error: { status: 404, url: "/register", data: {...} }
❌ [AuthService] Register error: { message: "...", response: {...} }
```

### Laravel Log (backend/storage/logs/laravel.log)

You should see logs like this:

```
[2024-01-21 ...] local.INFO: 📝 [AuthController] Register attempt {"request_data":{"name":"Test User","email":"test@example.com"},...}
[2024-01-21 ...] local.INFO: ✅ [AuthController] Validation passed
[2024-01-21 ...] local.INFO: ✅ [AuthController] User created {"user_id":1}
[2024-01-21 ...] local.INFO: ✅ [AuthController] Token created
```

### If There's a Validation Error:

```
[2024-01-21 ...] local.ERROR: ❌ [AuthController] Validation failed {"errors":{"email":["The email has already been taken."]}}
```

---

## 🔧 Common Issues & Solutions

### Issue 1: 404 Not Found
**Symptoms**: 
- Browser console shows: `❌ [Axios] Error: { status: 404 }`
- URL shows: `/api/register`

**Possible Causes**:
1. Backend server not running
2. Vite proxy not configured (now fixed!)
3. Wrong route in backend

**Solution**:
- Make sure backend is running on port 8000
- Restart frontend server (Vite proxy needs restart)
- Check `backend/routes/api.php` has the routes

### Issue 2: 422 Validation Error
**Symptoms**:
- Browser console shows: `❌ [Axios] Error: { status: 422 }`
- Laravel log shows: `❌ [AuthController] Validation failed`

**Possible Causes**:
1. Missing `password_confirmation` field
2. Email already exists
3. Password too short (< 8 characters)

**Solution**:
- Check browser console for exact validation errors
- Check Laravel log for detailed error messages
- Make sure password and password_confirmation match

### Issue 3: 500 Internal Server Error
**Symptoms**:
- Browser console shows: `❌ [Axios] Error: { status: 500 }`
- Laravel log shows: `❌ [AuthController] Registration failed`

**Possible Causes**:
1. Database connection issue
2. Missing migration
3. Missing `role` or `is_active` columns

**Solution**:
- Check Laravel log for full error trace
- Run migrations: `php artisan migrate`
- Check database connection in `.env`

### Issue 4: CORS Error
**Symptoms**:
- Browser console shows: `Access to XMLHttpRequest at 'http://localhost:8000/api/register' from origin 'http://localhost:5173' has been blocked by CORS policy`

**Solution**:
- This should be fixed by the Vite proxy!
- Make sure you restarted the frontend server
- The proxy makes all requests appear to come from the same origin

---

## 📝 How to Share Logs

### Browser Console Logs
1. Open DevTools (F12)
2. Go to Console tab
3. Right-click in console
4. Select "Save as..."
5. Share the file

### Laravel Logs
```bash
# View last 50 lines
cd backend
tail -n 50 storage/logs/laravel.log

# Or open the file directly
# backend/storage/logs/laravel.log
```

### Network Tab
1. Open DevTools (F12)
2. Go to Network tab
3. Try registration
4. Right-click on the failed request
5. Select "Copy" → "Copy as cURL"
6. Share the cURL command

---

## 🎯 Next Steps

1. **Restart frontend server** (IMPORTANT!)
2. **Clear browser localStorage**
3. **Try registration again**
4. **Check browser console** for detailed logs
5. **Check Laravel log** at `backend/storage/logs/laravel.log`
6. **Share the logs** if still having issues

---

## 📋 Checklist

- [ ] Backend server running on port 8000
- [ ] Frontend server restarted (for Vite proxy)
- [ ] Browser localStorage cleared
- [ ] Browser console open (F12)
- [ ] Tried registration
- [ ] Checked browser console logs
- [ ] Checked Laravel logs
- [ ] Shared logs if still having issues

---

**Status**: 🔍 Ready for debugging!

Now try registration again and share the console logs and Laravel logs!

