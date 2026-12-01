"use client";

export default function ErrorPage({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-16 sm:px-8">
      <section className="rounded-2xl border border-red-200 bg-white p-8">
        <p className="text-sm font-bold uppercase tracking-widest text-red-700">
          Terjadi kendala
        </p>
        <h1 className="mt-2 text-2xl font-bold">Halaman gagal dimuat</h1>
        <p className="mt-2 text-sm text-stone-600">{error.message}</p>
        <button
          type="button"
          onClick={() => retry()}
          className="mt-5 rounded-xl bg-stone-900 px-4 py-2.5 text-sm font-semibold text-white"
        >
          Coba lagi
        </button>
      </section>
    </main>
  );
}
