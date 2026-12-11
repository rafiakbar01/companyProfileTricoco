<?php

namespace Tests\Feature;

use App\Models\Inquiry;
use App\Models\Post;
use App\Models\PostCategory;
use App\Models\Product;
use App\Models\ProductCategory;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class SecurityTest extends TestCase
{
    use RefreshDatabase;

    private function createAdmin(string $password = 'StrongPass!123'): User
    {
        return User::create([
            'name' => 'Admin',
            'email' => 'admin@briket.test',
            'password' => Hash::make($password),
        ]);
    }

    /* ------------------------------------------------------------------
     | 1. Broken Access Control (OWASP A01) — Endpoint Privat & Admin
     * ------------------------------------------------------------------ */

    public function test_unauthenticated_requests_to_protected_endpoints_are_rejected(): void
    {
        $protected = [
            ['GET', '/api/auth/me'],
            ['POST', '/api/auth/logout'],
            ['POST', '/api/auth/password'],
            ['GET', '/api/admin/dashboard'],
            ['GET', '/api/admin/settings'],
            ['PUT', '/api/admin/settings/general'],
            ['POST', '/api/admin/media'],
            ['GET', '/api/admin/inquiries'],
            ['GET', '/api/admin/inquiries/export'],
            ['GET', '/api/admin/products'],
            ['POST', '/api/admin/products'],
            ['PUT', '/api/admin/products/1'],
            ['DELETE', '/api/admin/products/1'],
        ];

        foreach ($protected as [$method, $uri]) {
            $this->json($method, $uri)->assertStatus(401);
        }
    }

    public function test_invalid_bearer_token_is_rejected(): void
    {
        $this->withHeader('Authorization', 'Bearer invalid-token-12345')
            ->getJson('/api/admin/dashboard')
            ->assertStatus(401);
    }

    /* ------------------------------------------------------------------
     | 2. Authentication, Brute-Force & Session Lifecycle
     * ------------------------------------------------------------------ */

    public function test_login_fails_with_wrong_password_and_does_not_leak_sensitive_fields(): void
    {
        $this->createAdmin('CorrectPass!123');

        $this->postJson('/api/auth/login', [
            'email' => 'admin@briket.test',
            'password' => 'WrongPassword!',
        ])->assertStatus(422)
            ->assertJsonMissingPath('token');
    }

    public function test_login_response_does_not_expose_password_or_remember_token(): void
    {
        $this->createAdmin('CorrectPass!123');

        $res = $this->postJson('/api/auth/login', [
            'email' => 'admin@briket.test',
            'password' => 'CorrectPass!123',
        ])->assertStatus(200);

        $res->assertJsonMissingPath('user.password');
        $res->assertJsonMissingPath('user.remember_token');
    }

    public function test_login_is_rate_limited_against_brute_force(): void
    {
        $this->createAdmin('CorrectPass!123');

        // Route memiliki middleware throttle:6,1 (gunakan IP unik agar terisolasi dari test lain)
        for ($i = 0; $i < 6; $i++) {
            $this->withServerVariables(['REMOTE_ADDR' => '10.0.0.10'])
                ->postJson('/api/auth/login', [
                    'email' => 'admin@briket.test',
                    'password' => 'WrongPassword!',
                ])->assertStatus(422);
        }

        $this->withServerVariables(['REMOTE_ADDR' => '10.0.0.10'])
            ->postJson('/api/auth/login', [
                'email' => 'admin@briket.test',
                'password' => 'WrongPassword!',
            ])->assertStatus(429);
    }

    public function test_new_login_revokes_previous_session_token(): void
    {
        $this->createAdmin('CorrectPass!123');

        $firstToken = $this->postJson('/api/auth/login', [
            'email' => 'admin@briket.test',
            'password' => 'CorrectPass!123',
        ])->assertStatus(200)->json('token');

        $secondToken = $this->postJson('/api/auth/login', [
            'email' => 'admin@briket.test',
            'password' => 'CorrectPass!123',
        ])->assertStatus(200)->json('token');

        $this->assertNotSame($firstToken, $secondToken);

        // Reset guard cache agar Sanctum memverifikasi token dari DB
        $this->app['auth']->forgetGuards();

        $this->withHeader('Authorization', 'Bearer ' . $firstToken)
            ->getJson('/api/auth/me')
            ->assertStatus(401);

        $this->app['auth']->forgetGuards();

        $this->withHeader('Authorization', 'Bearer ' . $secondToken)
            ->getJson('/api/auth/me')
            ->assertStatus(200);
    }

    public function test_logout_revokes_active_token(): void
    {
        $this->createAdmin('CorrectPass!123');

        $token = $this->postJson('/api/auth/login', [
            'email' => 'admin@briket.test',
            'password' => 'CorrectPass!123',
        ])->assertStatus(200)->json('token');

        $this->withHeader('Authorization', 'Bearer ' . $token)
            ->postJson('/api/auth/logout')
            ->assertStatus(204);

        $this->app['auth']->forgetGuards();

        $this->withHeader('Authorization', 'Bearer ' . $token)
            ->getJson('/api/auth/me')
            ->assertStatus(401);
    }

    public function test_change_password_validates_current_password_and_strength(): void
    {
        $admin = $this->createAdmin('OldStrongPass!123');
        $token = $admin->createToken('admin')->plainTextToken;

        // Password saat ini salah -> 422
        $this->withHeader('Authorization', 'Bearer ' . $token)
            ->postJson('/api/auth/password', [
                'current_password' => 'WrongCurrent!',
                'password' => 'NewStrongPass!123',
                'password_confirmation' => 'NewStrongPass!123',
            ])->assertStatus(422);

        // Password baru terlalu pendek (< 8 karakter) -> 422
        $this->withHeader('Authorization', 'Bearer ' . $token)
            ->postJson('/api/auth/password', [
                'current_password' => 'OldStrongPass!123',
                'password' => 'short',
                'password_confirmation' => 'short',
            ])->assertStatus(422);
    }

    /* ------------------------------------------------------------------
     | 3. Data Exposure & Draft Content Isolation
     * ------------------------------------------------------------------ */

    public function test_public_endpoints_do_not_leak_draft_or_scheduled_content(): void
    {
        $cat = ProductCategory::create([
            'name' => ['id' => 'Briket', 'en' => 'Briquette'],
            'slug' => 'briquette',
        ]);

        Product::create([
            'product_category_id' => $cat->id,
            'name' => ['id' => 'Produk Publik', 'en' => 'Public Product'],
            'slug' => 'public-product',
            'status' => 'published',
        ]);

        Product::create([
            'product_category_id' => $cat->id,
            'name' => ['id' => 'Produk Rahasia', 'en' => 'Draft Secret Product'],
            'slug' => 'draft-secret-product',
            'status' => 'draft',
        ]);

        $this->getJson('/api/public/products')
            ->assertStatus(200)
            ->assertJsonCount(1)
            ->assertJsonMissing(['slug' => 'draft-secret-product']);

        $this->getJson('/api/public/products/draft-secret-product')
            ->assertStatus(404);

        $postCat = PostCategory::create([
            'name' => ['id' => 'Berita', 'en' => 'News'],
            'slug' => 'news',
        ]);

        Post::create([
            'post_category_id' => $postCat->id,
            'title' => ['id' => 'Artikel Draft', 'en' => 'Draft Article'],
            'slug' => 'draft-article',
            'status' => 'draft',
        ]);

        Post::create([
            'post_category_id' => $postCat->id,
            'title' => ['id' => 'Artikel Masa Depan', 'en' => 'Future Article'],
            'slug' => 'future-article',
            'status' => 'published',
            'published_at' => now()->addDays(7),
        ]);

        $this->getJson('/api/public/posts')
            ->assertStatus(200)
            ->assertJsonCount(0, 'data');

        $this->getJson('/api/public/posts/draft-article')->assertStatus(404);
        $this->getJson('/api/public/posts/future-article')->assertStatus(404);
    }

    /* ------------------------------------------------------------------
     | 4. Injection, Traversal & Allowlist Enforcement (OWASP A03)
     * ------------------------------------------------------------------ */

    public function test_sql_injection_and_path_traversal_vectors_are_handled_safely(): void
    {
        $sqli = "' OR '1'='1";

        $this->getJson('/api/public/products?q=' . urlencode($sqli))->assertStatus(200);
        $this->getJson('/api/public/posts?q=' . urlencode($sqli))->assertStatus(200);
        $this->getJson('/api/public/products/../../../../etc/passwd')->assertStatus(404);

        $admin = $this->createAdmin();
        $token = $admin->createToken('admin')->plainTextToken;

        // Filter dengan kolom tidak dikenal / berbahaya tidak boleh error 500
        $this->withHeader('Authorization', 'Bearer ' . $token)
            ->getJson('/api/admin/products?q=' . urlencode($sqli) . '&filter[nonexistent_col]=1&filter[password]=x')
            ->assertStatus(200);
    }

    public function test_admin_resource_and_settings_allowlists_block_arbitrary_targets(): void
    {
        $admin = $this->createAdmin();
        $token = $admin->createToken('admin')->plainTextToken;

        // Resource yang tidak ada di ResourceController::MAP (mis. users) harus 404
        $this->withHeader('Authorization', 'Bearer ' . $token)
            ->getJson('/api/admin/users')
            ->assertStatus(404);

        // Key setting yang tidak ada di SiteSetting::KEYS harus 404
        $this->withHeader('Authorization', 'Bearer ' . $token)
            ->putJson('/api/admin/settings/arbitrary_key', ['value' => ['evil' => true]])
            ->assertStatus(404);

        // ID non-numerik harus 404
        $this->withHeader('Authorization', 'Bearer ' . $token)
            ->getJson('/api/admin/products/not-a-number')
            ->assertStatus(404);
    }

    /* ------------------------------------------------------------------
     | 5. Public Inquiry Anti-Spam, Validation & Rate Limiting
     * ------------------------------------------------------------------ */

    public function test_inquiry_honeypot_silently_drops_bot_submissions(): void
    {
        $this->postJson('/api/public/inquiries', [
            'name' => 'Spam Bot',
            'email' => 'bot@spam.test',
            'message' => 'Buy crypto now',
            'website' => 'https://spam.example.com',
        ])->assertStatus(201)
            ->assertJson(['ok' => true]);

        $this->assertDatabaseCount('inquiries', 0);
    }

    public function test_inquiry_validates_product_id_and_is_rate_limited(): void
    {
        $this->withServerVariables(['REMOTE_ADDR' => '10.0.0.21'])
            ->postJson('/api/public/inquiries', [
                'name' => 'Buyer',
                'email' => 'buyer@example.com',
                'product_id' => 999999,
                'message' => 'Need quote',
            ])->assertStatus(422);

        // Route memiliki middleware throttle:5,1 (gunakan IP unik agar terisolasi dari test lain)
        for ($i = 0; $i < 5; $i++) {
            $this->withServerVariables(['REMOTE_ADDR' => '10.0.0.20'])
                ->postJson('/api/public/inquiries', [
                    'name' => 'Buyer ' . $i,
                    'email' => "buyer{$i}@example.com",
                    'message' => 'Need quote for coconut charcoal.',
                ])->assertStatus(201);
        }

        $this->withServerVariables(['REMOTE_ADDR' => '10.0.0.20'])
            ->postJson('/api/public/inquiries', [
                'name' => 'Buyer 6',
                'email' => 'buyer6@example.com',
                'message' => 'Spamming endpoint',
            ])->assertStatus(429);

        $this->assertSame(5, Inquiry::count());
    }

    /* ------------------------------------------------------------------
     | 6. File Upload Security (OWASP A04 / A05)
     * ------------------------------------------------------------------ */

    public function test_media_upload_rejects_dangerous_file_types_and_oversized_files(): void
    {
        Storage::fake('public');
        $admin = $this->createAdmin();
        $token = $admin->createToken('admin')->plainTextToken;

        $dangerousFiles = [
            UploadedFile::fake()->create('shell.php', 10, 'application/x-php'),
            UploadedFile::fake()->create('xss.svg', 10, 'image/svg+xml'),
            UploadedFile::fake()->create('payload.html', 10, 'text/html'),
            UploadedFile::fake()->create('script.js', 10, 'application/javascript'),
        ];

        foreach ($dangerousFiles as $file) {
            $this->withHeader('Authorization', 'Bearer ' . $token)
                ->post('/api/admin/media', ['file' => $file], ['Accept' => 'application/json'])
                ->assertStatus(422);
        }

        // Melebihi batas max:5120 KB
        $oversized = UploadedFile::fake()->create('huge.pdf', 6000, 'application/pdf');
        $this->withHeader('Authorization', 'Bearer ' . $token)
            ->post('/api/admin/media', ['file' => $oversized], ['Accept' => 'application/json'])
            ->assertStatus(422);
    }

    public function test_media_upload_accepts_valid_image_with_randomized_path(): void
    {
        Storage::fake('public');
        $admin = $this->createAdmin();
        $token = $admin->createToken('admin')->plainTextToken;

        $image = UploadedFile::fake()->image('../../evil_name.jpg', 100, 100);

        $res = $this->withHeader('Authorization', 'Bearer ' . $token)
            ->post('/api/admin/media', ['file' => $image], ['Accept' => 'application/json'])
            ->assertStatus(201);

        $path = $res->json('path');
        $this->assertStringStartsWith('/storage/uploads/', $path);
        $this->assertStringNotContainsString('..', $path);
        $this->assertStringNotContainsString('evil_name', $path);
    }
}
