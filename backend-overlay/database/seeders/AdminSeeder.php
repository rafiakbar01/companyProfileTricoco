<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

/** Membuat satu-satunya akun admin. Atur ADMIN_EMAIL / ADMIN_PASSWORD di .env sebelum seeding. */
class AdminSeeder extends Seeder
{
    public function run(): void
    {
        $email = env('ADMIN_EMAIL', 'admin@briket.test');

        User::updateOrCreate(
            ['email' => $email],
            ['name' => 'Admin', 'password' => env('ADMIN_PASSWORD', 'password123')]
        );

        $this->command?->info("Admin: {$email} (ganti password setelah login pertama)");
    }
}
