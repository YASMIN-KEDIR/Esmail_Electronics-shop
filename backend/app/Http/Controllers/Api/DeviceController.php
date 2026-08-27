<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Device;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class DeviceController extends Controller
{
    public function index(): JsonResponse
    {
        $devices = Device::with(['customer', 'repairJobs'])->orderBy('id', 'desc')->get();
        return response()->json([
            'success' => true,
            'data' => $devices
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'customer_id' => 'required|exists:customers,id',
            'category' => 'required|string',
            'brand' => 'required|string',
            'model' => 'nullable|string',
            'serial_no' => 'nullable|string',
            'color' => 'nullable|string',
            'condition_notes' => 'nullable|string',
            'accessories_received' => 'nullable|string',
            'complaint' => 'nullable|string'
        ]);

        $device = Device::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Electronic device registered successfully.',
            'data' => $device
        ], 201);
    }

    public function show(int $id): JsonResponse
    {
        $device = Device::with(['customer', 'repairJobs'])->findOrFail($id);
        return response()->json([
            'success' => true,
            'data' => $device
        ]);
    }
}
