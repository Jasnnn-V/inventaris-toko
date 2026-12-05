export default function MemuatDetail() {
  return (
    <div aria-busy="true" className="space-y-4">
      <p className="text-slate-600">Memuat detail barang…</p>
      <div className="h-8 w-64 animate-pulse rounded bg-slate-200" />
      <div className="h-48 animate-pulse rounded-xl bg-slate-200" />
    </div>
  );
}