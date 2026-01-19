<?php

namespace App\Services;

use App\Models\Product;
use App\Models\Sale;
use App\Models\InventoryLog;
use Illuminate\Support\Facades\DB;

class DashboardService
{
    /**
     * Get dashboard statistics
     */
    public function getStatistics(): array
    {
        return [
            'total_products' => Product::where('is_active', true)->count(),
            'low_stock_products' => Product::whereColumn('current_stock', '<=', 'min_stock_level')
                ->where('is_active', true)
                ->count(),
            'total_sales_today' => Sale::whereDate('created_at', today())->count(),
            'revenue_today' => Sale::whereDate('created_at', today())->sum('total'),
            'total_sales_this_month' => Sale::whereMonth('created_at', now()->month)
                ->whereYear('created_at', now()->year)
                ->count(),
            'revenue_this_month' => Sale::whereMonth('created_at', now()->month)
                ->whereYear('created_at', now()->year)
                ->sum('total'),
            'total_inventory_value' => Product::where('is_active', true)
                ->selectRaw('SUM(current_stock * cost_price) as total')
                ->value('total') ?? 0,
        ];
    }

    /**
     * Get recent sales
     */
    public function getRecentSales(int $limit = 10): array
    {
        return Sale::with(['seller', 'items'])
            ->orderBy('created_at', 'desc')
            ->limit($limit)
            ->get()
            ->toArray();
    }

    /**
     * Get low stock products
     */
    public function getLowStockProducts(int $limit = 10): array
    {
        return Product::whereColumn('current_stock', '<=', 'min_stock_level')
            ->where('is_active', true)
            ->orderBy('current_stock', 'asc')
            ->limit($limit)
            ->get()
            ->toArray();
    }

    /**
     * Get top selling products
     */
    public function getTopSellingProducts(int $limit = 10, ?string $period = 'month'): array
    {
        $query = DB::table('sale_items')
            ->join('products', 'sale_items.product_id', '=', 'products.id')
            ->join('sales', 'sale_items.sale_id', '=', 'sales.id')
            ->select(
                'products.id',
                'products.name',
                'products.sku',
                DB::raw('SUM(sale_items.quantity) as total_quantity'),
                DB::raw('SUM(sale_items.subtotal) as total_revenue')
            )
            ->groupBy('products.id', 'products.name', 'products.sku');

        // Apply period filter
        if ($period === 'today') {
            $query->whereDate('sales.created_at', today());
        } elseif ($period === 'week') {
            $query->whereBetween('sales.created_at', [now()->startOfWeek(), now()->endOfWeek()]);
        } elseif ($period === 'month') {
            $query->whereMonth('sales.created_at', now()->month)
                  ->whereYear('sales.created_at', now()->year);
        }

        return $query->orderBy('total_quantity', 'desc')
            ->limit($limit)
            ->get()
            ->toArray();
    }

    /**
     * Get sales chart data (daily for last 7 days)
     */
    public function getSalesChartData(int $days = 7): array
    {
        $data = [];
        
        for ($i = $days - 1; $i >= 0; $i--) {
            $date = now()->subDays($i)->format('Y-m-d');
            $sales = Sale::whereDate('created_at', $date)->get();
            
            $data[] = [
                'date' => $date,
                'count' => $sales->count(),
                'revenue' => $sales->sum('total'),
            ];
        }

        return $data;
    }

    /**
     * Get recent inventory activities
     */
    public function getRecentInventoryActivities(int $limit = 10): array
    {
        return InventoryLog::with(['product', 'creator'])
            ->orderBy('created_at', 'desc')
            ->limit($limit)
            ->get()
            ->toArray();
    }

    /**
     * Get inventory summary by category
     */
    public function getInventorySummaryByCategory(): array
    {
        return Product::where('is_active', true)
            ->select(
                'category',
                DB::raw('COUNT(*) as product_count'),
                DB::raw('SUM(current_stock) as total_stock'),
                DB::raw('SUM(current_stock * cost_price) as total_value')
            )
            ->groupBy('category')
            ->get()
            ->toArray();
    }

    /**
     * Get payment method breakdown
     */
    public function getPaymentMethodBreakdown(?string $period = 'month'): array
    {
        $query = Sale::select(
            'payment_method',
            DB::raw('COUNT(*) as count'),
            DB::raw('SUM(total) as total_amount')
        );

        // Apply period filter
        if ($period === 'today') {
            $query->whereDate('created_at', today());
        } elseif ($period === 'week') {
            $query->whereBetween('created_at', [now()->startOfWeek(), now()->endOfWeek()]);
        } elseif ($period === 'month') {
            $query->whereMonth('created_at', now()->month)
                  ->whereYear('created_at', now()->year);
        }

        return $query->groupBy('payment_method')
            ->get()
            ->toArray();
    }
}

