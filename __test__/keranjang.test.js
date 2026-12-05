import { describe, it, expect } from "vitest";
import {
    keranjangReducer,
    KERANJANG_AWAL,
    persenDiskon,
    hitungRingkasan,
    kurangiStok,
    menujuDiskonBerikutnya,
} from "@/lib/keranjang";
import { daftarBarang } from "@/lib/data-barang";
import { type } from "@testing-library/user-event/dist/cjs/utility/type.js";

const barang = (id) => daftarBarang.find((b) => b.id === id);
const SABUN = barang(12); // Rp 15.000, stok 22
const AIR = barang(7); // Rp 4.000, stok 48
const PENSIL = barang(2); // stok 0
const PASTA = barang(11); // stok 3

/** Jalankan beberapa aksi berurutan dari keranjang kosong. */
const jalankan = (...aksi) => aksi.reduce(keranjangReducer, KERANJANG_AWAL);

describe("keranjangReducer", () => {
    it("menambah barang baru dengan jumlah 1", () => {
        const s = jalankan({ type: "tambah", barang: SABUN }, { type: "tambah", barang: SABUN });
        expect(s.item).toHaveLength(1);
        expect(s.item[0]).toMatchObject({ id: 12, nama: "Sabun Cuci Piring", jumlah: 1 });
    });

    it("menambah barang yang sama menaikkan jumlah, bukan baris baru", () => {
        const s = jalankan({ type: "tambah", barang: SABUN }, { type: "tambah", barang: SABUN });
        expect(s.item).toHaveLength(1);
        expect(s.item[0].jumlah).toBe(2);
    });

    it("tidak menambah melebihi stok", () => {
        const s = jalankan({ type: "tambah", barang: PENSIL });
        expect(s.item).toEqual([]);
    });

    it("tidak menambah melebih stok", () => {
        const aksi = Array.from({ length: 5 }, () => ({ type: "tambah", barang: PASTA }));
        expect(s.item[0].jumlah).toBe(3);
    });

    it("ubahJumlah membatasi jumlah sampai stok", () => {
        const s = jalankan({ type: "tambah", barang: SABUN }, { type: "ubahJumlah", id: 12, jumlah: 99 });
        expect(s.item[0].jumlah).toBe(22);
    });

    it.each([0, -3, "", "abc"])("ubahJumlah dengan %j menghapus baris", (jumlah) => {
        const s = jalankan({ type: "tambah", barang: SABUN }, { type: "ubahJumlah", id: 12, jumlah });
        expect(s.item).toEqual([]);
    })

    it("ubahJumlah menerima teks angka dari input", () => {
        const s = jalankan({ type: "tambah", barang: SABUN }, { type: "ubahJumlah", id: 12, jumlah: "4" });
        expect(s.item[0].jumlah).toBe(4);
    });
})