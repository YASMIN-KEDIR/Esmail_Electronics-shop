<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    use HasFactory;

    protected $guarded = [];

    protected $casts = [
        'is_spare_part' => 'boolean',
        'price' => 'float',
        'cost_price' => 'float',
        'stock_quantity' => 'integer',
        'min_stock' => 'integer'
    ];
}
