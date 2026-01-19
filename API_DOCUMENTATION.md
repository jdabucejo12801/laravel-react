# 📡 API Documentation - Inventory & Sales System

## Base URL
```
http://localhost:8000/api
```

## Authentication
All protected routes require authentication using Laravel Sanctum session-based authentication.

**Headers Required:**
```
Accept: application/json
Content-Type: application/json
```

---

## 🔐 Authentication Endpoints

### Register
```http
POST /register
```

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "password_confirmation": "password123"
}
```

### Login
```http
POST /login
```

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

### Get Current User
```http
GET /user
```

### Logout
```http
POST /logout
```

---

## 📦 Product Endpoints

### Get All Products
```http
GET /products?search=laptop&category=Electronics&is_active=true
```

**Query Parameters:**
- `search` (optional) - Search by name, SKU, or barcode
- `category` (optional) - Filter by category
- `is_active` (optional) - Filter active/inactive products

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Laptop",
      "sku": "LAP-001",
      "barcode": "123456789",
      "category": "Electronics",
      "unit": "pcs",
      "cost_price": "500.00",
      "selling_price": "750.00",
      "current_stock": 25,
      "min_stock_level": 10,
      "is_active": true,
      "created_at": "2026-01-19T10:00:00.000000Z"
    }
  ]
}
```

### Get Single Product
```http
GET /products/{id}
```

### Create Product
```http
POST /products
```

**Request Body:**
```json
{
  "name": "Laptop",
  "description": "High-performance laptop",
  "sku": "LAP-001",
  "barcode": "123456789",
  "category": "Electronics",
  "unit": "pcs",
  "cost_price": 500.00,
  "selling_price": 750.00,
  "min_stock_level": 10,
  "initial_stock": 25,
  "image_path": "/images/laptop.jpg"
}
```

### Update Product
```http
PUT /products/{id}
```

**Request Body:** (all fields optional)
```json
{
  "name": "Updated Laptop",
  "selling_price": 800.00,
  "min_stock_level": 15
}
```

### Delete Product (Soft Delete)
```http
DELETE /products/{id}
```

### Get Low Stock Products
```http
GET /products-low-stock
```

### Get All Categories
```http
GET /products-categories
```

---

## 📊 Inventory Endpoints

### Get All Inventory Logs
```http
GET /inventory/logs?type=in&product_id=1
```

**Query Parameters:**
- `type` (optional) - Filter by type: `in`, `out`, `adjustment`
- `product_id` (optional) - Filter by product

### Get Product Inventory Logs
```http
GET /inventory/products/{productId}/logs?type=in
```

### Adjust Stock
```http
POST /inventory/products/{productId}/adjust
```

**Request Body (Stock IN):**
```json
{
  "type": "in",
  "quantity": 50,
  "notes": "New stock arrival"
}
```

**Request Body (Stock OUT):**
```json
{
  "type": "out",
  "quantity": 10,
  "notes": "Damaged items removed"
}
```

**Request Body (Adjustment):**
```json
{
  "type": "adjustment",
  "new_stock": 100,
  "notes": "Physical count adjustment"
}
```

---

## 💰 Sales Endpoints

### Get All Sales
```http
GET /sales?start_date=2026-01-01&end_date=2026-01-31&payment_status=paid
```

**Query Parameters:**
- `start_date` (optional) - Filter from date
- `end_date` (optional) - Filter to date
- `payment_status` (optional) - Filter by status: `paid`, `pending`, `partial`
- `sold_by` (optional) - Filter by seller ID

### Get Single Sale
```http
GET /sales/{id}
```

### Create Sale
```http
POST /sales
```

**Request Body:**
```json
{
  "customer_name": "Jane Smith",
  "customer_phone": "1234567890",
  "payment_method": "cash",
  "payment_status": "paid",
  "amount_paid": 1500.00,
  "tax": 0,
  "discount": 0,
  "notes": "Regular customer",
  "items": [
    {
      "product_id": 1,
      "quantity": 2
    },
    {
      "product_id": 3,
      "quantity": 1
    }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "message": "Sale created successfully",
  "data": {
    "id": 1,
    "sale_number": "SALE-20260119-0001",
    "customer_name": "Jane Smith",
    "subtotal": "1500.00",
    "tax": "0.00",
    "discount": "0.00",
    "total": "1500.00",
    "payment_method": "cash",
    "payment_status": "paid",
    "amount_paid": "1500.00",
    "change_amount": "0.00",
    "items": [...]
  }
}
```

---

## 📈 Dashboard Endpoints

### Get Statistics
```http
GET /dashboard/statistics
```

**Response:**
```json
{
  "success": true,
  "data": {
    "total_products": 150,
    "low_stock_products": 12,
    "total_sales_today": 25,
    "revenue_today": "15000.00",
    "total_sales_this_month": 450,
    "revenue_this_month": "250000.00",
    "total_inventory_value": "500000.00"
  }
}
```

### Get Recent Sales
```http
GET /dashboard/recent-sales?limit=10
```

### Get Low Stock Products
```http
GET /dashboard/low-stock-products?limit=10
```

### Get Top Selling Products
```http
GET /dashboard/top-selling-products?limit=10&period=month
```

**Query Parameters:**
- `limit` (optional, default: 10)
- `period` (optional) - `today`, `week`, `month`

### Get Sales Chart Data
```http
GET /dashboard/sales-chart?days=7
```

**Query Parameters:**
- `days` (optional, default: 7) - Number of days to include

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "date": "2026-01-13",
      "count": 15,
      "revenue": "12500.00"
    },
    {
      "date": "2026-01-14",
      "count": 20,
      "revenue": "18000.00"
    }
  ]
}
```

### Get Recent Inventory Activities
```http
GET /dashboard/recent-inventory-activities?limit=10
```

### Get Inventory Summary by Category
```http
GET /dashboard/inventory-summary
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "category": "Electronics",
      "product_count": 50,
      "total_stock": 500,
      "total_value": "250000.00"
    }
  ]
}
```

### Get Payment Method Breakdown
```http
GET /dashboard/payment-method-breakdown?period=month
```

**Query Parameters:**
- `period` (optional) - `today`, `week`, `month`

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "payment_method": "cash",
      "count": 150,
      "total_amount": "125000.00"
    },
    {
      "payment_method": "card",
      "count": 100,
      "total_amount": "85000.00"
    }
  ]
}
```

---

## 🔄 Response Format

### Success Response
```json
{
  "success": true,
  "data": { ... }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message",
  "error": "Detailed error information"
}
```

### Validation Error Response
```json
{
  "message": "The given data was invalid.",
  "errors": {
    "field_name": [
      "Error message 1",
      "Error message 2"
    ]
  }
}
```

---

## 📝 Notes

1. **Authentication**: All endpoints except `/register` and `/login` require authentication
2. **Stock Deduction**: Stock is automatically deducted when creating a sale
3. **Inventory Logs**: All stock movements are automatically logged
4. **Sale Numbers**: Auto-generated in format `SALE-YYYYMMDD-####`
5. **Soft Delete**: Products are soft-deleted (marked as inactive)
6. **Timestamps**: All timestamps are in UTC format

---

## 🧪 Testing with cURL

### Example: Create a Product
```bash
curl -X POST http://localhost:8000/api/products \
  -H "Accept: application/json" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Product",
    "sku": "TEST-001",
    "unit": "pcs",
    "cost_price": 100,
    "selling_price": 150,
    "min_stock_level": 10,
    "initial_stock": 50
  }'
```

### Example: Create a Sale
```bash
curl -X POST http://localhost:8000/api/sales \
  -H "Accept: application/json" \
  -H "Content-Type: application/json" \
  -d '{
    "payment_method": "cash",
    "amount_paid": 300,
    "items": [
      {"product_id": 1, "quantity": 2}
    ]
  }'
```

