<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class RepairActivity extends Model
{
    use HasFactory;

    protected $guarded = [];

    public function repairJob()
    {
        return $this->belongsTo(RepairJob::class);
    }
}
