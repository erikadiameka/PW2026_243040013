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
    nama: "Nasi Goreng Kampung",
    kategori: "Makanan",
    harga: 28000,
    deskripsi: "Nasi goreng dengan telur, ayam, dan sayuran.",
    tersedia: true,
  },
  {
    id: 2,
    nama: "Soto Ayam Bening",
    kategori: "Makanan",
    harga: 25000,
    deskripsi: "Soto ayam hangat dengan koya dan jeruk nipis.",
    tersedia: true,
  },
  {
    id: 3,
    nama: "Es Teh Lemon",
    kategori: "Minuman",
    harga: 10000,
    deskripsi: "Teh segar dengan perasan lemon.",
    tersedia: true,
  },
  {
    id: 4,
    nama: "Pisang Goreng Madu",
    kategori: "Camilan",
    harga: 15000,
    deskripsi: "Pisang goreng renyah dengan madu.",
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
