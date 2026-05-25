import kontakReducer, {
  bersihkanError,
  setKontakDipilih,
  buatKontak,
  hapusKontak,
  perbaruiKontak,
  ambilSemuaKontak,
} from "@/lib/store/kontakSlice";
import { KontakState } from "@/lib/types";

const stateAwal: KontakState = {
  daftarKontak: [],
  kontakDipilih: null,
  sedangMemuat: false,
  error: null,
};

const kontakContoh = {
  id: "abc123",
  nama: "Budi Santoso",
  telepon: "081234567890",
  email: "budi@email.com",
  alamat: "Jakarta",
};

describe("kontakSlice - reducers", () => {
  it("harus mengembalikan state awal", () => {
    expect(kontakReducer(undefined, { type: "unknown" })).toEqual(stateAwal);
  });

  it("bersihkanError harus menghapus error", () => {
    const stateError = { ...stateAwal, error: "Ada kesalahan" };
    const state = kontakReducer(stateError, bersihkanError());
    expect(state.error).toBeNull();
  });

  it("setKontakDipilih harus mengatur kontak yang dipilih", () => {
    const state = kontakReducer(stateAwal, setKontakDipilih(kontakContoh));
    expect(state.kontakDipilih).toEqual(kontakContoh);
  });

  it("setKontakDipilih dengan null harus menghapus kontak yang dipilih", () => {
    const stateDenganKontak = { ...stateAwal, kontakDipilih: kontakContoh };
    const state = kontakReducer(stateDenganKontak, setKontakDipilih(null));
    expect(state.kontakDipilih).toBeNull();
  });
});

describe("kontakSlice - ambilSemuaKontak", () => {
  it("pending harus set sedangMemuat = true", () => {
    const state = kontakReducer(stateAwal, { type: ambilSemuaKontak.pending.type });
    expect(state.sedangMemuat).toBe(true);
    expect(state.error).toBeNull();
  });

  it("fulfilled harus mengisi daftarKontak", () => {
    const state = kontakReducer(stateAwal, {
      type: ambilSemuaKontak.fulfilled.type,
      payload: [kontakContoh],
    });
    expect(state.sedangMemuat).toBe(false);
    expect(state.daftarKontak).toHaveLength(1);
    expect(state.daftarKontak[0]).toEqual(kontakContoh);
  });

  it("rejected harus set error", () => {
    const state = kontakReducer(stateAwal, {
      type: ambilSemuaKontak.rejected.type,
      payload: "Gagal mengambil data kontak",
    });
    expect(state.sedangMemuat).toBe(false);
    expect(state.error).toBe("Gagal mengambil data kontak");
  });
});

describe("kontakSlice - buatKontak", () => {
  it("fulfilled harus menambahkan kontak ke daftar", () => {
    const state = kontakReducer(stateAwal, {
      type: buatKontak.fulfilled.type,
      payload: kontakContoh,
    });
    expect(state.daftarKontak).toHaveLength(1);
    expect(state.daftarKontak[0].nama).toBe("Budi Santoso");
  });

  it("rejected harus set pesan error", () => {
    const state = kontakReducer(stateAwal, {
      type: buatKontak.rejected.type,
      payload: "Gagal membuat kontak",
    });
    expect(state.error).toBe("Gagal membuat kontak");
    expect(state.sedangMemuat).toBe(false);
  });
});

describe("kontakSlice - hapusKontak", () => {
  const stateIsi: KontakState = {
    ...stateAwal,
    daftarKontak: [kontakContoh],
  };

  it("fulfilled harus menghapus kontak dari daftar", () => {
    const state = kontakReducer(stateIsi, {
      type: hapusKontak.fulfilled.type,
      payload: "abc123",
    });
    expect(state.daftarKontak).toHaveLength(0);
  });

  it("tidak boleh menghapus kontak dengan id berbeda", () => {
    const state = kontakReducer(stateIsi, {
      type: hapusKontak.fulfilled.type,
      payload: "xyz999",
    });
    expect(state.daftarKontak).toHaveLength(1);
  });
});

describe("kontakSlice - perbaruiKontak", () => {
  const stateIsi: KontakState = {
    ...stateAwal,
    daftarKontak: [kontakContoh],
    kontakDipilih: kontakContoh,
  };

  it("fulfilled harus memperbarui kontak di daftar", () => {
    const kontakDiperbarui = { ...kontakContoh, nama: "Budi Santoso Updated" };
    const state = kontakReducer(stateIsi, {
      type: perbaruiKontak.fulfilled.type,
      payload: kontakDiperbarui,
    });
    expect(state.daftarKontak[0].nama).toBe("Budi Santoso Updated");
    expect(state.kontakDipilih?.nama).toBe("Budi Santoso Updated");
  });
});
