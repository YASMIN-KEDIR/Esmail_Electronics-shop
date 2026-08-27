<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    /**
     * Authenticate staff/admin user
     */
    public function login(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'email' => 'required|email',
            'password' => 'required|string',
        ]);

        $user = User::where('email', $validated['email'])->first();

        // Check if user exists in database and password is correct
        if ($user && Hash::check($validated['password'], $user->password)) {
            return response()->json([
                'success' => true,
                'message' => 'Login successful.',
                'data' => [
                    'user' => [
                        'id' => $user->id,
                        'name' => $user->name,
                        'email' => $user->email,
                        'role' => $user->role ?? 'ADMIN',
                        'avatar' => $user->avatar ?? '👨‍💼',
                    ],
                    'token' => 'bearer_esmail_' . base64_encode($user->email . ':' . time()),
                ]
            ]);
        }

        // Demo fallback accounts if database seed is not yet run
        $demoUsers = [
            'admin@electrotech.com' => ['name' => 'Esmail Admin', 'role' => 'ADMIN', 'avatar' => '🛡️'],
            'owner@electrotech.com' => ['name' => 'Esmail Shop Owner', 'role' => 'OWNER', 'avatar' => '👨‍💼'],
            'tech@electrotech.com' => ['name' => 'Lead Technician', 'role' => 'TECHNICIAN', 'avatar' => '👨‍🔧'],
            'sales@electrotech.com' => ['name' => 'Sales & POS Cashier', 'role' => 'SALES', 'avatar' => '👩‍💻'],
            'reception@electrotech.com' => ['name' => 'Front Desk Reception', 'role' => 'RECEPTIONIST', 'avatar' => '👩‍💼'],
        ];

        if (isset($demoUsers[$validated['email']]) && $validated['password'] === 'password123') {
            $demo = $demoUsers[$validated['email']];
            return response()->json([
                'success' => true,
                'message' => 'Demo login successful.',
                'data' => [
                    'user' => [
                        'id' => 1,
                        'name' => $demo['name'],
                        'email' => $validated['email'],
                        'role' => $demo['role'],
                        'avatar' => $demo['avatar'],
                    ],
                    'token' => 'bearer_esmail_demo_' . time(),
                ]
            ]);
        }

        return response()->json([
            'success' => false,
            'message' => 'Invalid email or password credentials.',
        ], 401);
    }

    /**
     * Get authenticated user profile
     */
    public function me(Request $request): JsonResponse
    {
        return response()->json([
            'success' => true,
            'data' => [
                'name' => 'Esmail Admin',
                'email' => 'admin@electrotech.com',
                'role' => 'ADMIN',
                'avatar' => '🛡️'
            ]
        ]);
    }

    /**
     * Logout staff user
     */
    public function logout(): JsonResponse
    {
        return response()->json([
            'success' => true,
            'message' => 'Logged out successfully.'
        ]);
    }
}
