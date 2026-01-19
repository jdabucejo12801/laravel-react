# Investigation Report - Auto Logout Bug

## Bug Summary
When a user logs in successfully, they are redirected to the dashboard, but then immediately logged out and sent back to the login page.

## Root Cause Analysis
1. **Missing `/api` Prefix**: Several API services (`dashboard.api.ts`, `inventory.api.ts`, `sales.api.ts`) are making requests to routes like `/dashboard/statistics` instead of `/api/dashboard/statistics`. In Laravel, routes defined in `api.php` are prefixed with `/api` by default.
2. **401 Interceptor**: The `ApiClient` in `frontend/src/api/client.ts` has a response interceptor that redirects to `/login` and clears user data whenever a 401 Unauthorized error is received.
3. **Redundant Axios Instances**: The application uses two different axios instances (`frontend/src/services/api.ts` and `frontend/src/api/client.ts`). `AuthContext` uses one for login/user check, while other components use another for data fetching. This can lead to inconsistencies in CSRF token handling or session state if not perfectly synced.
4. **Incorrect Route Handling**: When the frontend calls a route without the `/api` prefix, it might be hitting a route that doesn't exist or is handled by a middleware that returns 401 if the session is not properly recognized by that specific request.

## Affected Components
- `frontend/src/api/dashboard.api.ts`: Missing `/api` prefix in all methods.
- `frontend/src/api/inventory.api.ts`: Missing `/api` prefix in all methods.
- `frontend/src/api/sales.api.ts`: Missing `/api` prefix in all methods.
- `frontend/src/api/client.ts`: Redundant instance, separate from `services/api.ts`.
- `frontend/src/services/api.ts`: Redundant instance, used only for auth.

## Proposed Solution
1. **Consolidate API Clients**: Merge `frontend/src/services/api.ts` into `frontend/src/api/client.ts` to have a single, consistent axios instance for the entire application.
2. **Fix Route Paths**: Add the `/api` prefix to all routes in the affected API service files.
3. **Update AuthContext**: Update `AuthContext.tsx` to use the consolidated `apiClient` from `frontend/src/api/client.ts`.
4. **Verify CSRF Handling**: Ensure the consolidated client correctly handles the Sanctum CSRF cookie.
