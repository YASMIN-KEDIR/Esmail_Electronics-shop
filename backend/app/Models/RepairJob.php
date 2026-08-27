<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class RepairJob extends Model
{
    use HasFactory;

    protected $guarded = [];

    protected $casts = [
        'labor_cost' => 'float',
        'parts_cost' => 'float',
        'service_fee' => 'float',
        'discount' => 'float',
        'total_cost' => 'float',
        'paid_amount' => 'float',
        'warranty_days' => 'integer'
    ];

    public function customer()
    {
        return $this->belongsTo(Customer::class);
    }

    public function device()
    {
        return $this->belongsTo(Device::class);
    }

    public function technician()
    {
        return $this->belongsTo(User::class, 'technician_id');
    }

    public function parts()
    {
        return $this->hasMany(RepairPart::class);
    }

    public function activities()
    {
        return $this->hasMany(RepairActivity::class)->orderBy('id', 'desc');
    }

    public function payments()
    {
        return $this->morphMany(Payment::class, 'payable');
    }
}
