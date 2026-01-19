<?php

namespace App\Services;

use App\Models\Sale;
use App\Models\SaleItem;
use App\Models\Product;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class SaleService
{
    protected InventoryService $inventoryService;

    public function __construct(InventoryService $inventoryService)
    {
        $this->inventoryService = $inventoryService;
    }

    /**
     * Get all sales
     */
    public function getAllSales(array $filters = []): Collection
    {
        $query = Sale::with(['seller', 'items.product']);

        // Filter by date range
        if (isset($filters['start_date'])) {
            $query->whereDate('created_at', '>=', $filters['start_date']);
        }
        if (isset($filters['end_date'])) {
            $query->whereDate('created_at', '<=', $filters['end_date']);
        }

        // Filter by payment status
        if (isset($filters['payment_status'])) {
            $query->where('payment_status', $filters['payment_status']);
        }

        // Filter by seller
        if (isset($filters['sold_by'])) {
            $query->where('sold_by', $filters['sold_by']);
        }

        return $query->orderBy('created_at', 'desc')->get();
    }

    /**
     * Get sale by ID
     */
    public function getSaleById(int $id): ?Sale
    {
        return Sale::with(['seller', 'items.product'])->find($id);
    }

    /**
     * Get sale by sale number
     */
    public function getSaleBySaleNumber(string $saleNumber): ?Sale
    {
        return Sale::with(['seller', 'items.product'])
            ->where('sale_number', $saleNumber)
            ->first();
    }

    /**
     * Create a new sale
     * 
     * @param array $data [
     *   'customer_name' => string (optional),
     *   'customer_phone' => string (optional),
     *   'payment_method' => 'cash'|'card'|'transfer',
     *   'payment_status' => 'paid'|'pending'|'partial',
     *   'amount_paid' => decimal,
     *   'notes' => string (optional),
     *   'items' => [
     *     ['product_id' => int, 'quantity' => int],
     *     ...
     *   ]
     * ]
     */
    public function createSale(array $data): Sale
    {
        DB::beginTransaction();
        try {
            // Validate and prepare items
            $items = $this->prepareItems($data['items']);

            // Calculate totals
            $subtotal = collect($items)->sum('subtotal');
            $tax = $data['tax'] ?? 0;
            $discount = $data['discount'] ?? 0;
            $total = $subtotal + $tax - $discount;

            // Calculate change
            $amountPaid = $data['amount_paid'] ?? $total;
            $changeAmount = max(0, $amountPaid - $total);

            // Create sale
            $sale = Sale::create([
                'customer_name' => $data['customer_name'] ?? null,
                'customer_phone' => $data['customer_phone'] ?? null,
                'subtotal' => $subtotal,
                'tax' => $tax,
                'discount' => $discount,
                'total' => $total,
                'payment_method' => $data['payment_method'],
                'payment_status' => $data['payment_status'] ?? 'paid',
                'amount_paid' => $amountPaid,
                'change_amount' => $changeAmount,
                'notes' => $data['notes'] ?? null,
                'sold_by' => Auth::id(),
            ]);

            // Create sale items and deduct stock
            foreach ($items as $item) {
                // Create sale item
                SaleItem::create([
                    'sale_id' => $sale->id,
                    'product_id' => $item['product_id'],
                    'product_name' => $item['product_name'],
                    'quantity' => $item['quantity'],
                    'unit_price' => $item['unit_price'],
                    'subtotal' => $item['subtotal'],
                ]);

                // Deduct stock
                $this->inventoryService->deductStockForSale(
                    $item['product_id'],
                    $item['quantity'],
                    $sale->id
                );
            }

            DB::commit();
            return $sale->fresh(['seller', 'items.product']);
        } catch (\Exception $e) {
            DB::rollBack();
            throw $e;
        }
    }

    /**
     * Prepare and validate sale items
     */
    protected function prepareItems(array $items): array
    {
        $prepared = [];

        foreach ($items as $item) {
            $product = Product::findOrFail($item['product_id']);

            // Check stock availability
            if (!$product->hasSufficientStock($item['quantity'])) {
                throw new \Exception("Insufficient stock for {$product->name}. Available: {$product->current_stock}");
            }

            $prepared[] = [
                'product_id' => $product->id,
                'product_name' => $product->name,
                'quantity' => $item['quantity'],
                'unit_price' => $product->selling_price,
                'subtotal' => $product->selling_price * $item['quantity'],
            ];
        }

        return $prepared;
    }
}

