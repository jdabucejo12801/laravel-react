<?php

namespace App\Services;

use App\Models\Product;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class ProductService
{
    /**
     * Get all products
     */
    public function getAllProducts(array $filters = []): Collection
    {
        $query = Product::with('creator');

        // Filter by active status
        if (isset($filters['is_active'])) {
            $query->where('is_active', $filters['is_active']);
        }

        // Filter by category
        if (isset($filters['category']) && !empty($filters['category'])) {
            $query->where('category', $filters['category']);
        }

        // Search by name, SKU, or barcode
        if (isset($filters['search']) && !empty($filters['search'])) {
            $search = $filters['search'];
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('sku', 'like', "%{$search}%")
                  ->orWhere('barcode', 'like', "%{$search}%");
            });
        }

        return $query->orderBy('created_at', 'desc')->get();
    }

    /**
     * Get product by ID
     */
    public function getProductById(int $id): ?Product
    {
        return Product::with(['creator', 'inventoryLogs'])->find($id);
    }

    /**
     * Get product by SKU
     */
    public function getProductBySku(string $sku): ?Product
    {
        return Product::where('sku', $sku)->first();
    }

    /**
     * Get product by barcode
     */
    public function getProductByBarcode(string $barcode): ?Product
    {
        return Product::where('barcode', $barcode)->first();
    }

    /**
     * Create a new product
     */
    public function createProduct(array $data): Product
    {
        DB::beginTransaction();
        try {
            $data['created_by'] = Auth::id();
            $product = Product::create($data);

            // Log initial stock if provided
            if (isset($data['initial_stock']) && $data['initial_stock'] > 0) {
                app(InventoryService::class)->addStock(
                    $product->id,
                    $data['initial_stock'],
                    'Initial stock'
                );
            }

            DB::commit();
            return $product->fresh();
        } catch (\Exception $e) {
            DB::rollBack();
            throw $e;
        }
    }

    /**
     * Update a product
     */
    public function updateProduct(int $id, array $data): Product
    {
        $product = Product::findOrFail($id);
        $product->update($data);
        return $product->fresh();
    }

    /**
     * Delete a product (soft delete by setting is_active = false)
     */
    public function deleteProduct(int $id): bool
    {
        $product = Product::findOrFail($id);
        return $product->update(['is_active' => false]);
    }

    /**
     * Get low stock products
     */
    public function getLowStockProducts(): Collection
    {
        return Product::whereColumn('current_stock', '<=', 'min_stock_level')
            ->where('is_active', true)
            ->get();
    }

    /**
     * Get all categories
     */
    public function getCategories(): array
    {
        return Product::whereNotNull('category')
            ->distinct()
            ->pluck('category')
            ->toArray();
    }

    /**
     * Check if SKU exists
     */
    public function skuExists(string $sku, ?int $excludeId = null): bool
    {
        $query = Product::where('sku', $sku);
        if ($excludeId) {
            $query->where('id', '!=', $excludeId);
        }
        return $query->exists();
    }

    /**
     * Check if barcode exists
     */
    public function barcodeExists(string $barcode, ?int $excludeId = null): bool
    {
        $query = Product::where('barcode', $barcode);
        if ($excludeId) {
            $query->where('id', '!=', $excludeId);
        }
        return $query->exists();
    }
}

