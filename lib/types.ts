export interface Kontak {
  id: string;
  nama: string;
  telepon: string;
  email?: string;
  alamat?: string;
}

export interface KontakState {
  daftarKontak: Kontak[];
  kontakDipilih: Kontak | null;
  sedangMemuat: boolean;
  error: string | null;
}
