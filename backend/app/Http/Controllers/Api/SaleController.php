<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\Sale;
use App\Models\SaleItem;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class SaleController extends Controller
{
    public function index(): JsonResponse
    {
        $sales = Sale::with(['items', 'customer'])->orderBy('id', 'desc')->get();
        return response()->json([
            'success' => true,
            'data' => $sales
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'customer_id' => 'nullable|exists:customers,id',
            'customer_name' => 'nullable|string',
            'customer_phone' => 'nullable|string',
            'employee_name' => 'nullable|string',
            'items' => 'required|array|min:1',
            'items.*.product_id' => 'required|exists:products,id',
            'items.*.name' => 'required|string',
            'items.*.unit_price' => 'required|numeric|min:0',
            'items.*.quantity' => 'required|integer|min:1',
            'items.*.total' => 'required|numeric|min:0',
            'discount' => 'nullable|numeric|min:0',
            'payment_method' => 'required|string'
        ]);

        return DB::transaction(function () use ($validated) {
            $year = date('Y');
            $count = Sale::count();
            $invoiceNo = "INV-{$year}-" . str_pad($count + 1, 6, '0', STR_PAD_LEFT);

            $subtotal = 0;
            foreach ($validated['items'] as $item) {
                $subtotal += $item['total'];
                // Deduct inventory
                $product = Product::find($item['product_id']);
                if ($product) {
                    $product->decrement('stock_quantity', $item['quantity']);
                }
            }

            $discount = (float)($validated['discount'] ?? 0);
            $total = max(0, $subtotal - $discount);

            $sale = Sale::create([
                'invoice_no' => $invoiceNo,
                'customer_id' => $validated['customer_id'] ?? null,
                'customer_name' => $validated['customer_name'] ?? 'Walk-in Retail Customer',
                'customer_phone' => $validated['customer_phone'] ?? null,
                'employee_name' => $validated['employee_name'] ?? 'Blen Haile',
                'subtotal' => $subtotal,
                'discount' => $discount,
                'total' => $total,
                'payment_method' => $validated['payment_method'],
                'status' => 'PAID'
            ]);

            foreach ($validated['items'] as $item) {
                SaleItem::create([
                    'sale_id' => $sale->id,
                    'product_id' => $item['product_id'],
                    'name' => $item['name'],
                    'quantity' => $item['quantity'],
                    'unit_price' => $item['unit_price'],
                    'total' => $item['total']
                ]);
            }

            return response()->json([
                'success' => true,
                'message' => 'Sale transaction completed.',
                'data' => $sale->load('items')
            ], 201);
        });
    }

    public function show(int $id): JsonResponse
    {
        $sale = Sale::with(['items', 'customer'])->findOrFail($id);
        return response()->json([
            'success' => true,
            'data' => $sale
        ]);
    }
}
