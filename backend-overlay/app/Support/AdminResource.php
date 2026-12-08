<?php

namespace App\Support;

/**
 * Default perilaku model yang dikelola lewat ResourceController (admin CRUD).
 * Setiap model dapat menimpa method di bawah.
 */
trait AdminResource
{
    /** Relasi yang di-load saat list/detail di admin. */
    public static function adminWith(): array
    {
        return [];
    }

    /** Kolom yang dicari saat parameter ?q diberikan. */
    public static function searchable(): array
    {
        return [];
    }

    /** Field sumber untuk membuat slug otomatis. */
    public static function slugSource(): string
    {
        return 'name';
    }

    /** [kolom, arah] urutan default. */
    public static function adminOrder(): array
    {
        return ['sort_order', 'asc'];
    }

    /** Dipanggil setelah model tersimpan, untuk menyinkronkan relasi (repeater, pivot). */
    public function syncRelations(array $data): void
    {
    }
}
