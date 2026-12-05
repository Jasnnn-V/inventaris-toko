// lib/barang.js - fungsi murni untuk data barang
import { BATAS_MENIPIS } from "./data-barang";

/** "Habis" | "Menipis" | "Tersedia" */
export function statusStok(stok, batas = BATAS_MENIPIS) {
    if (stok === 0) return "habis";
    if (stok < batas) return "menipis";
    return "tersedia";
}

/** Mnegelompokkan barang per kategori: { "Alat Tulis": [...], ... } */
export const kelompokkanPerKategori = (daftar) => 
    daftar.reduce((hasil, b) => {
        hasil[b.kategori] = [...(hasil[b.kategori] ?? []), b];
        return hasil;
    }, {});

    /** Ringkasan untuk kartu statistik */
    export function ringkasanStok(daftar) {
        return {
            jumlahJenis: daftar.length,
            totalUnit: daftar.reduce((t, b) => t + b.stok, 0),
            nilaiPersediaan: daftar.reduce((t, b) => t + b.harga * b.stok, 0),
            habis: daftar.filter((b) => statusStok(b.stok) === "habis").length,
            menipis: daftar.filter((b) => statusStok(b.stok) === "menipis").length,
        };
    }
    
/** Ubah data form (string) menjadi objek barang dengan tipe yang benar. */
export const rapikanBarang = (data) => ({
    kode: data.kode.trim(),
    nama: data.nama.trim(),
    kategori: data.kategori,
    harga: Number(data.harga),
    stok: Number(data.stok),
    satuan: data.satuan.trim(),
});

/** Tambah barang baru dengan id berikutnya. Mengembalikan array baru. */
export function tambahBarang(daftar, data) {
    const idBaru = daftar.length === 0 ? 1 : Math.max(...daftar.map((b) =>
        b.id)) + 1;
    return [...daftar, { id: idBaru, ...rapikanBarang(data) }];
}

/** Ganti data barang dengan id tertentu. Mengembalikan array baru. */
export const ubahBarang = (daftar, id, data) =>
    daftar.map((b) => (b.id === id ? { ...b, ...rapikanBarang(data) } : b));

/** Hapus barang dengan id tertentu. Mengembalikan array baru. */
export const hapusBarang = (daftar, id) => daftar.filter((b) => b.id !== id); 

export function cariBarang(daftar, id) {
    const angka = Number(id);
    if (!Number.isInteger(angka)) return undefined;
    return daftar.find((b) => b.id === angka );
}

/** Barang lain di kategori yang sama, diurutkan menurut nama. */
export function barangSekategori(daftar, barang) {
  return daftar
    .filter((b) => b.kategori === barang.kategori && b.id !== barang.id)
    .sort((a, b) => a.nama.localeCompare(b.nama, "id"));
}