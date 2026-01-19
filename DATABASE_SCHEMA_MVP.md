# 📊 Database Schema - Inventory & Sales MVP

## Core Tables for MVP

### 1. users (Already exists from auth)
```sql
- id (bigint, PK)
- name (string)
- email (string, unique)
- password (string)
- role (enum: 'admin', 'staff')
- is_active (boolean, default: true)
- created_at, updated_at
```

### 2. products
```sql
- id (bigint, PK)
- name (string)
- description (text, nullable)
- sku (string, unique)
- barcode (string, nullable, unique)
- category (string, nullable)
- unit (string, default: 'pcs') -- pcs, kg, liter, etc.
- cost_price (decimal 10,2)
- selling_price (decimal 10,2)
- current_stock (integer, default: 0)
- min_stock_level (integer, default: 10) -- for alerts in v2
- image_path (string, nullable)
- is_active (boolean, default: true)
- created_by (bigint, FK -> users.id)
- created_at, updated_at
```

### 3. inventory_logs
```sql
- id (bigint, PK)
- product_id (bigint, FK -> products.id)
- type (enum: 'in', 'out', 'adjustment')
- quantity (integer) -- positive for IN, negative for OUT
- previous_stock (integer)
- new_stock (integer)
- reference_type (string, nullable) -- 'sale', 'purchase', 'adjustment'
- reference_id (bigint, nullable) -- ID of sale or purchase
- notes (text, nullable)
- created_by (bigint, FK -> users.id)
- created_at
```

### 4. sales
```sql
- id (bigint, PK)
- sale_number (string, unique) -- auto-generated: SALE-20260119-0001
- customer_name (string, nullable)
- customer_phone (string, nullable)
- subtotal (decimal 10,2)
- tax (decimal 10,2, default: 0)
- discount (decimal 10,2, default: 0)
- total (decimal 10,2)
- payment_method (enum: 'cash', 'card', 'transfer')
- payment_status (enum: 'paid', 'pending', 'partial')
- amount_paid (decimal 10,2)
- change_amount (decimal 10,2, default: 0)
- notes (text, nullable)
- sold_by (bigint, FK -> users.id)
- created_at, updated_at
```

### 5. sale_items
```sql
- id (bigint, PK)
- sale_id (bigint, FK -> sales.id, onDelete: cascade)
- product_id (bigint, FK -> products.id)
- product_name (string) -- snapshot at time of sale
- quantity (integer)
- unit_price (decimal 10,2) -- snapshot at time of sale
- subtotal (decimal 10,2) -- quantity * unit_price
- created_at
```

---

## Relationships

### Products
- `hasMany` inventory_logs
- `hasMany` sale_items
- `belongsTo` user (created_by)

### Sales
- `hasMany` sale_items
- `belongsTo` user (sold_by)

### Sale Items
- `belongsTo` sale
- `belongsTo` product

### Inventory Logs
- `belongsTo` product
- `belongsTo` user (created_by)

---

## Indexes for Performance

```sql
-- Products
INDEX idx_products_sku (sku)
INDEX idx_products_barcode (barcode)
INDEX idx_products_is_active (is_active)

-- Sales
INDEX idx_sales_sale_number (sale_number)
INDEX idx_sales_created_at (created_at)
INDEX idx_sales_sold_by (sold_by)

-- Sale Items
INDEX idx_sale_items_sale_id (sale_id)
INDEX idx_sale_items_product_id (product_id)

-- Inventory Logs
INDEX idx_inventory_logs_product_id (product_id)
INDEX idx_inventory_logs_created_at (created_at)
INDEX idx_inventory_logs_type (type)
```

---

## Sample Data Flow

### 1. Stock IN (Purchase/Restock)
```
1. Create inventory_log (type: 'in', quantity: +50)
2. Update product.current_stock (+50)
3. Log: previous_stock: 100, new_stock: 150
```

### 2. Sale Transaction
```
1. Create sale record
2. For each item:
   - Create sale_item
   - Create inventory_log (type: 'out', quantity: -qty, reference_type: 'sale')
   - Update product.current_stock (-qty)
3. Calculate totals
```

### 3. Stock Adjustment
```
1. Create inventory_log (type: 'adjustment', quantity: difference)
2. Update product.current_stock
3. Add notes explaining reason
```

---

## Business Rules

1. **Stock cannot go negative** - Validate before sale
2. **Sale number auto-generated** - Format: SALE-YYYYMMDD-####
3. **Inventory logs are immutable** - Never delete, only add
4. **Product snapshots in sale_items** - Store name & price at time of sale
5. **All money values** - Use decimal(10,2) for precision

---

**Next: Create Laravel migrations for these tables**


