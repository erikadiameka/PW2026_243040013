import { createMenu, getMenu, type MenuInput } from "@/lib/menu-store";

function isMenuInput(value: unknown): value is MenuInput {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }

  const input = value as Record<string, unknown>;
  return (
    typeof input.nama === "string" &&
    input.nama.trim().length > 0 &&
    typeof input.kategori === "string" &&
    input.kategori.trim().length > 0 &&
    typeof input.harga === "number" &&
    Number.isFinite(input.harga) &&
    input.harga > 0 &&
    typeof input.deskripsi === "string" &&
    (input.tersedia === undefined || typeof input.tersedia === "boolean")
  );
}

export async function GET() {
  return Response.json({ data: getMenu() });
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Body harus berupa JSON yang valid." }, { status: 400 });
  }

  if (!isMenuInput(payload)) {
    return Response.json(
      { error: "Isi nama, kategori, deskripsi, dan harga menu yang valid." },
      { status: 400 },
    );
  }

  const menu = createMenu({
    nama: payload.nama.trim(),
    kategori: payload.kategori.trim(),
    harga: payload.harga,
    deskripsi: payload.deskripsi.trim(),
    tersedia: payload.tersedia,
  });

  return Response.json({ data: menu }, { status: 201 });
}
