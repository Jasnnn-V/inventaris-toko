// Lib/data-barang-server.js - data barang untuk Server Component, disimpan di cache Next.js.
import { cacheLife, cacheTag } from "next/cache";
import { ambilSemuaBarang, ambilBarang } from "./repo-barang.js";

/** Tag cache untuk semua data barang. Route Handler memanggil revalidateTag (TAG_BARANG, _) setelah mengubah data. */
export const TAG_BARANG = "barang";

/**
* Daftar barang yang di-cache. Dipakai Beranda dan Detail Barang.
* @returns {Promise<import("./data-barang.js").Barang[]>} Daftar barang
*/
export async function ambilBarangTercache() {
    "use cache";
    cacheTag(TAG_BARANG);
    cacheLife("hours");
    return ambilSemuaBarang();
}

// <-- BARU: mulai dari sini sampai paling bawah
/**
 * Satu barang yang di-cache. Argumen (id) ikut menjadi kunci cache: setiap id punya entri sendiri.
 * @param {string} id Id barang dari URL
 * @returns {Promise<import("./data-barang.js").Barang|null>} Barang, atau null
 */
export async function ambilBarangTercacheById(id) {
    "use cache";
    cacheTag(TAG_BARANG);
    cacheLife("hours");
    return ambilBarang(id);
}