<?php

namespace App\Models;

use App\Support\AdminResource;
use App\Support\Rules;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Validation\Rule;

class Product extends Model
{
    use AdminResource;

    protected $fillable = [
        'product_category_id', 'name', 'slug', 'origin', 'summary', 'description',
        'moq_value', 'moq_unit', 'moq_note', 'capacity_value', 'capacity_unit', 'capacity_period',
        'lead_time', 'is_featured', 'is_dummy', 'status', 'sort_order', 'seo_title', 'seo_description',
    ];

    protected $casts = [
        'name' => 'array', 'origin' => 'array', 'summary' => 'array', 'description' => 'array',
        'moq_note' => 'array', 'lead_time' => 'array', 'seo_title' => 'array', 'seo_description' => 'array',
        'moq_value' => 'float', 'capacity_value' => 'float',
        'is_featured' => 'boolean', 'is_dummy' => 'boolean',
    ];

    protected $appends = ['packaging_ids', 'certification_ids'];

    public static function adminWith(): array
    {
        return ['category', 'specs', 'customizations', 'images', 'packagings', 'certifications'];
    }

    public static function searchable(): array
    {
        return ['name'];
    }

    public static function adminOrder(): array
    {
        return ['id', 'desc'];
    }

    public function scopePublished($q)
    {
        return $q->where('status', 'published');
    }

    public function category()
    {
        return $this->belongsTo(ProductCategory::class, 'product_category_id');
    }

    public function specs()
    {
        return $this->hasMany(ProductSpec::class)->orderBy('sort_order');
    }

    public function customizations()
    {
        return $this->hasMany(ProductCustomization::class)->orderBy('sort_order');
    }

    public function images()
    {
        return $this->hasMany(ProductImage::class)->orderBy('sort_order');
    }

    public function packagings()
    {
        return $this->belongsToMany(Packaging::class, 'product_packaging')->orderBy('sort_order');
    }

    public function certifications()
    {
        return $this->belongsToMany(Certification::class, 'product_certification')->orderBy('sort_order');
    }

    public function getPackagingIdsAttribute(): array
    {
        return $this->relationLoaded('packagings') ? $this->packagings->pluck('id')->all() : [];
    }

    public function getCertificationIdsAttribute(): array
    {
        return $this->relationLoaded('certifications') ? $this->certifications->pluck('id')->all() : [];
    }

    public function syncRelations(array $d): void
    {
        if (array_key_exists('specs', $d)) {
            $this->specs()->delete();
            foreach (($d['specs'] ?? []) as $i => $s) {
                $this->specs()->create([
                    'parameter' => $s['parameter'], 'value' => $s['value'], 'unit' => $s['unit'] ?? null, 'sort_order' => $i,
                ]);
            }
        }
        if (array_key_exists('customizations', $d)) {
            $this->customizations()->delete();
            foreach (($d['customizations'] ?? []) as $i => $c) {
                $this->customizations()->create(['text' => $c['text'], 'sort_order' => $i]);
            }
        }
        if (array_key_exists('images', $d)) {
            $this->images()->delete();
            foreach (($d['images'] ?? []) as $i => $img) {
                $this->images()->create(['path' => $img['path'], 'is_primary' => $i === 0, 'sort_order' => $i]);
            }
        }
        if (array_key_exists('packaging_ids', $d)) {
            $this->packagings()->sync($d['packaging_ids'] ?? []);
        }
        if (array_key_exists('certification_ids', $d)) {
            $this->certifications()->sync($d['certification_ids'] ?? []);
        }
    }

    public static function rules(?int $id = null): array
    {
        return array_merge(
            Rules::bi('name', true, 255), Rules::bi('origin', false, 255), Rules::bi('summary', false, 1000),
            Rules::bi('description'), Rules::bi('moq_note', false, 500), Rules::bi('lead_time', false, 255),
            Rules::bi('seo_title', false, 255), Rules::bi('seo_description', false, 500),
            [
                'product_category_id' => 'required|exists:product_categories,id',
                'slug' => ['nullable', 'alpha_dash', Rule::unique('products', 'slug')->ignore($id)],
                'moq_value' => 'nullable|numeric|min:0',
                'moq_unit' => 'nullable|string|max:50',
                'capacity_value' => 'nullable|numeric|min:0',
                'capacity_unit' => 'nullable|string|max:50',
                'capacity_period' => 'nullable|string|max:50',
                'is_featured' => 'sometimes|boolean',
                'is_dummy' => 'sometimes|boolean',
                'status' => ['required', Rule::in(['draft', 'published'])],
                'sort_order' => 'sometimes|integer|min:0',

                'specs' => 'nullable|array',
                'specs.*.parameter' => 'required|array',
                'specs.*.parameter.id' => 'required|string|max:255',
                'specs.*.parameter.en' => 'nullable|string|max:255',
                'specs.*.value' => 'required|string|max:255',
                'specs.*.unit' => 'nullable|string|max:50',

                'customizations' => 'nullable|array',
                'customizations.*.text' => 'required|array',
                'customizations.*.text.id' => 'required|string|max:255',
                'customizations.*.text.en' => 'nullable|string|max:255',

                'images' => 'nullable|array',
                'images.*.path' => 'required|string|max:255',

                'packaging_ids' => 'nullable|array',
                'packaging_ids.*' => 'integer|exists:packagings,id',
                'certification_ids' => 'nullable|array',
                'certification_ids.*' => 'integer|exists:certifications,id',
            ]
        );
    }
}
