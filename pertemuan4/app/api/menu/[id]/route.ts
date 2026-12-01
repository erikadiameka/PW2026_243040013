import {
  deleteMenu,
  getMenuById,
  updateMenu,
  type MenuInput,
} from "@/lib/menu-store";

function isMenuPatch(value: unknown): value is Partial<MenuInput> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }

  const input = value as Record<string, unknown>;
  const keys = Object.keys(input);
  if (keys.length === 0) return false;

  return keys.every((key) => {
    switch (key) {
      case "nama":
      case "kategori":
      case "deskripsi":
        return typeof input[key] === "string" && input[key].trim().length > 0;
      case "harga":
        return (
          typeof input.harga === "number" &&
          Number.isFinite(input.harga) &&
          input.harga > 0
        );
      case "tersedia":
        return typeof input.tersedia === "boolean";
      default:
        return false;
    }
  });
}

function parseId(id: string): number | undefined {
  const parsed = Number(id);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : undefined;
}

export async function GET(
  _request: Request,
  { params }: RouteContext<"/api/menu/[id]">,
) {
  const { id: rawId } = await params;
  const id = parseId(rawId);
  if (id === undefined) {
    return Response.json({ error: "ID menu tidak valid." }, { status: 400 });
  }

  const menu = getMenuById(id);
  if (!menu) {
    return Response.json({ error: "Menu tidak ditemukan." }, { status: 404 });
  }
  return Response.json({ data: menu });
}

export async function PATCH(
  request: Request,
  { params }: RouteContext<"/api/menu/[id]">,
) {
  const { id: rawId } = await params;
  const id = parseId(rawId);
  if (id === undefined) {
    return Response.json({ error: "ID menu tidak valid." }, { status: 400 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Body harus berupa JSON yang valid." }, { status: 400 });
  }

  if (!isMenuPatch(payload)) {
    return Response.json({ error: "Perubahan menu tidak valid." }, { status: 400 });
  }

  const perubahan: Partial<MenuInput> = { ...payload };
  for (const field of ["nama", "kategori", "deskripsi"] as const) {
    const value = perubahan[field];
    if (typeof value === "string") perubahan[field] = value.trim();
  }

  const menu = updateMenu(id, perubahan);
  if (!menu) {
    return Response.json({ error: "Menu tidak ditemukan." }, { status: 404 });
  }
  return Response.json({ data: menu });
}

export async function DELETE(
  _request: Request,
  { params }: RouteContext<"/api/menu/[id]">,
) {
  const { id: rawId } = await params;
  const id = parseId(rawId);
  if (id === undefined) {
    return Response.json({ error: "ID menu tidak valid." }, { status: 400 });
  }
  if (!deleteMenu(id)) {
    return Response.json({ error: "Menu tidak ditemukan." }, { status: 404 });
  }
  return Response.json({ message: "Menu berhasil dihapus." });
}
