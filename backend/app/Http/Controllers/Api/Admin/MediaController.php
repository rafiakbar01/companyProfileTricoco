<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class MediaController extends Controller
{
    /** Unggah gambar/PDF ke storage publik, mengembalikan path relatif (mis. /storage/uploads/2026/11/x.webp). */
    public function store(Request $request)
    {
        $request->validate([
            'file' => 'required|file|mimes:jpg,jpeg,png,webp,gif,pdf|max:5120',
        ]);

        $stored = $request->file('file')->store('uploads/' . date('Y/m'), 'public');

        return response()->json(['path' => '/storage/' . $stored], 201);
    }
}
