export type Menu = {
  id: number;
  nama: string;
  kategori: string;
  harga: number;
  deskripsi: string;
  tersedia: boolean;
};

export type MenuInput = Omit<Menu, "id" | "tersedia"> & {
  tersedia?: boolean;
};

declare global {
  var menuStore: Menu[] | undefined;
}

const menuAwal: Menu[] = [
  {
    id: 1,
    nama: "Es Kopi Susu Latte",
    kategori: "Kopi",
    harga: 22000,
    deskripsi: "",
    tersedia: true,
  },
  {
    id: 2,
    nama: "Americano Dingin",
    kategori: "Kopi",
    harga: 18000,
    deskripsi: "",
    tersedia: true,
  },
  {
    id: 3,
    nama: "Croissant Mentega",
    kategori: "Camilan",
    harga: 20000,
    deskripsi: "",
    tersedia: false,
  },
  {
    id: 4,
    nama: "Matcha Latte",
    kategori: "Non-Kopi",
    harga: 24000,
    deskripsi: "",
    tersedia: true,
  },
];

const daftarMenu = globalThis.menuStore ?? (globalThis.menuStore = menuAwal);

export function getMenu(): Menu[] {
  return daftarMenu.map((menu) => ({ ...menu }));
}

export function getMenuById(id: number): Menu | undefined {
  const menu = daftarMenu.find((item) => item.id === id);
  return menu ? { ...menu } : undefined;
}

export function createMenu(input: MenuInput): Menu {
  const menu: Menu = {
    ...input,
    id: daftarMenu.reduce((terbesar, item) => Math.max(terbesar, item.id), 0) + 1,
    tersedia: input.tersedia ?? true,
  };
  daftarMenu.push(menu);
  return { ...menu };
}

export function updateMenu(
  id: number,
  perubahan: Partial<MenuInput>,
): Menu | undefined {
  const index = daftarMenu.findIndex((menu) => menu.id === id);
  if (index === -1) return undefined;

  daftarMenu[index] = { ...daftarMenu[index], ...perubahan };
  return { ...daftarMenu[index] };
}

export function deleteMenu(id: number): boolean {
  const index = daftarMenu.findIndex((menu) => menu.id === id);
  if (index === -1) return false;
  daftarMenu.splice(index, 1);
  return true;
}
