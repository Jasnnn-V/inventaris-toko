import Link from "next/link";
import { Pencil, Plus } from "lucide-react";
import { ambilSemuaKategori } from "@/lib/repo-kategori";
import TabelData from "@/components/TabelData";
import TombolHapus from "@/components/admin/TombolHapus";
import PesanStatus from "@/components/admin/PesanStatus";
import { hapusKategoriAksi } from "../aksi";

export const metadata = { title: "Kelola kategori" };

export default async function KelolaKategori({ searchParams }) {
  const { status, kode } = await searchParams;
  const daftar = await ambilSemuaKategori(); // LEFT JOIN + COUNT(b.id): kategori kosong tetap muncul

  const kolom = [
    { kunci: "kode", judul: "Kode" },
    { kunci: "nama", judul: "Nama kategori" },
    { kunci: "keterangan", judul: "Keterangan", tampil: (k) => k.keterangan ?? "-" },
    { kunci: "jumlah_barang", judul: "Jumlah barang", rataKanan: true },
    {
      kunci: "aksi",
      judul: "Aksi",
      tampil: (k) => (
        <div className="flex gap-1">
          <Link
            href={`/admin/kategori/${k.id}/edit`}
            className="rounded p-2 text-teal-700 hover:bg-teal-50"
            aria-label={`Edit ${k.nama}`}
          >
            <Pencil size={16} aria-hidden="true" />
          </Link>
          <TombolHapus
            aksi={hapusKategoriAksi}
            id={k.id}
            nama={k.nama}
            judul="Hapus kategori?"
            pesan={`Kategori ${k.nama} (${k.kode}) akan dihapus.`}
          />
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Kelola kategori ({daftar.length})</h1>
        <Link
          href="/admin/kategori/baru"
          className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800"
        >
          <Plus size={16} aria-hidden="true" /> Tambah kategori
        </Link>
      </div>

      <PesanStatus jenis="kategori" status={status} kode={kode} tutup="/admin/kategori" />
      <TabelData kolom={kolom} data={daftar} pesanKosong="Belum ada kategori." />
    </div>
  );
}