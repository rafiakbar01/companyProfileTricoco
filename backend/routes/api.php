<?php

use App\Http\Controllers\Api\Admin\DashboardController;
use App\Http\Controllers\Api\Admin\InquiryController as AdminInquiryController;
use App\Http\Controllers\Api\Admin\MediaController;
use App\Http\Controllers\Api\Admin\ResourceController;
use App\Http\Controllers\Api\Admin\SettingController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\Pub\ContentController;
use App\Http\Controllers\Api\Pub\InquiryController;
use Illuminate\Support\Facades\Route;

/* ---------- Publik ---------- */
Route::prefix('public')->group(function () {
    Route::get('settings', [ContentController::class, 'settings']);
    Route::get('banners', [ContentController::class, 'banners']);
    Route::get('categories', [ContentController::class, 'categories']);
    Route::get('products', [ContentController::class, 'products']);
    Route::get('products/{slug}', [ContentController::class, 'product']);
    Route::get('packagings', [ContentController::class, 'packagings']);
    Route::get('certifications', [ContentController::class, 'certifications']);
    Route::get('destinations', [ContentController::class, 'destinations']);
    Route::get('post-categories', [ContentController::class, 'postCategories']);
    Route::get('posts', [ContentController::class, 'posts']);
    Route::get('posts/{slug}', [ContentController::class, 'post']);
    Route::get('albums', [ContentController::class, 'albums']);
    Route::post('inquiries', [InquiryController::class, 'store'])->middleware('throttle:5,1');
});

/* ---------- Auth (1 admin) ---------- */
Route::post('auth/login', [AuthController::class, 'login'])->middleware('throttle:6,1');

/* ---------- Admin ---------- */
Route::middleware('auth:sanctum')->group(function () {
    Route::get('auth/me', [AuthController::class, 'me']);
    Route::post('auth/logout', [AuthController::class, 'logout']);
    Route::post('auth/password', [AuthController::class, 'changePassword']);

    Route::prefix('admin')->group(function () {
        Route::get('dashboard', DashboardController::class);

        Route::get('settings', [SettingController::class, 'index'])->middleware('auth:sanctum');
        Route::put('settings/{key}', [SettingController::class, 'update']);

        Route::post('media', [MediaController::class, 'store']);

        Route::get('inquiries/export', [AdminInquiryController::class, 'export']);
        Route::get('inquiries', [AdminInquiryController::class, 'index']);
        Route::get('inquiries/{inquiry}', [AdminInquiryController::class, 'show']);
        Route::put('inquiries/{inquiry}', [AdminInquiryController::class, 'update']);
        Route::delete('inquiries/{inquiry}', [AdminInquiryController::class, 'destroy']);

        $res = implode('|', array_keys(ResourceController::MAP));
        Route::get('{resource}', [ResourceController::class, 'index'])->where('resource', $res);
        Route::post('{resource}', [ResourceController::class, 'store'])->where('resource', $res);
        Route::get('{resource}/{id}', [ResourceController::class, 'show'])->where(['resource' => $res, 'id' => '[0-9]+']);
        Route::put('{resource}/{id}', [ResourceController::class, 'update'])->where(['resource' => $res, 'id' => '[0-9]+']);
        Route::delete('{resource}/{id}', [ResourceController::class, 'destroy'])->where(['resource' => $res, 'id' => '[0-9]+']);
    });
});
