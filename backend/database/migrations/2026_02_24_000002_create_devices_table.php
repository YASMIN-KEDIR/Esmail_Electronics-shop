<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('devices', function (Blueprint $table) {
            $table->id();
            $table->foreignId('customer_id')->constrained('customers')->onDelete('cascade');
            $table->string('category'); // tv, receiver, dish, remote, speaker, amplifier, computer, laptop, monitor, charger, ups, board
            $table->string('brand');
            $table->string('model')->nullable();
            $table->string('serial_no')->nullable();
            $table->string('color')->nullable();
            $table->longText('condition_notes')->nullable();
            $table->longText('accessories_received')->nullable();
            $table->longText('complaint')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('devices');
    }
};
