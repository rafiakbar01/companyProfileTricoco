<?php

namespace App\Http\Controllers\Api\Pub;

use App\Http\Controllers\Controller;
use App\Models\Banner;
use App\Models\Certification;
use App\Models\ExportDestination;
use App\Models\GalleryAlbum;
use App\Models\Packaging;
use App\Models\Post;
use App\Models\PostCategory;
use App\Models\Product;
use App\Models\ProductCategory;
use App\Models\SiteSetting;
use Illuminate\Http\Request;

/**
 * Endpoint publik (read-only). Field multi-bahasa dikirim lengkap ({id, en});
 * pemilihan bahasa dilakukan di frontend sehingga pergantian bahasa instan.
 */
class ContentController extends Controller
{
    private const PRODUCT_WITH = ['category', 'specs', 'customizations', 'images', 'packagings', 'certifications'];

    public function settings()
    {
        return SiteSetting::allKeyed();
    }

    public function banners()
    {
        return Banner::where('is_active', true)->orderBy('sort_order')->orderBy('id')->get();
    }

    public function categories()
    {
        return ProductCategory::orderBy('sort_order')->orderBy('id')->get();
    }

    public function products(Request $request)
    {
        $q = Product::published()->with(self::PRODUCT_WITH);

        if ($cat = $request->query('category')) {
            $q->whereHas('category', fn ($w) => $w->where('slug', $cat));
        }
        if ($s = trim((string) $request->query('q', ''))) {
            $q->where('name', 'like', "%{$s}%");
        }
        if ($request->boolean('featured')) {
            $q->where('is_featured', true);
        }
        if ($limit = (int) $request->query('limit')) {
            $q->limit(min($limit, 50));
        }

        return $q->orderBy('sort_order')->orderByDesc('id')->get();
    }

    public function product(string $slug)
    {
        return Product::published()->with(self::PRODUCT_WITH)->where('slug', $slug)->firstOrFail();
    }

    public function packagings()
    {
        return Packaging::orderBy('sort_order')->orderBy('id')->get();
    }

    public function certifications()
    {
        return Certification::orderBy('sort_order')->orderBy('id')->get();
    }

    public function destinations()
    {
        return ExportDestination::orderBy('sort_order')->orderBy('id')->get();
    }

    public function postCategories()
    {
        return PostCategory::orderBy('sort_order')->orderBy('id')->get();
    }

    public function posts(Request $request)
    {
        $q = Post::published()->with('category')
            ->select(['id', 'post_category_id', 'title', 'slug', 'excerpt', 'cover_image', 'status', 'published_at']);

        if ($cat = $request->query('category')) {
            $q->whereHas('category', fn ($w) => $w->where('slug', $cat));
        }
        if ($s = trim((string) $request->query('q', ''))) {
            $q->where('title', 'like', "%{$s}%");
        }

        return $q->orderByDesc('published_at')->orderByDesc('id')->paginate(min((int) $request->query('per_page', 9), 30));
    }

    public function post(string $slug)
    {
        return Post::published()->with('category')->where('slug', $slug)->firstOrFail();
    }

    public function albums()
    {
        return GalleryAlbum::with('items')->orderBy('sort_order')->orderBy('id')->get();
    }
}
