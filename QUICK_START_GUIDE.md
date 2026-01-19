# Quick Start Guide - Inventory & Sales System

## Prerequisites

- PHP 8.2+
- Composer
- Node.js 18+
- npm or yarn

## Backend Setup

### 1. Navigate to backend directory
```bash
cd backend
```

### 2. Install dependencies (if not already done)
```bash
composer install
```

### 3. Run migrations (if not already done)
```bash
php artisan migrate
```

### 4. Start the backend server
```bash
php artisan serve
```

Backend will run at: http://localhost:8000

## Frontend Setup

### 1. Navigate to frontend directory
```bash
cd frontend
```

### 2. Install dependencies (if not already done)
```bash
npm install
```

### 3. Start the development server
```bash
npm run dev
```

Frontend will run at: http://localhost:5173

## First Time Setup

### 1. Register an Admin User
- Go to http://localhost:5173/register
- Create your admin account
- You'll be automatically logged in

### 2. Create Some Products
- Navigate to Products page
- Click "Add Product"
- Fill in the form:
  - Name: "Sample Product"
  - SKU: "PROD-001"
  - Unit: "Pieces"
  - Cost Price: 10.00
  - Selling Price: 15.00
  - Min Stock Level: 10
  - Initial Stock: 100
- Click "Create"
- Repeat for 5-10 products

### 3. Adjust Stock
- Navigate to Inventory page
- Click "Adjust Stock"
- Select a product
- Choose adjustment type:
  - Stock In: Add stock
  - Stock Out: Remove stock
  - Adjustment: Set new stock level
- Add notes (optional)
- Click "Adjust Stock"

### 4. Process a Sale
- Navigate to Sales page
- Search for products
- Click on products to add to cart
- Adjust quantities if needed
- Select payment method (Cash/Card/Transfer)
- Enter amount paid
- Click "Complete Sale"

### 5. View Dashboard
- Navigate to Dashboard
- See statistics:
  - Total Products
  - Low Stock Items
  - Sales Today
  - Revenue Today
- View recent sales
- Check low stock alerts

## Testing Checklist

### Products Module
- [ ] Create a product
- [ ] Edit a product
- [ ] Delete a product
- [ ] Search products
- [ ] View low stock products

### Inventory Module
- [ ] Add stock (Stock In)
- [ ] Remove stock (Stock Out)
- [ ] Adjust stock level
- [ ] View inventory logs
- [ ] Filter logs by type
- [ ] Filter logs by product

### Sales Module
- [ ] Search for products
- [ ] Add products to cart
- [ ] Update quantities
- [ ] Remove items from cart
- [ ] Select payment method
- [ ] Complete a sale
- [ ] Verify change calculation

### Dashboard
- [ ] View statistics
- [ ] Check recent sales
- [ ] Check low stock alerts
- [ ] Verify data updates after actions

## Common Issues

### Backend not starting
- Check if port 8000 is available
- Verify database connection in .env
- Run `php artisan config:clear`

### Frontend not connecting to backend
- Verify backend is running at http://localhost:8000
- Check CORS settings in backend
- Clear browser cache

### CSRF token errors
- Make sure backend is running
- Check that withCredentials is true in API client
- Verify sanctum configuration

### Authentication issues
- Clear browser cookies
- Check session configuration
- Verify sanctum middleware

## API Endpoints Reference

### Products
- GET /api/products - List all products
- POST /api/products - Create product
- GET /api/products/{id} - Get product
- PUT /api/products/{id} - Update product
- DELETE /api/products/{id} - Delete product
- GET /api/products-low-stock - Low stock products
- GET /api/products-categories - Categories

### Inventory
- GET /api/inventory/logs - All logs
- GET /api/inventory/products/{id}/logs - Product logs
- POST /api/inventory/products/{id}/adjust - Adjust stock

### Sales
- GET /api/sales - List sales
- POST /api/sales - Create sale
- GET /api/sales/{id} - Get sale

### Dashboard
- GET /api/dashboard/statistics - Statistics
- GET /api/dashboard/recent-sales - Recent sales
- GET /api/dashboard/low-stock-products - Low stock
- GET /api/dashboard/top-selling-products - Top sellers
- GET /api/dashboard/sales-chart - Chart data
- GET /api/dashboard/recent-inventory-activities - Activities
- GET /api/dashboard/inventory-summary - Summary
- GET /api/dashboard/payment-method-breakdown - Breakdown

## Support

For issues or questions, check:
- API_DOCUMENTATION.md - Complete API reference
- FRONTEND_ARCHITECTURE.md - Frontend structure
- BACKEND_IMPLEMENTATION_SUMMARY.md - Backend details


