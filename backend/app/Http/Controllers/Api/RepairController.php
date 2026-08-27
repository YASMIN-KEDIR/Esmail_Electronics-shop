<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Device;
use App\Models\Product;
use App\Models\RepairActivity;
use App\Models\RepairJob;
use App\Models\RepairPart;
use App\Services\Inventory\InventoryServiceInterface;
use App\Services\Payment\PaymentServiceInterface;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Carbon\Carbon;

class RepairController extends Controller
{
    public function index(): JsonResponse
    {
        $repairs = RepairJob::with(['customer', 'device', 'parts', 'activities'])
            ->orderBy('id', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $repairs
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'customer_id' => 'required|exists:customers,id',
            'device_id' => 'nullable|exists:devices,id',
            'priority' => 'nullable|string',
            'technician_id' => 'nullable|exists:users,id',
            'technician_name' => 'nullable|string',
            'estimated_labor' => 'nullable|numeric',
            'created_by' => 'nullable|string',
            'complaint' => 'nullable|string',
            'device' => 'nullable|array'
        ]);

        // If device object passed inline and device_id not specified, create device record
        $deviceId = $validated['device_id'] ?? null;
        if (!$deviceId && !empty($validated['device'])) {
            $dev = Device::create(array_merge($validated['device'], [
                'customer_id' => $validated['customer_id']
            ]));
            $deviceId = $dev->id;
        }

        $year = date('Y');
        $count = RepairJob::count();
        $repairNo = "REP-{$year}-" . str_pad($count + 1, 6, '0', STR_PAD_LEFT);

        $laborCost = (float)($validated['estimated_labor'] ?? 300);

        $repair = RepairJob::create([
            'repair_no' => $repairNo,
            'customer_id' => $validated['customer_id'],
            'device_id' => $deviceId,
            'priority' => $validated['priority'] ?? 'NORMAL',
            'status' => 'RECEIVED',
            'technician_id' => $validated['technician_id'] ?? null,
            'technician_name' => $validated['technician_name'] ?? 'Yonas Tadesse',
            'received_date' => Carbon::now()->toDateString(),
            'labor_cost' => $laborCost,
            'parts_cost' => 0,
            'service_fee' => 0,
            'discount' => 0,
            'total_cost' => $laborCost,
            'customer_approval' => 'PENDING',
            'warranty_days' => 30,
            'paid_amount' => 0,
            'payment_status' => 'UNPAID'
        ]);

        // Audit Activity Log
        RepairActivity::create([
            'repair_job_id' => $repair->id,
            'user' => $validated['created_by'] ?? 'Sara Bekele',
            'action' => 'Electronic device registered into repair queue. Complaint: "' . ($validated['complaint'] ?? 'Inspection required') . '"',
            'timestamp_str' => Carbon::now()->toDateTimeString()
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Repair job created successfully.',
            'data' => $repair->load(['customer', 'device', 'parts', 'activities'])
        ], 201);
    }

    public function show(int $id): JsonResponse
    {
        $repair = RepairJob::with(['customer', 'device', 'parts', 'activities'])->findOrFail($id);
        return response()->json([
            'success' => true,
            'data' => $repair
        ]);
    }

    public function updateStatus(Request $request, int $id): JsonResponse
    {
        $repair = RepairJob::findOrFail($id);
        $newStatus = $request->input('status');
        $note = $request->input('note', "Status changed to {$newStatus}");
        $user = $request->input('user', 'Yonas Tadesse');

        $repair->status = $newStatus;

        if ($newStatus === 'READY_FOR_PICKUP' && !$repair->warranty_start) {
            $repair->warranty_start = Carbon::now()->toDateString();
            $repair->warranty_end = Carbon::now()->addDays($repair->warranty_days ?: 30)->toDateString();
        }

        $repair->save();

        RepairActivity::create([
            'repair_job_id' => $repair->id,
            'user' => $user,
            'action' => $note,
            'timestamp_str' => Carbon::now()->toDateTimeString()
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Repair status updated.',
            'data' => $repair->load(['customer', 'device', 'parts', 'activities'])
        ]);
    }

    public function updateDiagnosis(Request $request, int $id): JsonResponse
    {
        $repair = RepairJob::findOrFail($id);
        
        $repair->problem_found = $request->input('problem_found', $repair->problem_found);
        $repair->root_cause = $request->input('root_cause', $repair->root_cause);
        $repair->recommended_solution = $request->input('recommended_solution', $repair->recommended_solution);
        $repair->labor_cost = (float)$request->input('labor_cost', $repair->labor_cost);
        $repair->discount = (float)$request->input('discount', $repair->discount);

        $partsTotal = $repair->parts()->sum('subtotal');
        $repair->parts_cost = $partsTotal;
        $repair->total_cost = max(0, $partsTotal + $repair->labor_cost - $repair->discount);

        $repair->save();

        RepairActivity::create([
            'repair_job_id' => $repair->id,
            'user' => $request->input('user', 'Yonas Tadesse'),
            'action' => 'Diagnosis and cost breakdown updated. Total: ' . number_format($repair->total_cost, 2) . ' ETB.',
            'timestamp_str' => Carbon::now()->toDateTimeString()
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Diagnosis saved.',
            'data' => $repair->load(['customer', 'device', 'parts', 'activities'])
        ]);
    }

    public function addPart(Request $request, int $id): JsonResponse
    {
        $repair = RepairJob::findOrFail($id);
        $productId = $request->input('product_id');
        $quantity = (int)$request->input('quantity', 1);
        $user = $request->input('user', 'Yonas Tadesse');

        $product = Product::findOrFail($productId);

        if ($product->stock_quantity < $quantity) {
            return response()->json([
                'success' => false,
                'message' => "Insufficient stock: only {$product->stock_quantity} available."
            ], 422);
        }

        // Deduct stock
        $product->decrement('stock_quantity', $quantity);

        // Record part
        $subtotal = $product->price * $quantity;
        RepairPart::create([
            'repair_job_id' => $repair->id,
            'product_id' => $product->id,
            'name' => $product->name,
            'quantity' => $quantity,
            'unit_price' => $product->price,
            'subtotal' => $subtotal
        ]);

        // Recalculate repair costs
        $partsTotal = $repair->parts()->sum('subtotal');
        $repair->parts_cost = $partsTotal;
        $repair->total_cost = max(0, $partsTotal + $repair->labor_cost - $repair->discount);
        $repair->save();

        RepairActivity::create([
            'repair_job_id' => $repair->id,
            'user' => $user,
            'action' => "Allocated spare part: {$product->name} (Qty: {$quantity}, Subtotal: {$subtotal} ETB)",
            'timestamp_str' => Carbon::now()->toDateTimeString()
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Spare part added to repair job.',
            'data' => $repair->load(['customer', 'device', 'parts', 'activities'])
        ]);
    }

    public function processPayment(Request $request, int $id): JsonResponse
    {
        $repair = RepairJob::findOrFail($id);
        $amount = (float)$request->input('amount');
        $method = $request->input('payment_method', 'CASH');
        $user = $request->input('user', 'Sara Bekele');

        $repair->paid_amount += $amount;
        if ($repair->paid_amount >= $repair->total_cost) {
            $repair->payment_status = 'PAID';
        } elseif ($repair->paid_amount > 0) {
            $repair->payment_status = 'PARTIAL';
        }
        $repair->save();

        RepairActivity::create([
            'repair_job_id' => $repair->id,
            'user' => $user,
            'action' => "Received payment of " . number_format($amount, 2) . " ETB via {$method}.",
            'timestamp_str' => Carbon::now()->toDateTimeString()
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Payment recorded.',
            'data' => $repair->load(['customer', 'device', 'parts', 'activities'])
        ]);
    }

    public function deliverDevice(Request $request, int $id): JsonResponse
    {
        $repair = RepairJob::findOrFail($id);
        $deliveredBy = $request->input('delivered_by', 'Sara Bekele');
        $notes = $request->input('notes', 'Customer confirmed device is functioning properly.');

        $repair->status = 'DELIVERED';
        $repair->delivered_at = Carbon::now();
        $repair->delivered_by = $deliveredBy;
        $repair->delivery_notes = $notes;
        $repair->save();

        RepairActivity::create([
            'repair_job_id' => $repair->id,
            'user' => $deliveredBy,
            'action' => "Device delivered to customer. Notes: {$notes}",
            'timestamp_str' => Carbon::now()->toDateTimeString()
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Device delivered successfully.',
            'data' => $repair->load(['customer', 'device', 'parts', 'activities'])
        ]);
    }
}
