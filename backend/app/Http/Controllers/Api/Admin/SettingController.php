<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\SiteSetting;
use Illuminate\Http\Request;

class SettingController extends Controller
{
    public function index()
    {
        return SiteSetting::allKeyed();
    }

    public function update(Request $request, string $key)
    {
        abort_unless(in_array($key, SiteSetting::KEYS, true), 404);
        $data = $request->validate(['value' => 'required|array']);

        $row = SiteSetting::updateOrCreate(['key' => $key], ['value' => $data['value']]);

        return $row->value;
    }
}
