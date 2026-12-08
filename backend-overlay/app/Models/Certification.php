<?php

namespace App\Models;

use App\Support\AdminResource;
use Illuminate\Database\Eloquent\Model;

class Certification extends Model
{
    use AdminResource;

    protected $fillable = ['name', 'issuer', 'number', 'valid_until', 'file', 'logo', 'sort_order'];

    protected $casts = ['valid_until' => 'date:Y-m-d'];

    public static function searchable(): array
    {
        return ['name', 'issuer', 'number'];
    }

    public static function rules(?int $id = null): array
    {
        return [
            'name' => 'required|string|max:255',
            'issuer' => 'nullable|string|max:255',
            'number' => 'nullable|string|max:255',
            'valid_until' => 'nullable|date',
            'file' => 'nullable|string|max:255',
            'logo' => 'nullable|string|max:255',
            'sort_order' => 'sometimes|integer|min:0',
        ];
    }
}
