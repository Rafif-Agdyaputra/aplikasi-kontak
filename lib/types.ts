export interface Kontak {
  id: string;
  nama: string;
  email: string;
  telepon: string;
  foto: string;
  alamat: string;
  gender: string;
  nat: string;
  username: string;
  umur: number;
}

export interface KontakState {
  daftarKontak: Kontak[];
  kontakDipilih: Kontak | null;
  sedangMemuat: boolean;
  error: string | null;
}