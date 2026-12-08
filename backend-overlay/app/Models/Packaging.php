<?php

namespace App\Models;

use App\Support\AdminResource;
use App\Support\Rules;
use Illuminate\Database\Eloquent\Model;

class Packaging extends Model
{
    use AdminResource;

    protected $fillable = ['name', 'material', 'size', 'dimension', 'description', 'image', 'sort_order'];

    protected $casts = ['name' => 'array', 'material' => 'array', 'description' => 'array'];

    public static function searchable(): array
    {
        return ['name'];
    }

    public static function rules(?int $id = null): array
    {
        return array_merge(
            Rules::bi('name', true, 255), Rules::bi('material', false, 255), Rules::bi('description'),
            [
                'size' => 'nullable|string|max:255',
                'dimension' => 'nullable|string|max:255',
                'image' => 'nullable|string|max:255',
                'sort_order' => 'sometimes|integer|min:0',
            ]
        );
    }
}
