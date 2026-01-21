# Quick Start - Debug Registration Issue

## 🚀 3 Simple Steps

### Step 1: Restart Frontend Server
```bash
# Stop current server (Ctrl+C in the terminal)
# Then run:
cd frontend
npm run dev
```

**Why?** Vite proxy configuration was just added and needs a restart!

---

### Step 2: Clear Browser Data
1. Press `F12` to open DevTools
2. Go to **Console** tab
3. Click "Clear console" button
4. Go to **Application** tab
5. Click **Local Storage** → `http://localhost:5173`
6. Click "Clear All" button
7. Go back to **Console** tab

---

### Step 3: Try Registration
1. Go to http://localhost:5173/register
2. Fill in the form:
   - **Name**: Test User
   - **Email**: test@example.com
   - **Password**: password123
   - **Confirm Password**: password123
3. Click **"Create Account"**
4. **Watch the console!**

---

## 📊 What You'll See

### If It Works ✅
```
Browser Console:
📝 [AuthService] Register attempt: {...}
🌐 [Axios] Request: POST /register
✅ [Axios] Response: { status: 201, ... }
✅ [AuthService] Register response: {...}
💾 [AuthService] Token and user saved to localStorage

→ You'll be redirected to the dashboard!
```

### If It Fails ❌
```
Browser Console:
📝 [AuthService] Register attempt: {...}
🌐 [Axios] Request: POST /register
❌ [Axios] Error: { status: 404/422/500, ... }
❌ [AuthService] Register error: {...}

→ Copy ALL the console logs and share them!
```

---

## 🔍 Also Check Laravel Log

Open a new terminal and run:
```bash
cd backend
tail -f storage/logs/laravel.log
```

This will show real-time logs from the backend.

**What to look for**:
```
✅ Success:
📝 [AuthController] Register attempt
✅ [AuthController] Validation passed
✅ [AuthController] User created
✅ [AuthController] Token created

❌ Error:
📝 [AuthController] Register attempt
❌ [AuthController] Validation failed
OR
❌ [AuthController] Registration failed
```

---

## 📋 Quick Checklist

- [ ] Frontend server restarted
- [ ] Browser localStorage cleared
- [ ] Browser console open (F12)
- [ ] Tried registration
- [ ] Checked browser console logs
- [ ] Checked Laravel logs (optional but helpful)

---

## 🆘 If Still Having Issues

**Share these logs**:

1. **Browser Console Logs**:
   - Right-click in console
   - Select "Save as..."
   - Share the file

2. **Laravel Logs**:
   ```bash
   cd backend
   tail -n 100 storage/logs/laravel.log > debug.log
   ```
   - Share `debug.log` file

3. **Network Tab**:
   - Open DevTools (F12)
   - Go to Network tab
   - Try registration
   - Right-click on the `/api/register` request
   - Select "Copy" → "Copy as cURL"
   - Share the cURL command

---

## 🎯 Most Common Issues

### Issue: 404 Not Found
**Cause**: Backend not running or Vite proxy not working
**Fix**: 
- Make sure backend is running: `cd backend && php artisan serve`
- Make sure you restarted frontend server!

### Issue: 422 Validation Error
**Cause**: Form validation failed
**Fix**: Check the error message in console - it will tell you exactly what's wrong

### Issue: 500 Internal Server Error
**Cause**: Backend error (database, migration, etc.)
**Fix**: Check Laravel logs for the full error trace

---

**Ready? Let's debug! 🔍**

1. Restart frontend server
2. Clear browser data
3. Try registration
4. Share the logs!

