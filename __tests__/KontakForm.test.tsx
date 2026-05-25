import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import KontakForm from "@/components/KontakForm";

describe("KontakForm", () => {
  const mockSubmit = jest.fn();

  beforeEach(() => {
    mockSubmit.mockClear();
  });

  it("harus merender semua field input", () => {
    render(<KontakForm onSubmit={mockSubmit} />);
    expect(screen.getByPlaceholderText(/budi santoso/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/081234567890/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/budi@email.com/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/jl. sudirman/i)).toBeInTheDocument();
  });

  it("harus menampilkan error jika nama kosong", async () => {
    render(<KontakForm onSubmit={mockSubmit} />);
    fireEvent.click(screen.getByText("Simpan"));
    await waitFor(() => {
      expect(screen.getByText("Nama wajib diisi")).toBeInTheDocument();
    });
    expect(mockSubmit).not.toHaveBeenCalled();
  });

  it("harus menampilkan error jika telepon kosong", async () => {
    render(<KontakForm onSubmit={mockSubmit} />);
    fireEvent.change(screen.getByPlaceholderText(/budi santoso/i), {
      target: { value: "Andi" },
    });
    fireEvent.click(screen.getByText("Simpan"));
    await waitFor(() => {
      expect(screen.getByText("Nomor telepon wajib diisi")).toBeInTheDocument();
    });
    expect(mockSubmit).not.toHaveBeenCalled();
  });

  it("harus memanggil onSubmit dengan data yang benar", async () => {
    render(<KontakForm onSubmit={mockSubmit} />);
    fireEvent.change(screen.getByPlaceholderText(/budi santoso/i), {
      target: { value: "Andi Wijaya" },
    });
    fireEvent.change(screen.getByPlaceholderText(/081234567890/i), {
      target: { value: "0812345678" },
    });
    fireEvent.change(screen.getByPlaceholderText(/budi@email.com/i), {
      target: { value: "andi@email.com" },
    });
    fireEvent.click(screen.getByText("Simpan"));
    await waitFor(() => {
      expect(mockSubmit).toHaveBeenCalledWith({
        nama: "Andi Wijaya",
        telepon: "0812345678",
        email: "andi@email.com",
        alamat: undefined,
      });
    });
  });

  it("harus menampilkan label tombol kustom", () => {
    render(<KontakForm onSubmit={mockSubmit} labelTombol="Simpan Kontak" />);
    expect(screen.getByText("Simpan Kontak")).toBeInTheDocument();
  });

  it("harus menampilkan nilai awal ketika initialData diberikan", () => {
    render(
      <KontakForm
        onSubmit={mockSubmit}
        initialData={{
          nama: "Budi Santoso",
          telepon: "081234567890",
          email: "budi@email.com",
        }}
      />
    );
    expect(screen.getByDisplayValue("Budi Santoso")).toBeInTheDocument();
    expect(screen.getByDisplayValue("081234567890")).toBeInTheDocument();
  });

  it("harus menonaktifkan tombol ketika sedangMemuat", () => {
    render(<KontakForm onSubmit={mockSubmit} sedangMemuat={true} />);
    expect(screen.getByRole("button")).toBeDisabled();
  });
});
