<?php

namespace App\Models;

use App\Support\AdminResource;
use App\Support\Rules;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Validation\Rule;

class Post extends Model
{
    use AdminResource;

    protected $fillable = ['post_category_id', 'title', 'slug', 'excerpt', 'content', 'cover_image', 'status', 'published_at'];

    protected $casts = [
        'title' => 'array', 'excerpt' => 'array', 'content' => 'array', 'published_at' => 'datetime',
    ];

    protected static function booted(): void
    {
        static::saving(function (Post $post) {
            if ($post->status === 'published' && !$post->published_at) {
                $post->published_at = now();
            }
        });
    }

    public static function adminWith(): array
    {
        return ['category'];
    }

    public static function searchable(): array
    {
        return ['title'];
    }

    public static function slugSource(): string
    {
        return 'title';
    }

    public static function adminOrder(): array
    {
        return ['id', 'desc'];
    }

    public function scopePublished($q)
    {
        return $q->where('status', 'published')
            ->where(fn ($w) => $w->whereNull('published_at')->orWhere('published_at', '<=', now()));
    }

    public function category()
    {
        return $this->belongsTo(PostCategory::class, 'post_category_id');
    }

    public static function rules(?int $id = null): array
    {
        return array_merge(
            Rules::bi('title', true, 255), Rules::bi('excerpt', false, 500), Rules::bi('content', true),
            [
                'post_category_id' => 'nullable|exists:post_categories,id',
                'slug' => ['nullable', 'alpha_dash', Rule::unique('posts', 'slug')->ignore($id)],
                'cover_image' => 'nullable|string|max:255',
                'status' => ['required', Rule::in(['draft', 'published'])],
                'published_at' => 'nullable|date',
            ]
        );
    }
}
