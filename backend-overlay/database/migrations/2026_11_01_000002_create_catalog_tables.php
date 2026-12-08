<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('product_categories', function (Blueprint $t) {
            $t->id();
            $t->json('name');
            $t->string('slug')->unique();
            $t->json('description')->nullable();
            $t->unsignedInteger('sort_order')->default(0);
            $t->timestamps();
        });

        Schema::create('products', function (Blueprint $t) {
            $t->id();
            $t->foreignId('product_category_id')->constrained('product_categories')->cascadeOnDelete();
            $t->json('name');
            $t->string('slug')->unique();
            $t->json('origin')->nullable();
            $t->json('summary')->nullable();
            $t->json('description')->nullable();
            $t->decimal('moq_value', 14, 2)->nullable();
            $t->string('moq_unit', 50)->nullable();
            $t->json('moq_note')->nullable();
            $t->decimal('capacity_value', 14, 2)->nullable();
            $t->string('capacity_unit', 50)->nullable();
            $t->string('capacity_period', 50)->nullable();
            $t->json('lead_time')->nullable();
            $t->boolean('is_featured')->default(false);
            $t->boolean('is_dummy')->default(false);
            $t->enum('status', ['draft', 'published'])->default('draft');
            $t->unsignedInteger('sort_order')->default(0);
            $t->json('seo_title')->nullable();
            $t->json('seo_description')->nullable();
            $t->timestamps();
        });

        Schema::create('product_specs', function (Blueprint $t) {
            $t->id();
            $t->foreignId('product_id')->constrained()->cascadeOnDelete();
            $t->json('parameter');
            $t->string('value');
            $t->string('unit', 50)->nullable();
            $t->unsignedInteger('sort_order')->default(0);
        });

        Schema::create('product_customizations', function (Blueprint $t) {
            $t->id();
            $t->foreignId('product_id')->constrained()->cascadeOnDelete();
            $t->json('text');
            $t->unsignedInteger('sort_order')->default(0);
        });

        Schema::create('product_images', function (Blueprint $t) {
            $t->id();
            $t->foreignId('product_id')->constrained()->cascadeOnDelete();
            $t->string('path');
            $t->boolean('is_primary')->default(false);
            $t->unsignedInteger('sort_order')->default(0);
        });

        Schema::create('packagings', function (Blueprint $t) {
            $t->id();
            $t->json('name');
            $t->json('material')->nullable();
            $t->string('size')->nullable();
            $t->string('dimension')->nullable();
            $t->json('description')->nullable();
            $t->string('image')->nullable();
            $t->unsignedInteger('sort_order')->default(0);
            $t->timestamps();
        });

        Schema::create('certifications', function (Blueprint $t) {
            $t->id();
            $t->string('name');
            $t->string('issuer')->nullable();
            $t->string('number')->nullable();
            $t->date('valid_until')->nullable();
            $t->string('file')->nullable();
            $t->string('logo')->nullable();
            $t->unsignedInteger('sort_order')->default(0);
            $t->timestamps();
        });

        Schema::create('product_packaging', function (Blueprint $t) {
            $t->foreignId('product_id')->constrained()->cascadeOnDelete();
            $t->foreignId('packaging_id')->constrained()->cascadeOnDelete();
            $t->primary(['product_id', 'packaging_id']);
        });

        Schema::create('product_certification', function (Blueprint $t) {
            $t->foreignId('product_id')->constrained()->cascadeOnDelete();
            $t->foreignId('certification_id')->constrained()->cascadeOnDelete();
            $t->primary(['product_id', 'certification_id']);
        });

        Schema::create('export_destinations', function (Blueprint $t) {
            $t->id();
            $t->json('country');
            $t->string('port')->nullable();
            $t->string('incoterms')->nullable();
            $t->json('notes')->nullable();
            $t->unsignedInteger('sort_order')->default(0);
            $t->timestamps();
        });
    }

    public function down(): void
    {
        foreach ([
            'export_destinations', 'product_certification', 'product_packaging', 'certifications',
            'packagings', 'product_images', 'product_customizations', 'product_specs',
            'products', 'product_categories',
        ] as $table) {
            Schema::dropIfExists($table);
        }
    }
};
