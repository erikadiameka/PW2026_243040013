"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import type { Menu } from "@/lib/menu-store";

const kategoriMenu = ["Semua", "Makanan", "Minuman", "Camilan"];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isMenu(value: unknown): value is Menu {
  if (!isRecord(value)) return false;
  return (
    typeof value.id === "number" &&
    typeof value.nama === "string" &&
    typeof value.kategori === "string" &&
    typeof value.harga === "number" &&
    typeof value.deskripsi === "string" &&
    typeof value.tersedia === "boolean"
  );
}

async function getApiData<T>(
  response: Response,
  isExpected: (value: unknown) => value is T,
): Promise<T> {
  const body: unknown = await response.json();
  if (!response.ok) {
    const message =
      isRecord(body) && typeof body.error === "string"
        ? body.error
        : "Permintaan gagal. Silakan coba lagi.";
    throw new Error(message);
  }
  if (!isRecord(body) || !isExpected(body.data)) {
    throw new Error("Respons API tidak sesuai format.");
  }
  return body.data;
}

function formatRupiah(harga: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(harga);
}

export default function MenuManager() {
  const [menu, setMenu] = useState<Menu[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [editingPriceId, setEditingPriceId] = useState<number | null>(null);
  const [priceInput, setPriceInput] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [kategori, setKategori] = useState("Semua");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    let active = true;

    async function loadMenu() {
      try {
        const response = await fetch("/api/menu");
        const data = await getApiData(
          response,
          (value): value is Menu[] =>
            Array.isArray(value) && value.every(isMenu),
        );
        if (active) setMenu(data);
      } catch (loadError) {
        if (active) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Menu gagal dimuat.",
          );
        }
      } finally {
        if (active) setIsLoading(false);
      }
    }

    void loadMenu();
    return () => {
      active = false;
    };
  }, []);

  const menuTerfilter = useMemo(() => {
    const kataKunci = search.trim().toLocaleLowerCase("id");
    return menu.filter((item) => {
      const cocokKategori = kategori === "Semua" || item.kategori === kategori;
      const cocokKataKunci = item.nama
        .toLocaleLowerCase("id")
        .includes(kataKunci);
      return cocokKategori && cocokKataKunci;
    });
  }, [kategori, menu, search]);

  const tersedia = menu.filter((item) => item.tersedia).length;
  const habis = menu.length - tersedia;

  function cariMenu(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSearch(searchInput);
  }

  async function tambahMenu(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setError("");
    setSuccess("");
    setIsSaving(true);

    const formData = new FormData(form);
    const payload = {
      nama: String(formData.get("nama") ?? ""),
      kategori: String(formData.get("kategori") ?? ""),
      harga: Number(formData.get("harga")),
      deskripsi: "",
    };

    try {
      const response = await fetch("/api/menu", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const created = await getApiData(response, isMenu);
      setMenu((current) => [...current, created]);
      form.reset();
      setSuccess(`${created.nama} berhasil ditambahkan.`);
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : "Menu gagal ditambahkan.",
      );
    } finally {
      setIsSaving(false);
    }
  }

  async function ubahKetersediaan(item: Menu) {
    setError("");
    setSuccess("");
    setBusyId(item.id);
    try {
      const response = await fetch(`/api/menu/${item.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tersedia: !item.tersedia }),
      });
      const updated = await getApiData(response, isMenu);
      setMenu((current) =>
        current.map((entry) => (entry.id === updated.id ? updated : entry)),
      );
      setSuccess(`Ketersediaan ${updated.nama} berhasil diubah.`);
    } catch (updateError) {
      setError(
        updateError instanceof Error
          ? updateError.message
          : "Ketersediaan menu gagal diubah.",
      );
    } finally {
      setBusyId(null);
    }
  }

  async function ubahHarga(event: FormEvent<HTMLFormElement>, item: Menu) {
    event.preventDefault();
    setError("");
    setSuccess("");
    setBusyId(item.id);
    try {
      const response = await fetch(`/api/menu/${item.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ harga: Number(priceInput) }),
      });
      const updated = await getApiData(response, isMenu);
      setMenu((current) =>
        current.map((entry) => (entry.id === updated.id ? updated : entry)),
      );
      setEditingPriceId(null);
      setSuccess(`Harga ${updated.nama} berhasil diperbarui.`);
    } catch (updateError) {
      setError(
        updateError instanceof Error
          ? updateError.message
          : "Harga menu gagal diubah.",
      );
    } finally {
      setBusyId(null);
    }
  }

  async function hapusMenu(item: Menu) {
    setError("");
    setSuccess("");
    setBusyId(item.id);
    try {
      const response = await fetch(`/api/menu/${item.id}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        const body: unknown = await response.json();
        const message =
          isRecord(body) && typeof body.error === "string"
            ? body.error
            : "Menu gagal dihapus.";
        throw new Error(message);
      }
      setMenu((current) => current.filter((entry) => entry.id !== item.id));
      setSuccess(`${item.nama} berhasil dihapus.`);
    } catch (deleteError) {
      setError(
        deleteError instanceof Error
          ? deleteError.message
          : "Menu gagal dihapus.",
      );
    } finally {
      setBusyId(null);
    }
  }

  return (
    <section aria-labelledby="judul-manajemen" className="space-y-4">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1
            id="judul-manajemen"
            className="text-xl font-bold tracking-tight text-stone-900 sm:text-2xl"
          >
            Katalog Kuliner Dapur Jelajah
          </h1>
          <p className="mt-1 text-xs text-stone-600 sm:text-sm">
            Kelola makanan, minuman, dan camilan melalui Route Handler{" "}
            <code>/api/menu</code>
          </p>
        </div>
        <div className="flex gap-2">
          {[
            { label: "Total Menu", value: menu.length },
            { label: "Tersedia", value: tersedia },
            { label: "Habis", value: habis },
          ].map((stat) => (
            <div
              key={stat.label}
              className="min-w-[78px] rounded-xl border border-stone-200 bg-white px-3 py-2 text-center shadow-sm sm:min-w-[92px]"
            >
              <p className="text-lg font-bold leading-5 text-stone-900">
                {stat.value}
              </p>
              <p className="mt-1 text-[9px] font-bold uppercase tracking-wider text-stone-500 sm:text-[10px]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </header>

      <section
        aria-labelledby="tambah-menu"
        className="rounded-xl border border-stone-200 bg-white px-4 py-3.5 shadow-sm"
      >
        <h2 id="tambah-menu" className="mb-2 text-sm font-bold text-stone-800">
          Tambah Menu Baru (POST /api/menu)
        </h2>
        <form
          className="grid items-end gap-2 sm:grid-cols-[1.4fr_0.9fr_0.9fr_auto]"
          onSubmit={tambahMenu}
        >
          <div>
            <label
              htmlFor="nama"
              className="mb-1 block text-[10px] font-semibold text-stone-600"
            >
              Nama Menu
            </label>
            <input
              id="nama"
              name="nama"
              required
              maxLength={80}
              placeholder="Contoh: Nasi Uduk Komplit"
              className="h-[30px] w-full rounded-lg border border-stone-300 bg-stone-50 px-2.5 text-xs outline-none placeholder:text-stone-400 focus:border-stone-500 focus:bg-white"
            />
          </div>
          <div>
            <label
              htmlFor="kategori"
              className="mb-1 block text-[10px] font-semibold text-stone-600"
            >
              Kategori
            </label>
            <select
              id="kategori"
              name="kategori"
              required
              defaultValue="Makanan"
              className="h-[30px] w-full rounded-lg border border-stone-300 bg-stone-50 px-2.5 text-xs outline-none focus:border-stone-500 focus:bg-white"
            >
              <option>Makanan</option>
              <option>Minuman</option>
              <option>Camilan</option>
            </select>
          </div>
          <div>
            <label
              htmlFor="harga"
              className="mb-1 block text-[10px] font-semibold text-stone-600"
            >
              Harga (Rp)
            </label>
            <input
              id="harga"
              name="harga"
              type="number"
              required
              min="1"
              step="1"
              placeholder="25000"
              className="h-[30px] w-full rounded-lg border border-stone-300 bg-stone-50 px-2.5 text-xs outline-none placeholder:text-stone-400 focus:border-stone-500 focus:bg-white"
            />
          </div>
          <button
            type="submit"
            disabled={isSaving || busyId !== null}
            className="h-[30px] rounded-lg bg-stone-900 px-4 text-xs font-bold text-white transition hover:bg-stone-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSaving ? "Menyimpan..." : "+ Simpan Menu"}
          </button>
        </form>
      </section>

      <div className="flex flex-wrap items-center gap-2">
        <form onSubmit={cariMenu} className="flex min-w-[230px] flex-1 gap-2">
          <label className="sr-only" htmlFor="cari-menu">
            Cari nama menu
          </label>
          <input
            id="cari-menu"
            type="search"
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            placeholder="Cari nama menu, misalnya nasi goreng..."
            className="h-[30px] min-w-0 flex-1 rounded-lg border border-stone-300 bg-white px-2.5 text-xs outline-none placeholder:text-stone-400 focus:border-stone-500"
          />
          <button
            type="submit"
            className="h-[30px] rounded-lg bg-stone-900 px-4 text-xs font-bold text-white transition hover:bg-stone-700"
          >
            Cari
          </button>
        </form>
        <div className="flex flex-wrap gap-1.5" aria-label="Filter kategori">
          {kategoriMenu.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={kategori === option}
              onClick={() => setKategori(option)}
              className={`h-[30px] rounded-full border px-3 text-[11px] font-semibold transition ${
                kategori === option
                  ? "border-stone-900 bg-stone-900 text-white"
                  : "border-stone-300 bg-white text-stone-700 hover:border-stone-500"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <p
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-800"
        >
          {error}
        </p>
      )}
      {success && (
        <p
          role="status"
          className="rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-xs text-green-800"
        >
          {success}
        </p>
      )}

      {isLoading ? (
        <p className="rounded-xl border border-stone-200 bg-white p-8 text-center text-sm text-stone-600">
          Memuat daftar menu...
        </p>
      ) : menuTerfilter.length === 0 ? (
        <p className="rounded-xl border border-dashed border-stone-300 bg-white p-8 text-center text-sm text-stone-600">
          Menu tidak ditemukan. Coba kata kunci atau kategori lain.
        </p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {menuTerfilter.map((item) => (
            <article
              key={item.id}
              className="rounded-xl border border-stone-200 bg-white p-4 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-stone-500">
                    {item.kategori}
                  </p>
                  <h2 className="mt-0.5 text-sm font-bold leading-5 text-stone-900">
                    {item.nama}
                  </h2>
                  {editingPriceId === item.id ? (
                    <form
                      onSubmit={(event) => void ubahHarga(event, item)}
                      className="mt-1 flex items-center gap-1.5"
                    >
                      <label className="sr-only" htmlFor={`harga-${item.id}`}>
                        Harga baru untuk {item.nama}
                      </label>
                      <input
                        id={`harga-${item.id}`}
                        type="number"
                        min="1"
                        step="1"
                        required
                        value={priceInput}
                        onChange={(event) => setPriceInput(event.target.value)}
                        className="h-7 w-28 rounded-md border border-stone-300 px-2 text-xs"
                      />
                      <button
                        type="submit"
                        disabled={busyId === item.id || isSaving}
                        className="rounded-md bg-stone-900 px-2 py-1 text-[10px] font-bold text-white disabled:opacity-50"
                      >
                        Simpan
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingPriceId(null)}
                        className="rounded-md border border-stone-300 px-2 py-1 text-[10px] font-semibold"
                      >
                        Batal
                      </button>
                    </form>
                  ) : (
                    <p className="text-sm font-bold text-stone-700">
                      {formatRupiah(item.harga)}
                    </p>
                  )}
                </div>
                <span
                  className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                    item.tersedia
                      ? "bg-green-100 text-green-800"
                      : "bg-amber-100 text-amber-800"
                  }`}
                >
                  {item.tersedia ? "Tersedia" : "Habis"}
                </span>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-1.5 border-t border-stone-100 pt-2">
                {editingPriceId !== item.id && (
                  <button
                    type="button"
                    disabled={busyId === item.id || isSaving}
                    onClick={() => {
                      setEditingPriceId(item.id);
                      setPriceInput(String(item.harga));
                    }}
                    className="rounded-lg border border-stone-300 px-2.5 py-1 text-[10px] font-bold text-stone-800 transition hover:border-stone-500 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Ubah Harga (PATCH)
                  </button>
                )}
                <button
                  type="button"
                  disabled={busyId === item.id || isSaving}
                  onClick={() => void ubahKetersediaan(item)}
                  className="rounded-lg border border-stone-300 px-2.5 py-1 text-[10px] font-bold text-stone-800 transition hover:border-stone-500 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {item.tersedia
                    ? "Tandai Habis (PATCH)"
                    : "Tandai Tersedia (PATCH)"}
                </button>
                <button
                  type="button"
                  disabled={busyId === item.id || isSaving}
                  onClick={() => void hapusMenu(item)}
                  className="rounded-lg bg-red-100 px-2.5 py-1 text-[10px] font-bold text-red-800 transition hover:bg-red-200 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Hapus (DELETE)
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
