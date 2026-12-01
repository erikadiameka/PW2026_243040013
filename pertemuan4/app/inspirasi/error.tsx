"use client";

export default function ErrorInspirasi({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <main className="mx-auto min-h-screen w-full max-w-5xl px-5 py-10 sm:px-8">
      <section className="rounded-2xl border border-red-200 bg-white p-6">
        <h1 className="text-xl font-bold">Resep belum bisa dimuat</h1>
        <p className="mt-2 text-sm text-stone-600">{error.message}</p>
        <button
          type="button"
          onClick={() => retry()}
          className="mt-4 rounded-lg bg-stone-900 px-4 py-2 text-sm font-semibold text-white"
        >
          Coba lagi
        </button>
      </section>
    </main>
  );
}
