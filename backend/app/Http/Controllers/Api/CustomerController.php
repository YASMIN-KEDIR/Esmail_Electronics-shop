<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Customer;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CustomerController extends Controller
{
    public function index(): JsonResponse
    {
        $customers = Customer::with(['devices', 'repairJobs'])->orderBy('id', 'desc')->get();
        return response()->json([
            'success' => true,
            'data' => $customers
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'phone' => 'required|string|max:50',
            'email' => 'nullable|email',
            'address' => 'nullable|string'
        ]);

        $count = Customer::count();
        $customerNo = 'CUST-' . str_pad($count + 1, 4, '0', STR_PAD_LEFT);

        $customer = Customer::create(array_merge($validated, [
            'customer_no' => $customerNo,
            'total_spent' => 0,
            'pending_balance' => 0
        ]));

        return response()->json([
            'success' => true,
            'message' => 'Customer registered successfully.',
            'data' => $customer
        ], 201);
    }

    public function show(int $id): JsonResponse
    {
        $customer = Customer::with(['devices', 'repairJobs', 'sales'])->findOrFail($id);
        return response()->json([
            'success' => true,
            'data' => $customer
        ]);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $customer = Customer::findOrFail($id);
        $customer->update($request->only(['name', 'phone', 'email', 'address']));

        return response()->json([
            'success' => true,
            'message' => 'Customer updated successfully.',
            'data' => $customer
        ]);
    }
}
