import React from "react";
import { render, screen } from "@testing-library/react";
import KontakKartu from "@/components/KontakKartu";

jest.mock("next/navigation", () => ({
  useRouter: () => ({ push: jest.fn() }),
}));

const kontakContoh = {
  id: "abc123",
  nama: "Budi Santoso",
  telepon: "081234567890",
  email: "budi@email.com",
  alamat: "Jakarta",
};

describe("KontakKartu", () => {
  it("harus menampilkan nama kontak", () => {
    render(<KontakKartu kontak={kontakContoh} />);
    expect(screen.getByText("Budi Santoso")).toBeInTheDocument();
  });

  it("harus menampilkan nomor telepon", () => {
    render(<KontakKartu kontak={kontakContoh} />);
    expect(screen.getByText("081234567890")).toBeInTheDocument();
  });

  it("harus menampilkan email jika ada", () => {
    render(<KontakKartu kontak={kontakContoh} />);
    expect(screen.getByText("budi@email.com")).toBeInTheDocument();
  });

  it("harus menampilkan inisial nama pada avatar", () => {
    render(<KontakKartu kontak={kontakContoh} />);
    expect(screen.getByText("BS")).toBeInTheDocument();
  });

  it("tidak menampilkan email jika tidak ada", () => {
    const kontakTanpaEmail = { ...kontakContoh, email: undefined };
    render(<KontakKartu kontak={kontakTanpaEmail} />);
    expect(screen.queryByText("budi@email.com")).not.toBeInTheDocument();
  });

  it("harus memiliki link ke halaman detail", () => {
    render(<KontakKartu kontak={kontakContoh} />);
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "/kontak/abc123");
  });
});
