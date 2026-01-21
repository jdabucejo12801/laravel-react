<?php

namespace App\Services;

use App\Models\InventoryLog;
use App\Models\Product;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class InventoryService
{
    /**
     * Add stock to a product
     */
    public function addStock(int $productId, int $quantity, ?string $notes = null): InventoryLog
    {
        DB::beginTransaction();
        try {
            $product = Product::lockForUpdate()->findOrFail($productId);

            $previousStock = $product->current_stock;
            $newStock = $previousStock + $quantity;

            // Update product stock
            $product->update(['current_stock' => $newStock]);

            // Create inventory log
            $log = InventoryLog::create([
                'product_id' => $productId,
                'type' => 'in',
                'quantity' => $quantity,
                'previous_stock' => $previousStock,
                'new_stock' => $newStock,
                'reference_type' => 'manual',
                'notes' => $notes,
                'created_by' => Auth::id(),
            ]);

            DB::commit();
            return $log;
        } catch (\Exception $e) {
            DB::rollBack();
            throw $e;
        }
    }

    /**
     * Remove stock from a product
     */
    public function removeStock(int $productId, int $quantity, ?string $notes = null): InventoryLog
    {
        DB::beginTransaction();
        try {
            $product = Product::lockForUpdate()->findOrFail($productId);

            if (!$product->hasSufficientStock($quantity)) {
                throw new \Exception("Insufficient stock. Available: {$product->current_stock}, Requested: {$quantity}");
            }

            $previousStock = $product->current_stock;
            $newStock = $previousStock - $quantity;

            // Update product stock
            $product->update(['current_stock' => $newStock]);

            // Create inventory log
            $log = InventoryLog::create([
                'product_id' => $productId,
                'type' => 'out',
                'quantity' => -$quantity,
                'previous_stock' => $previousStock,
                'new_stock' => $newStock,
                'reference_type' => 'manual',
                'notes' => $notes,
                'created_by' => Auth::id(),
            ]);

            DB::commit();
            return $log;
        } catch (\Exception $e) {
            DB::rollBack();
            throw $e;
        }
    }

    /**
     * Adjust stock (can be positive or negative)
     */
    public function adjustStock(int $productId, int $newStock, ?string $notes = null): InventoryLog
    {
        DB::beginTransaction();
        try {
            $product = Product::lockForUpdate()->findOrFail($productId);

            $previousStock = $product->current_stock;
            $difference = $newStock - $previousStock;

            // Update product stock
            $product->update(['current_stock' => $newStock]);

            // Create inventory log
            $log = InventoryLog::create([
                'product_id' => $productId,
                'type' => 'adjustment',
                'quantity' => $difference,
                'previous_stock' => $previousStock,
                'new_stock' => $newStock,
                'reference_type' => 'adjustment',
                'notes' => $notes,
                'created_by' => Auth::id(),
            ]);

            DB::commit();
            return $log;
        } catch (\Exception $e) {
            DB::rollBack();
            throw $e;
        }
    }

    /**
     * Deduct stock for a sale (called by SaleService)
     */
    public function deductStockForSale(int $productId, int $quantity, int $saleId): InventoryLog
    {
        DB::beginTransaction();
        try {
            $product = Product::lockForUpdate()->findOrFail($productId);

            if (!$product->hasSufficientStock($quantity)) {
                throw new \Exception("Insufficient stock for product: {$product->name}. Available: {$product->current_stock}, Requested: {$quantity}");
            }

            $previousStock = $product->current_stock;
            $newStock = $previousStock - $quantity;

            // Update product stock
            $product->update(['current_stock' => $newStock]);

            // Create inventory log
            $log = InventoryLog::create([
                'product_id' => $productId,
                'type' => 'out',
                'quantity' => -$quantity,
                'previous_stock' => $previousStock,
                'new_stock' => $newStock,
                'reference_type' => 'sale',
                'reference_id' => $saleId,
                'notes' => "Stock deducted for sale",
                'created_by' => Auth::id(),
            ]);

            DB::commit();
            return $log;
        } catch (\Exception $e) {
            DB::rollBack();
            throw $e;
        }
    }

    /**
     * Get inventory logs for a product
     */
    public function getProductLogs(int $productId, array $filters = []): Collection
    {
        $query = InventoryLog::where('product_id', $productId)
            ->with(['creator', 'product']);

        if (isset($filters['type'])) {
            $query->where('type', $filters['type']);
        }

        return $query->orderBy('created_at', 'desc')->get();
    }

    /**
     * Get all inventory logs
     */
    public function getAllLogs(array $filters = []): Collection
    {
        $query = InventoryLog::with(['creator', 'product']);

        if (isset($filters['type'])) {
            $query->where('type', $filters['type']);
        }

        if (isset($filters['product_id'])) {
            $query->where('product_id', $filters['product_id']);
        }

        return $query->orderBy('created_at', 'desc')->get();
    }
}

