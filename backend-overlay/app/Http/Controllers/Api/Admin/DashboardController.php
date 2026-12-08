<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\GalleryAlbum;
use App\Models\Inquiry;
use App\Models\Post;
use App\Models\Product;

class DashboardController extends Controller
{
    public function __invoke()
    {
        return [
            'products' => Product::count(),
            'products_published' => Product::published()->count(),
            'posts' => Post::count(),
            'albums' => GalleryAlbum::count(),
            'inquiries_total' => Inquiry::count(),
            'inquiries_new' => Inquiry::where('status', 'new')->count(),
            'inquiries_30d' => Inquiry::where('created_at', '>=', now()->subDays(30))->count(),
            'recent_inquiries' => Inquiry::with('product:id,name')->latest('id')->limit(5)->get(),
        ];
    }
}
