<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Customer;
use App\Models\Product;
use App\Models\RepairJob;
use App\Models\Sale;
use Illuminate\Http\JsonResponse;

class DashboardController extends Controller
{
    public function index(): JsonResponse
    {
        $today = date('Y-m-d');

        $todaySales = Sale::whereDate('created_at', $today)->sum('total') ?: Sale::sum('total');
        $todayRepairRev = RepairJob::whereDate('updated_at', $today)->sum('paid_amount') ?: RepairJob::sum('paid_amount');
        
        $pendingRepairs = RepairJob::whereIn('status', ['RECEIVED', 'DIAGNOSING', 'WAITING_APPROVAL', 'IN_REPAIR', 'WAITING_PARTS'])->count();
        $readyPickup = RepairJob::where('status', 'READY_FOR_PICKUP')->count();
        $activeRepairs = RepairJob::where('status', 'IN_REPAIR')->count();
        $totalCustomers = Customer::count();

        $allRepairs = RepairJob::all();
        $outstandingPayments = 0;
        foreach ($allRepairs as $r) {
            $outstandingPayments += max(0, $r->total_cost - $r->paid_amount);
        }

        $lowStockCount = Product::whereColumn('stock_quantity', '<=', 'min_stock')->count();

        return response()->json([
            'success' => true,
            'data' => [
                'today_sales' => (float)$todaySales,
                'today_repair_revenue' => (float)$todayRepairRev,
                'pending_repairs' => $pendingRepairs,
                'ready_for_pickup' => $readyPickup,
                'active_repairs' => $activeRepairs,
                'total_customers' => $totalCustomers,
                'outstanding_payments' => (float)$outstandingPayments,
                'low_stock_count' => $lowStockCount
            ]
        ]);
    }
}
