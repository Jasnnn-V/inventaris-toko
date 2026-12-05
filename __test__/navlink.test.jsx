import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import NavBar from "@/components/NavBar";

const lokasi = vi.hoisted(() => ({ path: "/" }));
vi.mock("next/navigation", () => ({ usePathname: () => lokasi.path }));

describe("NavBar + NavLink: menu aktif", () => {
  it.each([
    ["/", "Beranda"],
    ["/barang", "Barang"],
    ["/barang/12", "Barang"],
    ["/kasir", "Kasir"],
  ])("di %s menu aktif adalah %s", (path, menu) => {
    lokasi.path = path;
    render(<NavBar namaToko="Toko Maju Jaya" />);
    expect(screen.getByRole("link", { current: "page" })).toHaveTextContent(menu);
  });

  it("halaman yang tidak ada di menu tidak mengaktifkan apa pun", () => {
    lokasi.path = "/kasirr";
    render(<NavBar namaToko="Toko Maju Jaya" />);
    expect(screen.queryByRole("link", { current: "page" })).not.toBeInTheDocument();
  });
});