<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ProductCustomization extends Model
{
    public $timestamps = false;

    protected $fillable = ['product_id', 'text', 'sort_order'];

    protected $casts = ['text' => 'array'];
}
