<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\InventoryController;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\SaleController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// Public routes
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Protected routes
Route::middleware('auth:sanctum')->group(function () {
    // Auth routes
    Route::get('/user', [AuthController::class, 'user']);
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::post('/refresh-token', [AuthController::class, 'refreshToken']);

    // Dashboard routes
    Route::prefix('dashboard')->group(function () {
        Route::get('/statistics', [DashboardController::class, 'statistics']);
        Route::get('/recent-sales', [DashboardController::class, 'recentSales']);
        Route::get('/low-stock-products', [DashboardController::class, 'lowStockProducts']);
        Route::get('/top-selling-products', [DashboardController::class, 'topSellingProducts']);
        Route::get('/sales-chart', [DashboardController::class, 'salesChart']);
        Route::get('/recent-inventory-activities', [DashboardController::class, 'recentInventoryActivities']);
        Route::get('/inventory-summary', [DashboardController::class, 'inventorySummary']);
        Route::get('/payment-method-breakdown', [DashboardController::class, 'paymentMethodBreakdown']);
    });

    // Product routes
    Route::apiResource('products', ProductController::class);
    Route::get('/products-low-stock', [ProductController::class, 'lowStock']);
    Route::get('/products-categories', [ProductController::class, 'categories']);

    // Inventory routes
    Route::prefix('inventory')->group(function () {
        Route::get('/logs', [InventoryController::class, 'index']);
        Route::get('/products/{product}/logs', [InventoryController::class, 'productLogs']);
        Route::post('/products/{product}/adjust', [InventoryController::class, 'adjust']);
    });

    // Sales routes
    Route::apiResource('sales', SaleController::class)->only(['index', 'store', 'show']);
});
