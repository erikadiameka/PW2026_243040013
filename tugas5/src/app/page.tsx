import Link from "next/link";
import {
  createAssignment,
  deleteAssignment,
  getAssignments,
  toggleAssignmentStatus,
  updateAssignment,
} from "./actions";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const assignments = await getAssignments(q);
  const completedCount = assignments.filter((item) => item.isCompleted).length;

  return (
    <main className="max-w-3xl mx-auto p-6 space-y-6">
      <header className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-900">
            TaskFlow — Manajemen Tugas Kuliah
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Erik Adia Meka (243040013) • Kelas E • Next.js + Prisma + Supabase
          </p>
        </div>
        <div className="flex gap-2 text-xs font-medium">
          <span className="bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1 rounded-full">
            Total: {assignments.length}
          </span>
          <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1 rounded-full">
            Selesai: {completedCount}
          </span>
        </div>
      </header>

      {/* FORM CREATE */}
      <form
        action={createAssignment}
        className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-3"
      >
        <h2 className="font-semibold text-sm text-slate-800">
          Tambah Tugas Kuliah Baru
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input
            name="title"
            placeholder="Nama tugas (misal: Laporan Modul 5)..."
            required
            className="sm:col-span-2 border border-slate-300 p-2.5 rounded-lg text-sm"
          />
          <select
            name="priority"
            defaultValue="Sedang"
            className="border border-slate-300 p-2.5 rounded-lg text-sm bg-white"
          >
            <option value="Tinggi">Prioritas: Tinggi</option>
            <option value="Sedang">Prioritas: Sedang</option>
            <option value="Rendah">Prioritas: Rendah</option>
          </select>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            name="course"
            placeholder="Mata kuliah (misal: Praktikum Web)..."
            required
            className="flex-1 border border-slate-300 p-2.5 rounded-lg text-sm"
          />
          <button
            type="submit"
            className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-lg text-sm font-medium cursor-pointer"
          >
            + Tambah Tugas
          </button>
        </div>
      </form>

      {/* FORM SEARCH (PENCARIAN CONTAINS) */}
      <form
        method="GET"
        action="/"
        className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex gap-2"
      >
        <input
          type="text"
          name="q"
          defaultValue={q}
          placeholder="Cari judul tugas atau mata kuliah..."
          className="flex-1 border border-slate-300 px-3 py-2 rounded-lg text-sm"
        />
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium cursor-pointer"
        >
          Cari
        </button>
        {q && (
          <Link
            href="/"
            className="border border-slate-300 px-3 py-2 rounded-lg text-sm text-slate-600 hover:bg-slate-100"
          >
            Reset
          </Link>
        )}
      </form>

      {/* DAFTAR TUGAS (READ, UPDATE, DELETE) */}
      <section className="space-y-3">
        <h2 className="font-semibold text-sm text-slate-700">
          {q
            ? `Hasil Pencarian "${q}" (${assignments.length})`
            : `Daftar Tugas Kuliah (${assignments.length})`}
        </h2>

        {assignments.length === 0 ? (
          <div className="bg-white border border-dashed border-slate-300 rounded-xl p-8 text-center text-sm text-slate-500">
            Tidak ada data tugas yang ditemukan.
          </div>
        ) : (
          assignments.map((item) => (
            <div
              key={item.id}
              className={`bg-white border rounded-xl p-4 shadow-sm space-y-3 ${
                item.isCompleted
                  ? "border-emerald-200 bg-emerald-50/30"
                  : "border-slate-200"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                      item.isCompleted
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {item.isCompleted ? "Selesai" : "Belum Selesai"}
                  </span>
                  <span className="text-xs bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-full border">
                    Prioritas {item.priority}
                  </span>
                </div>
                <span className="text-xs text-slate-400">
                  ID #{item.id} •{" "}
                  {new Date(item.createdAt).toLocaleDateString("id-ID")}
                </span>
              </div>

              {/* FORM UPDATE DETAIL */}
              <form
                action={updateAssignment}
                className="grid grid-cols-1 sm:grid-cols-12 gap-2"
              >
                <input type="hidden" name="id" value={item.id} />
                <input
                  name="title"
                  defaultValue={item.title}
                  className={`sm:col-span-5 border border-slate-300 px-2.5 py-1.5 rounded text-sm font-medium ${
                    item.isCompleted ? "line-through text-slate-400" : ""
                  }`}
                />
                <input
                  name="course"
                  defaultValue={item.course}
                  className="sm:col-span-4 border border-slate-300 px-2.5 py-1.5 rounded text-sm"
                />
                <select
                  name="priority"
                  defaultValue={item.priority}
                  className="sm:col-span-3 border border-slate-300 px-2 py-1.5 rounded text-sm bg-white"
                >
                  <option value="Tinggi">Tinggi</option>
                  <option value="Sedang">Sedang</option>
                  <option value="Rendah">Rendah</option>
                </select>
                <div className="sm:col-span-12 flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-xs font-medium cursor-pointer"
                  >
                    Simpan Perubahan
                  </button>
                </div>
              </form>

              {/* TOMBOL TOGGLE BOOLEAN & DELETE */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                <form action={toggleAssignmentStatus}>
                  <input type="hidden" name="id" value={item.id} />
                  <input
                    type="hidden"
                    name="isCompleted"
                    value={String(item.isCompleted)}
                  />
                  <button
                    type="submit"
                    className="text-xs font-medium text-emerald-700 hover:underline cursor-pointer"
                  >
                    {item.isCompleted
                      ? "↩ Tandai Belum Selesai"
                      : "✓ Tandai Selesai"}
                  </button>
                </form>

                <form action={deleteAssignment}>
                  <input type="hidden" name="id" value={item.id} />
                  <button
                    type="submit"
                    className="text-xs font-medium text-red-600 hover:underline cursor-pointer"
                  >
                    Hapus Tugas
                  </button>
                </form>
              </div>
            </div>
          ))
        )}
      </section>
    </main>
  );
}
