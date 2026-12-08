<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('post_categories', function (Blueprint $t) {
            $t->id();
            $t->json('name');
            $t->string('slug')->unique();
            $t->unsignedInteger('sort_order')->default(0);
            $t->timestamps();
        });

        Schema::create('posts', function (Blueprint $t) {
            $t->id();
            $t->foreignId('post_category_id')->nullable()->constrained('post_categories')->nullOnDelete();
            $t->json('title');
            $t->string('slug')->unique();
            $t->json('excerpt')->nullable();
            $t->json('content')->nullable();
            $t->string('cover_image')->nullable();
            $t->enum('status', ['draft', 'published'])->default('draft');
            $t->timestamp('published_at')->nullable();
            $t->timestamps();
        });

        Schema::create('gallery_albums', function (Blueprint $t) {
            $t->id();
            $t->json('name');
            $t->string('slug')->unique();
            $t->unsignedInteger('sort_order')->default(0);
            $t->timestamps();
        });

        Schema::create('gallery_items', function (Blueprint $t) {
            $t->id();
            $t->foreignId('gallery_album_id')->constrained('gallery_albums')->cascadeOnDelete();
            $t->enum('type', ['image', 'video'])->default('image');
            $t->string('path')->nullable();
            $t->json('caption')->nullable();
            $t->unsignedInteger('sort_order')->default(0);
        });

        Schema::create('inquiries', function (Blueprint $t) {
            $t->id();
            $t->string('name');
            $t->string('company')->nullable();
            $t->string('email');
            $t->string('phone', 50)->nullable();
            $t->string('country')->nullable();
            $t->foreignId('product_id')->nullable()->constrained()->nullOnDelete();
            $t->string('quantity')->nullable();
            $t->text('message');
            $t->enum('status', ['new', 'processing', 'done'])->default('new');
            $t->text('note')->nullable();
            $t->string('ip', 45)->nullable();
            $t->timestamps();
        });
    }

    public function down(): void
    {
        foreach (['inquiries', 'gallery_items', 'gallery_albums', 'posts', 'post_categories'] as $table) {
            Schema::dropIfExists($table);
        }
    }
};
