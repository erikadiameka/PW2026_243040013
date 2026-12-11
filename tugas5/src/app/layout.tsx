import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "TaskFlow Mahasiswa - Erik Adia Meka (243040013)",
  description: "Tugas Praktikum Web Modul 5 - Next.js, Prisma ORM & Supabase",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <script src="https://cdn.tailwindcss.com"></script>
      </head>
      <body className="bg-slate-50 text-slate-900 antialiased">{children}</body>
    </html>
  );
}
