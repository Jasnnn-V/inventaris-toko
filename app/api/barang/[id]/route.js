import { revalidateTag } from "next/cache";
import { ambilSemuaBarang, simpanSemuaBarang } from "@/lib/repo-barang";
import { TAG_BARANG } from "@/lib/data-barang-server";
import { cariBarang, ubahBarang, hapusBarang } from "@/lib/barang";
import { skemaBarang, galatPerKolom } from "@/lib/skema";
import { gagal, bacaJson, wajibAdmin } from "@/lib/respons";
import { ambilSesi } from "@/lib/sesi";

// GET /api/barang/12 => 200 barang | 404 bila tidak ada
export async function GET(request, { params }) {
    const { id } = await params;
    const barang = cariBarang(await ambilSemuaBarang(), id);
    if (!barang) return gagal(404, `Barang dengan id ${id} tidak ditemukan.`);
    return Response.json(barang);
}

// Put /api/barang/12 body: data Lengkap barang => 200 barang | 400 | 404 | 409
export async function PUT(request, { params }) {
    const tolak = await wajibAdmin(ambilSesi); // 401 bila belum masuk
    if (tolak) return tolak;

    const { id } = await params;
    const daftar = await ambilSemuaBarang();
    const lama = cariBarang(daftar, id);
    if (!lama) return gagal(404, `Barang dengan id ${id} tidak ditemukan.`);

    const isian = await bacaJson(request);
    if (!isian) return gagal(400, "Body harus berupa JSON.");
    const hasil = skemaBarang.safeParse(isian);
    if (!hasil.success) return gagal(400, "Data barang tidak valid.", galatPerKolom(hasil));
    
    if (daftar.some((b) => b.kode === hasil.data.kode && b.id !== lama.id)) {
        return gagal(409, `Kode ${hasil.data.kode} sudah dipakai barang lain.`, {
            kode: "Kode sudah dipakai barang lain.",
        });
    }

    const baru = ubahBarang(daftar, lama.id, hasil.data);
    await simpanSemuaBarang(baru);
    revalidateTag(TAG_BARANG, { expire: 0 });
    return Response.json(cariBarang(baru, lama.id));
}

// DELETE /api/barang/12 => 204 tanpa isi | 404 bila tidak ada
export async function DELETE(request, { params }) {
    const tolak = await wajibAdmin(ambilSesi); // 401 bila belum masuk
    if (tolak) return tolak;

    const { id } = await params;
    const daftar = await ambilSemuaBarang();
    const barang = cariBarang(daftar, id);
    if (!barang) return gagal(404, `Barang dengan id ${id} tidak ditemukan.`);

    await simpanSemuaBarang(hapusBarang(daftar, barang.id));
    revalidateTag(TAG_BARANG, { expire: 0 });
    return new Response(null, { status: 204 });
}