<?php

namespace App\Models;

use App\Support\AdminResource;
use App\Support\Rules;
use Illuminate\Database\Eloquent\Model;

class Banner extends Model
{
    use AdminResource;

    protected $fillable = ['title', 'subtitle', 'image', 'cta_label', 'cta_link', 'sort_order', 'is_active'];

    protected $casts = [
        'title' => 'array', 'subtitle' => 'array', 'cta_label' => 'array', 'is_active' => 'boolean',
    ];

    public static function rules(?int $id = null): array
    {
        return array_merge(
            Rules::bi('title', true, 255), Rules::bi('subtitle', false, 500), Rules::bi('cta_label', false, 100),
            [
                'image' => 'nullable|string|max:255',
                'cta_link' => 'nullable|string|max:255',
                'sort_order' => 'sometimes|integer|min:0',
                'is_active' => 'sometimes|boolean',
            ]
        );
    }
}
