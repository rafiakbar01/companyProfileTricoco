<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Inquiry extends Model
{
    protected $fillable = [
        'name', 'company', 'email', 'phone', 'country', 'product_id', 'quantity', 'message', 'status', 'note', 'ip',
    ];

    public function product()
    {
        return $this->belongsTo(Product::class);
    }
}
