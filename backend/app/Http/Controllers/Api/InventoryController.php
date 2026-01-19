<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StockAdjustmentRequest;
use App\Services\InventoryService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class InventoryController extends Controller
{
    protected InventoryService $inventoryService;

    public function __construct(InventoryService $inventoryService)
    {
        $this->inventoryService = $inventoryService;
    }

    /**
     * Get all inventory logs.
     */
    public function index(Request $request): JsonResponse
    {
        try {
            $filters = [
                'type' => $request->query('type'),
                'product_id' => $request->query('product_id'),
            ];

            $logs = $this->inventoryService->getAllLogs($filters);

            return response()->json([
                'success' => true,
                'data' => $logs,
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch inventory logs',
                'error' => $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Get inventory logs for a specific product.
     */
    public function productLogs(int $productId, Request $request): JsonResponse
    {
        try {
            $filters = [
                'type' => $request->query('type'),
            ];

            $logs = $this->inventoryService->getProductLogs($productId, $filters);

            return response()->json([
                'success' => true,
                'data' => $logs,
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch product logs',
                'error' => $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Adjust stock for a product.
     */
    public function adjust(StockAdjustmentRequest $request, int $productId): JsonResponse
    {
        try {
            $data = $request->validated();
            $log = null;

            switch ($data['type']) {
                case 'in':
                    $log = $this->inventoryService->addStock(
                        $productId,
                        $data['quantity'],
                        $data['notes'] ?? null
                    );
                    break;

                case 'out':
                    $log = $this->inventoryService->removeStock(
                        $productId,
                        $data['quantity'],
                        $data['notes'] ?? null
                    );
                    break;

                case 'adjustment':
                    $log = $this->inventoryService->adjustStock(
                        $productId,
                        $data['new_stock'],
                        $data['notes'] ?? null
                    );
                    break;
            }

            return response()->json([
                'success' => true,
                'message' => 'Stock adjusted successfully',
                'data' => $log,
            ], 201);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to adjust stock',
                'error' => $e->getMessage(),
            ], 500);
        }
    }
}
