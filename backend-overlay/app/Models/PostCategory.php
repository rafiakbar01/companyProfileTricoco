<?php

namespace App\Models;

use App\Support\AdminResource;
use App\Support\Rules;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Validation\Rule;

class PostCategory extends Model
{
    use AdminResource;

    protected $fillable = ['name', 'slug', 'sort_order'];

    protected $casts = ['name' => 'array'];

    public static function searchable(): array
    {
        return ['name'];
    }

    public static function rules(?int $id = null): array
    {
        return array_merge(Rules::bi('name', true, 255), [
            'slug' => ['nullable', 'alpha_dash', Rule::unique('post_categories', 'slug')->ignore($id)],
            'sort_order' => 'sometimes|integer|min:0',
        ]);
    }
}
