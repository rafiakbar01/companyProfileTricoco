<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Inquiry;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class InquiryController extends Controller
{
    public function index(Request $request)
    {
        $q = Inquiry::with('product:id,name,slug')->latest('id');

        if ($status = $request->query('status')) {
            $q->where('status', $status);
        }
        if ($s = trim((string) $request->query('q', ''))) {
            $q->where(fn ($w) => $w->where('name', 'like', "%$s%")
                ->orWhere('email', 'like', "%$s%")
                ->orWhere('company', 'like', "%$s%"));
        }

        return $q->paginate(20);
    }

    public function show(Inquiry $inquiry)
    {
        return $inquiry->load('product:id,name,slug');
    }

    public function update(Request $request, Inquiry $inquiry)
    {
        $data = $request->validate([
            'status' => ['sometimes', Rule::in(['new', 'processing', 'done'])],
            'note' => 'nullable|string|max:5000',
        ]);
        $inquiry->update($data);

        return $inquiry->load('product:id,name,slug');
    }

    public function destroy(Inquiry $inquiry)
    {
        $inquiry->delete();

        return response()->noContent();
    }

    public function export()
    {
        $rows = Inquiry::with('product:id,name')->orderBy('id')->get();

        return response()->streamDownload(function () use ($rows) {
            $out = fopen('php://output', 'w');
            fwrite($out, "\xEF\xBB\xBF"); // BOM agar Excel membaca UTF-8
            fputcsv($out, ['ID', 'Tanggal', 'Nama', 'Perusahaan', 'Email', 'Telepon', 'Negara', 'Produk', 'Jumlah', 'Pesan', 'Status', 'Catatan']);
            foreach ($rows as $r) {
                fputcsv($out, [
                    $r->id, $r->created_at, $r->name, $r->company, $r->email, $r->phone, $r->country,
                    $r->product?->name['en'] ?? $r->product?->name['id'] ?? '', $r->quantity, $r->message, $r->status, $r->note,
                ]);
            }
            fclose($out);
        }, 'inquiries-' . date('Ymd') . '.csv', ['Content-Type' => 'text/csv; charset=UTF-8']);
    }
}
