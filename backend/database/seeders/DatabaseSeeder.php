<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Essential System Users for testing roles
        $users = [
            ['name' => 'System Admin', 'email' => 'admin@electrotech.com', 'role' => 'ADMIN', 'avatar' => '🛡️'],
            ['name' => 'Shop Owner', 'email' => 'owner@electrotech.com', 'role' => 'OWNER', 'avatar' => '👨‍💼'],
            ['name' => 'Receptionist', 'email' => 'reception@electrotech.com', 'role' => 'RECEPTIONIST', 'avatar' => '👩‍💼'],
            ['name' => 'Technician', 'email' => 'tech@electrotech.com', 'role' => 'TECHNICIAN', 'avatar' => '👨‍🔧'],
            ['name' => 'Sales Staff', 'email' => 'sales@electrotech.com', 'role' => 'SALES', 'avatar' => '👩‍💻'],
        ];

        foreach ($users as $u) {
            User::updateOrCreate(
                ['email' => $u['email']],
                [
                    'name' => $u['name'],
                    'role' => $u['role'],
                    'avatar' => $u['avatar'],
                    'password' => Hash::make('password123')
                ]
            );
        }
    }
}
