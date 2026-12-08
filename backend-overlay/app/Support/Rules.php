<?php

namespace App\Support;

class Rules
{
    /**
     * Aturan validasi untuk field dua bahasa: {"id": "...", "en": "..."}.
     * Bahasa Indonesia (default) wajib bila $required, bahasa Inggris opsional (fallback ke ID di frontend).
     */
    public static function bi(string $field, bool $required = false, int $max = 65535): array
    {
        return [
            $field => ($required ? 'required' : 'nullable') . '|array',
            "$field.id" => ($required ? 'required' : 'nullable') . "|string|max:$max",
            "$field.en" => "nullable|string|max:$max",
        ];
    }
}
