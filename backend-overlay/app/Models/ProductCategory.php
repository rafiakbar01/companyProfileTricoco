<?php

namespace App\Models;

use App\Support\AdminResource;
use App\Support\Rules;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Validation\Rule;

class ProductCategory extends Model
{
    use AdminResource;

    protected $fillable = ['name', 'slug', 'description', 'sort_order'];

    protected $casts = ['name' => 'array', 'description' => 'array'];

    public static function searchable(): array
    {
        return ['name'];
    }

    public function products()
    {
        return $this->hasMany(Product::class);
    }

    public static function rules(?int $id = null): array
    {
        return array_merge(Rules::bi('name', true, 255), Rules::bi('description'), [
            'slug' => ['nullable', 'alpha_dash', Rule::unique('product_categories', 'slug')->ignore($id)],
            'sort_order' => 'sometimes|integer|min:0',
        ]);
    }
}
