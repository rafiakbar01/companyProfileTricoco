<?php

namespace App\Models;

use App\Support\AdminResource;
use App\Support\Rules;
use Illuminate\Database\Eloquent\Model;

class ExportDestination extends Model
{
    use AdminResource;

    protected $fillable = ['country', 'port', 'incoterms', 'notes', 'sort_order'];

    protected $casts = ['country' => 'array', 'notes' => 'array'];

    public static function searchable(): array
    {
        return ['country', 'port'];
    }

    public static function rules(?int $id = null): array
    {
        return array_merge(Rules::bi('country', true, 255), Rules::bi('notes', false, 500), [
            'port' => 'nullable|string|max:255',
            'incoterms' => 'nullable|string|max:255',
            'sort_order' => 'sometimes|integer|min:0',
        ]);
    }
}
