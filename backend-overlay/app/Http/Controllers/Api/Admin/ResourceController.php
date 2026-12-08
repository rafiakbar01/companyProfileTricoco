<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Banner;
use App\Models\Certification;
use App\Models\ExportDestination;
use App\Models\GalleryAlbum;
use App\Models\Packaging;
use App\Models\Post;
use App\Models\PostCategory;
use App\Models\Product;
use App\Models\ProductCategory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

/**
 * CRUD admin generik. Setiap resource dipetakan ke model yang memakai trait AdminResource
 * (rules, relasi, pencarian, sinkronisasi repeater ada di model).
 */
class ResourceController extends Controller
{
    public const MAP = [
        'categories' => ProductCategory::class,
        'products' => Product::class,
        'packagings' => Packaging::class,
        'certifications' => Certification::class,
        'destinations' => ExportDestination::class,
        'banners' => Banner::class,
        'post-categories' => PostCategory::class,
        'posts' => Post::class,
        'albums' => GalleryAlbum::class,
    ];

    private function cls(string $resource): string
    {
        abort_unless(isset(self::MAP[$resource]), 404);

        return self::MAP[$resource];
    }

    public function index(Request $request, string $resource)
    {
        $cls = $this->cls($resource);
        $fillable = (new $cls)->getFillable();
        $query = $cls::query()->with($cls::adminWith());

        $search = trim((string) $request->query('q', ''));
        if ($search !== '' && $cls::searchable()) {
            $query->where(function ($w) use ($cls, $search) {
                foreach ($cls::searchable() as $col) {
                    $w->orWhere($col, 'like', "%{$search}%");
                }
            });
        }

        foreach ((array) $request->query('filter', []) as $col => $val) {
            if (in_array($col, $fillable, true) && is_scalar($val) && $val !== '') {
                $query->where($col, $val);
            }
        }

        [$col, $dir] = $cls::adminOrder();

        return $query->orderBy($col, $dir)->orderBy('id')
            ->paginate(min((int) $request->query('per_page', 100), 200));
    }

    public function show(string $resource, int $id)
    {
        $cls = $this->cls($resource);

        return $cls::with($cls::adminWith())->findOrFail($id);
    }

    public function store(Request $request, string $resource)
    {
        $cls = $this->cls($resource);
        $model = DB::transaction(fn () => $this->persist($request, $cls, new $cls));

        return response()->json($model->fresh($cls::adminWith()), 201);
    }

    public function update(Request $request, string $resource, int $id)
    {
        $cls = $this->cls($resource);
        $model = $cls::findOrFail($id);
        DB::transaction(fn () => $this->persist($request, $cls, $model));

        return $model->fresh($cls::adminWith());
    }

    public function destroy(string $resource, int $id)
    {
        $cls = $this->cls($resource);
        $cls::findOrFail($id)->delete();

        return response()->noContent();
    }

    private function persist(Request $request, string $cls, Model $model): Model
    {
        $data = $request->validate($cls::rules($model->exists ? $model->getKey() : null));
        $fillable = $model->getFillable();
        $attrs = Arr::only($data, $fillable);

        if (in_array('slug', $fillable, true) && empty($attrs['slug'])) {
            unset($attrs['slug']);
            if (!$model->exists || empty($model->slug)) {
                $attrs['slug'] = $this->uniqueSlug($cls, (array) ($data[$cls::slugSource()] ?? []));
            }
        }

        $model->fill($attrs)->save();
        $model->syncRelations($data);

        return $model;
    }

    private function uniqueSlug(string $cls, array $source): string
    {
        $base = Str::slug((string) ($source['en'] ?? $source['id'] ?? '')) ?: 'item';
        $slug = $base;
        $i = 2;
        while ($cls::where('slug', $slug)->exists()) {
            $slug = $base . '-' . $i++;
        }

        return $slug;
    }
}
