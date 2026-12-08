<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class GalleryItem extends Model
{
    public $timestamps = false;

    protected $fillable = ['gallery_album_id', 'type', 'path', 'caption', 'sort_order'];

    protected $casts = ['caption' => 'array'];
}
