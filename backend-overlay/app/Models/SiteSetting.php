<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SiteSetting extends Model
{
    /** Key pengaturan yang diizinkan beserta isinya (dokumen JSON). */
    public const KEYS = ['general', 'company', 'capacity', 'packaging', 'moq', 'export', 'contact'];

    protected $fillable = ['key', 'value'];

    protected $casts = ['value' => 'array'];

    public static function allKeyed(): array
    {
        $out = array_fill_keys(self::KEYS, null);
        foreach (self::all() as $row) {
            $out[$row->key] = $row->value;
        }
        return $out;
    }

    public static function get(string $key, $default = null)
    {
        return optional(self::where('key', $key)->first())->value ?? $default;
    }
}
