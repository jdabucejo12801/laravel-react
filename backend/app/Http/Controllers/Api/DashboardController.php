<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\DashboardService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    protected DashboardService $dashboardService;

    public function __construct(DashboardService $dashboardService)
    {
        $this->dashboardService = $dashboardService;
    }

    /**
     * Get dashboard statistics.
     */
    public function statistics(): JsonResponse
    {
        try {
            $stats = $this->dashboardService->getStatistics();

            return response()->json([
                'success' => true,
                'data' => $stats,
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch statistics',
                'error' => $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Get recent sales.
     */
    public function recentSales(Request $request): JsonResponse
    {
        try {
            $limit = $request->query('limit', 10);
            $sales = $this->dashboardService->getRecentSales($limit);

            return response()->json([
                'success' => true,
                'data' => $sales,
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch recent sales',
                'error' => $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Get low stock products.
     */
    public function lowStockProducts(Request $request): JsonResponse
    {
        try {
            $limit = $request->query('limit', 10);
            $products = $this->dashboardService->getLowStockProducts($limit);

            return response()->json([
                'success' => true,
                'data' => $products,
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch low stock products',
                'error' => $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Get top selling products.
     */
    public function topSellingProducts(Request $request): JsonResponse
    {
        try {
            $limit = $request->query('limit', 10);
            $period = $request->query('period', 'month');
            $products = $this->dashboardService->getTopSellingProducts($limit, $period);

            return response()->json([
                'success' => true,
                'data' => $products,
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch top selling products',
                'error' => $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Get sales chart data.
     */
    public function salesChart(Request $request): JsonResponse
    {
        try {
            $days = $request->query('days', 7);
            $data = $this->dashboardService->getSalesChartData($days);

            return response()->json([
                'success' => true,
                'data' => $data,
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch sales chart data',
                'error' => $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Get recent inventory activities.
     */
    public function recentInventoryActivities(Request $request): JsonResponse
    {
        try {
            $limit = $request->query('limit', 10);
            $activities = $this->dashboardService->getRecentInventoryActivities($limit);

            return response()->json([
                'success' => true,
                'data' => $activities,
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch inventory activities',
                'error' => $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Get inventory summary by category.
     */
    public function inventorySummary(): JsonResponse
    {
        try {
            $summary = $this->dashboardService->getInventorySummaryByCategory();

            return response()->json([
                'success' => true,
                'data' => $summary,
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch inventory summary',
                'error' => $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Get payment method breakdown.
     */
    public function paymentMethodBreakdown(Request $request): JsonResponse
    {
        try {
            $period = $request->query('period', 'month');
            $breakdown = $this->dashboardService->getPaymentMethodBreakdown($period);

            return response()->json([
                'success' => true,
                'data' => $breakdown,
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch payment method breakdown',
                'error' => $e->getMessage(),
            ], 500);
        }
    }
}
