<?php

namespace App\Http\Controllers\Api\Pub;

use App\Http\Controllers\Controller;
use App\Models\Inquiry;
use App\Models\Product;
use App\Models\SiteSetting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class InquiryController extends Controller
{
    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:150',
            'company' => 'nullable|string|max:150',
            'email' => 'required|email|max:150',
            'phone' => 'nullable|string|max:50',
            'country' => 'nullable|string|max:100',
            'product_id' => 'nullable|exists:products,id',
            'quantity' => 'nullable|string|max:100',
            'message' => 'required|string|max:5000',
            'website' => 'nullable|string', // honeypot
        ]);

        // Honeypot terisi = bot. Pura-pura sukses agar bot tidak mencoba lagi.
        if (!empty($data['website'])) {
            return response()->json(['ok' => true], 201);
        }
        unset($data['website']);

        $inquiry = Inquiry::create($data + ['ip' => $request->ip()]);
        $this->notify($inquiry);

        return response()->json(['ok' => true], 201);
    }

    private function notify(Inquiry $inquiry): void
    {
        try {
            $contact = SiteSetting::get('contact', []);
            $to = $contact['notify_email'] ?? null ?: ($contact['email'] ?? null) ?: config('mail.from.address');
            if (!$to) {
                return;
            }
            $product = $inquiry->product_id ? Product::find($inquiry->product_id) : null;
            $productName = $product ? ($product->name['en'] ?? $product->name['id'] ?? '-') : '-';

            $siteName = SiteSetting::get('general', [])['site_name'] ?? 'Tricoco';

            $body = "Inquiry baru dari website {$siteName}\n\n"
                . "Nama       : {$inquiry->name}\n"
                . "Perusahaan : {$inquiry->company}\n"
                . "Email      : {$inquiry->email}\n"
                . "Telepon    : {$inquiry->phone}\n"
                . "Negara     : {$inquiry->country}\n"
                . "Produk     : {$productName}\n"
                . "Jumlah     : {$inquiry->quantity}\n\n"
                . "Pesan:\n{$inquiry->message}\n";

            Mail::raw($body, fn ($m) => $m->to($to)->replyTo($inquiry->email, $inquiry->name)
                ->subject('[Inquiry] ' . $inquiry->name));
        } catch (\Throwable $e) {
            Log::warning('Gagal mengirim notifikasi inquiry: ' . $e->getMessage());
        }
    }
}
