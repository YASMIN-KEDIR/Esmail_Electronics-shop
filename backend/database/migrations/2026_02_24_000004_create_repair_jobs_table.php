<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('repair_jobs', function (Blueprint $table) {
            $table->id();
            $table->string('repair_no')->unique();
            $table->foreignId('customer_id')->constrained('customers')->onDelete('cascade');
            $table->foreignId('device_id')->nullable()->constrained('devices')->onDelete('set null');
            $table->string('priority')->default('NORMAL'); // LOW, NORMAL, HIGH, URGENT
            $table->string('status')->default('RECEIVED'); // RECEIVED, DIAGNOSING, WAITING_APPROVAL, IN_REPAIR, WAITING_PARTS, COMPLETED, READY_FOR_PICKUP, DELIVERED, UNREPAIRABLE, CANCELLED
            $table->foreignId('technician_id')->nullable()->constrained('users')->onDelete('set null');
            $table->string('technician_name')->nullable();
            $table->date('received_date')->nullable();
            
            // Diagnosis & Costs
            $table->longText('problem_found')->nullable();
            $table->longText('root_cause')->nullable();
            $table->longText('recommended_solution')->nullable();
            $table->decimal('labor_cost', 10, 2)->default(0);
            $table->decimal('parts_cost', 10, 2)->default(0);
            $table->decimal('service_fee', 10, 2)->default(0);
            $table->decimal('discount', 10, 2)->default(0);
            $table->decimal('total_cost', 10, 2)->default(0);

            // Approval & Warranty
            $table->string('customer_approval')->default('PENDING'); // PENDING, APPROVED, REJECTED
            $table->integer('warranty_days')->default(30);
            $table->date('warranty_start')->nullable();
            $table->date('warranty_end')->nullable();

            // Payments & Delivery
            $table->decimal('paid_amount', 10, 2)->default(0);
            $table->string('payment_status')->default('UNPAID'); // UNPAID, PARTIAL, PAID
            $table->timestamp('delivered_at')->nullable();
            $table->string('delivered_by')->nullable();
            $table->longText('delivery_notes')->nullable();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('repair_jobs');
    }
};
