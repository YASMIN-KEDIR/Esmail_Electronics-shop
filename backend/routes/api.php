<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CustomerController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\DeviceController;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\RepairController;
use App\Http\Controllers\Api\SaleController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes for Electronics Maintenance and Shop Management System
|--------------------------------------------------------------------------
*/

// Authentication for Staff & Admin
Route::post('login', [AuthController::class, 'login']);
Route::post('logout', [AuthController::class, 'logout']);
Route::get('me', [AuthController::class, 'me']);

Route::get('/dashboard', [DashboardController::class, 'index']);

// Customers
Route::apiResource('customers', CustomerController::class);

// Electronic Devices
Route::apiResource('devices', DeviceController::class);

// Products & Spare Parts
Route::apiResource('products', ProductController::class);

// Repair Jobs Lifecycle
Route::get('repairs', [RepairController::class, 'index']);
Route::post('repairs', [RepairController::class, 'store']);
Route::get('repairs/{id}', [RepairController::class, 'show']);
Route::patch('repairs/{id}/status', [RepairController::class, 'updateStatus']);
Route::patch('repairs/{id}/diagnosis', [RepairController::class, 'updateDiagnosis']);
Route::post('repairs/{id}/parts', [RepairController::class, 'addPart']);
Route::post('repairs/{id}/payment', [RepairController::class, 'processPayment']);
Route::post('repairs/{id}/deliver', [RepairController::class, 'deliverDevice']);

// POS / Retail Sales
Route::get('sales', [SaleController::class, 'index']);
Route::post('sales', [SaleController::class, 'store']);
Route::get('sales/{id}', [SaleController::class, 'show']);
