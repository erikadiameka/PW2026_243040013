import Link from "next/link";
import { notFound } from "next/navigation";

type ResepDetail = {
  id: number;
  name: string;
  cuisine: string;
  image: string;
  rating: number;
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  servings: number;
  difficulty: string;
  ingredients: string[];
  instructions: string[];
};

async function ambilResep(id: string): Promise<ResepDetail> {
  const numericId = Number(id);
  if (!Number.isSafeInteger(numericId) || numericId < 1) {
    notFound();
  }

  const response = await fetch(`https://dummyjson.com/recipes/${numericId}`, {
    cache: "no-store",
  });

  if (response.status === 404) {
    notFound();
  }
  if (!response.ok) {
    throw new Error(`Gagal mengambil detail resep (HTTP ${response.status}).`);
  }

  return (await response.json()) as ResepDetail;
}

export default async function HalamanDetailResep({
  params,
}: PageProps<"/inspirasi/[id]">) {
  const { id } = await params;
  const resep = await ambilResep(id);

  return (
    <main className="mx-auto min-h-screen w-full max-w-5xl px-5 py-10 sm:px-8">
      <article className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
        <div className="grid gap-8 p-6 sm:p-8 md:grid-cols-[1fr_1.2fr]">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={resep.image}
              alt={resep.name}
              className="aspect-[4/3] w-full rounded-xl object-cover"
            />
            <p className="mt-3 text-sm font-semibold text-emerald-800">
              {resep.cuisine} · Rating {resep.rating}
            </p>
            <h1 className="mt-2 text-3xl font-black text-stone-900">
              {resep.name}
            </h1>
            <p className="mt-3 text-sm text-stone-600">
              Persiapan {resep.prepTimeMinutes} menit · Memasak{" "}
              {resep.cookTimeMinutes} menit · {resep.servings} porsi ·{" "}
              {resep.difficulty}
            </p>
          </div>

          <div className="space-y-7">
            <section aria-labelledby="judul-bahan">
              <h2 id="judul-bahan" className="text-xl font-bold text-stone-900">
                Bahan-bahan
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-stone-700">
                {resep.ingredients.map((bahan) => (
                  <li key={bahan}>{bahan}</li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="judul-langkah">
              <h2
                id="judul-langkah"
                className="text-xl font-bold text-stone-900"
              >
                Langkah memasak
              </h2>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-stone-700">
                {resep.instructions.map((langkah, index) => (
                  <li key={`${index}-${langkah}`}>{langkah}</li>
                ))}
              </ol>
            </section>
          </div>
        </div>
      </article>

      <Link
        href="/inspirasi"
        className="mt-5 inline-block text-sm font-semibold text-emerald-900 underline underline-offset-4"
      >
        Kembali ke inspirasi resep
      </Link>
    </main>
  );
}
