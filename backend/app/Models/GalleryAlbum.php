<?php

namespace App\Models;

use App\Support\AdminResource;
use App\Support\Rules;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Validation\Rule;

class GalleryAlbum extends Model
{
    use AdminResource;

    protected $fillable = ['name', 'slug', 'sort_order'];

    protected $casts = ['name' => 'array'];

    public static function adminWith(): array
    {
        return ['items'];
    }

    public static function searchable(): array
    {
        return ['name'];
    }

    public function items()
    {
        return $this->hasMany(GalleryItem::class)->orderBy('sort_order');
    }

    public function syncRelations(array $d): void
    {
        if (!array_key_exists('items', $d)) {
            return;
        }
        $this->items()->delete();
        foreach (($d['items'] ?? []) as $i => $it) {
            $this->items()->create([
                'type' => $it['type'] ?? 'image',
                'path' => $it['path'] ?? null,
                'caption' => $it['caption'] ?? null,
                'sort_order' => $i,
            ]);
        }
    }

    public static function rules(?int $id = null): array
    {
        return array_merge(Rules::bi('name', true, 255), [
            'slug' => ['nullable', 'alpha_dash', Rule::unique('gallery_albums', 'slug')->ignore($id)],
            'sort_order' => 'sometimes|integer|min:0',
            'items' => 'nullable|array',
            'items.*.type' => ['required', Rule::in(['image', 'video'])],
            'items.*.path' => 'nullable|string|max:500',
            'items.*.caption' => 'nullable|array',
            'items.*.caption.id' => 'nullable|string|max:255',
            'items.*.caption.en' => 'nullable|string|max:255',
        ]);
    }
}
