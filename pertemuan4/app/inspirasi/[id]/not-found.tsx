import Link from "next/link";

export default function ResepTidakDitemukan() {
  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-16 sm:px-8">
      <section className="rounded-2xl border border-stone-200 bg-white p-8 text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-emerald-800">
          Resep tidak ditemukan
        </p>
        <h1 className="mt-2 text-2xl font-bold text-stone-900">
          ID resep tidak valid
        </h1>
        <p className="mt-2 text-sm text-stone-600">
          Periksa kembali alamat atau pilih resep dari daftar inspirasi.
        </p>
        <Link
          href="/inspirasi"
          className="mt-5 inline-block rounded-xl bg-stone-900 px-4 py-2.5 text-sm font-semibold text-white"
        >
          Lihat daftar resep
        </Link>
      </section>
    </main>
  );
}
