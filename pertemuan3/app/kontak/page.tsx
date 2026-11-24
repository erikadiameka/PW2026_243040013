export default function KontakPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Kontak Pustakawan</h1>
        <p className="mt-2 text-slate-600">Hubungi pustakawan untuk informasi peminjaman dan koleksi buku.</p>
      </div>
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="font-semibold text-slate-900">Jam Layanan</h2>
        <ul className="mt-3 space-y-2 text-sm text-slate-600">
          <li>Senin - Jumat: 08.00 - 17.00 WIB</li>
          <li>Sabtu: 09.00 - 14.00 WIB</li>
          <li>Minggu &amp; Hari Libur: Tutup</li>
        </ul>
        <p className="mt-5 text-sm text-slate-600">Email: <strong className="text-slate-900">pustakawan@unpas.ac.id</strong></p>
        <p className="mt-1 text-sm text-slate-600">Telepon: <strong className="text-slate-900">(022) 201-9433</strong></p>
      </div>
    </div>
  );
}
