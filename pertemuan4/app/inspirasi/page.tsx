import { Suspense } from "react";
import Link from "next/link";

type Resep = {
  id: number;
  name: string;
  cuisine: string;
  rating: number;
  prepTimeMinutes: number;
  difficulty: string;
};

type ResepResponse = {
  recipes: Resep[];
};

async function DaftarResep() {
  const res = await fetch("https://dummyjson.com/recipes?limit=10", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Gagal mengambil data resep");
  }

  const hasil = (await res.json()) as ResepResponse;
  const daftarResep = hasil.recipes;

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {daftarResep.map((resep) => (
        <article
          key={resep.id}
          className="rounded-xl border border-stone-200 bg-white p-4 shadow-sm"
        >
          <Link href={`/inspirasi/${resep.id}`} className="group block">
            <div className="flex items-center justify-between text-xs font-semibold text-stone-500">
              <span>{resep.cuisine}</span>
              <span>Rating: {resep.rating}</span>
            </div>
            <h2 className="mt-1 text-base font-bold text-stone-900 group-hover:text-emerald-800">
              {resep.name}
            </h2>
            <p className="mt-2 text-xs text-stone-600">
              Persiapan: {resep.prepTimeMinutes} menit | Level: {resep.difficulty}
            </p>
            <span className="mt-3 inline-block text-xs font-bold text-emerald-800 underline underline-offset-4">
              Lihat bahan dan langkah
            </span>
          </Link>
        </article>
      ))}
    </div>
  );
}

export default function HalamanInspirasi() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-5xl px-5 py-10 sm:px-8">
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-800">
              Dapur Jelajah
            </p>
            <h1 className="mt-2 text-3xl font-black text-stone-900">
              Inspirasi Resep
            </h1>
            <p className="mt-1 text-sm text-stone-600">
              Data resep diambil langsung dari DummyJSON.
            </p>
          </div>
          <Link
            href="/"
            className="text-sm font-semibold text-emerald-900 underline underline-offset-4"
          >
            Kembali ke Katalog Kuliner
          </Link>
        </div>

        <Suspense
          fallback={
            <p className="rounded-xl border border-stone-200 bg-white p-5 text-sm text-stone-600">
              Memuat resep...
            </p>
          }
        >
          <DaftarResep />
        </Suspense>
      </section>
    </main>
  );
}
