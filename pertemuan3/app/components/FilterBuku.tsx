'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { Buku } from '@/app/data/buku';

const kategoriList = ['Semua', 'Pemrograman', 'Web', 'UI/UX', 'Sistem', 'Umum'] as const;

export default function FilterBuku({ daftarBuku }: { daftarBuku: Buku[] }) {
  const [kategori, setKategori] = useState<(typeof kategoriList)[number]>('Semua');
  const bukuTampil =
    kategori === 'Semua'
      ? daftarBuku
      : daftarBuku.filter((buku) => buku.kategori === kategori);

  return (
    <div>
      <div className="mt-5 flex flex-wrap gap-2">
        {kategoriList.map((item) => (
          <button
            type="button"
            key={item}
            onClick={() => setKategori(item)}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
              kategori === item
                ? 'bg-slate-900 text-white'
                : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-400'
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {bukuTampil.map((buku) => (
          <div key={buku.id} className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition hover:border-slate-400">
            <div>
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-100 text-2xl">{buku.ikon}</span>
                <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                  buku.status === 'Tersedia'
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-amber-100 text-amber-800'
                }`}>
                  {buku.status}
                </span>
              </div>
              <h2 className="mt-4 text-lg font-semibold text-slate-900">{buku.judul}</h2>
              <p className="mt-0.5 text-xs text-slate-500">{buku.penulis} ({buku.tahun})</p>
              <p className="mt-2 line-clamp-2 text-sm text-slate-600">{buku.ringkasan}</p>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
              <span className="text-xs font-medium text-slate-500">{buku.kategori}</span>
              <Link href={`/buku/${buku.id}`} className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800">
                Lihat Detail
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
