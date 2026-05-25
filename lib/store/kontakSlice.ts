import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { Kontak, KontakState } from "../types";
import { apiKontak } from "../api/kontakApi";

// Thunks
export const ambilSemuaKontak = createAsyncThunk(
  "kontak/ambilSemua",
  async (_, { rejectWithValue }) => {
    try {
      return await apiKontak.ambilSemua();
    } catch (e: unknown) {
      return rejectWithValue("Gagal mengambil data kontak");
    }
  }
);

export const ambilSatuKontak = createAsyncThunk(
  "kontak/ambilSatu",
  async (id: string, { rejectWithValue }) => {
    try {
      return await apiKontak.ambilSatu(id);
    } catch (e: unknown) {
      return rejectWithValue("Gagal mengambil detail kontak");
    }
  }
);

export const buatKontak = createAsyncThunk(
  "kontak/buat",
  async (data: Omit<Kontak, "id">, { rejectWithValue }) => {
    try {
      return await apiKontak.buat(data);
    } catch (e: unknown) {
      return rejectWithValue("Gagal membuat kontak");
    }
  }
);

export const perbaruiKontak = createAsyncThunk(
  "kontak/perbarui",
  async ({ id, data }: { id: string; data: Partial<Kontak> }, { rejectWithValue }) => {
    try {
      return await apiKontak.perbarui(id, data);
    } catch (e: unknown) {
      return rejectWithValue("Gagal memperbarui kontak");
    }
  }
);

export const hapusKontak = createAsyncThunk(
  "kontak/hapus",
  async (id: string, { rejectWithValue }) => {
    try {
      await apiKontak.hapus(id);
      return id;
    } catch (e: unknown) {
      return rejectWithValue("Gagal menghapus kontak");
    }
  }
);

const initialState: KontakState = {
  daftarKontak: [],
  kontakDipilih: null,
  sedangMemuat: false,
  error: null,
};

const kontakSlice = createSlice({
  name: "kontak",
  initialState,
  reducers: {
    bersihkanError(state) {
      state.error = null;
    },
    setKontakDipilih(state, action: PayloadAction<Kontak | null>) {
      state.kontakDipilih = action.payload;
    },
  },
  extraReducers: (builder) => {
    // Ambil semua
    builder
      .addCase(ambilSemuaKontak.pending, (state) => {
        state.sedangMemuat = true;
        state.error = null;
      })
      .addCase(ambilSemuaKontak.fulfilled, (state, action) => {
        state.sedangMemuat = false;
        state.daftarKontak = action.payload;
      })
      .addCase(ambilSemuaKontak.rejected, (state, action) => {
        state.sedangMemuat = false;
        state.error = action.payload as string;
      });

    // Ambil satu
    builder
      .addCase(ambilSatuKontak.pending, (state) => {
        state.sedangMemuat = true;
        state.error = null;
      })
      .addCase(ambilSatuKontak.fulfilled, (state, action) => {
        state.sedangMemuat = false;
        state.kontakDipilih = action.payload;
      })
      .addCase(ambilSatuKontak.rejected, (state, action) => {
        state.sedangMemuat = false;
        state.error = action.payload as string;
      });

    // Buat
    builder
      .addCase(buatKontak.pending, (state) => {
        state.sedangMemuat = true;
        state.error = null;
      })
      .addCase(buatKontak.fulfilled, (state, action) => {
        state.sedangMemuat = false;
        state.daftarKontak.push(action.payload);
      })
      .addCase(buatKontak.rejected, (state, action) => {
        state.sedangMemuat = false;
        state.error = action.payload as string;
      });

    // Perbarui
    builder
      .addCase(perbaruiKontak.pending, (state) => {
        state.sedangMemuat = true;
        state.error = null;
      })
      .addCase(perbaruiKontak.fulfilled, (state, action) => {
        state.sedangMemuat = false;
        const idx = state.daftarKontak.findIndex((k) => k.id === action.payload.id);
        if (idx !== -1) state.daftarKontak[idx] = action.payload;
        state.kontakDipilih = action.payload;
      })
      .addCase(perbaruiKontak.rejected, (state, action) => {
        state.sedangMemuat = false;
        state.error = action.payload as string;
      });

    // Hapus
    builder
      .addCase(hapusKontak.pending, (state) => {
        state.sedangMemuat = true;
        state.error = null;
      })
      .addCase(hapusKontak.fulfilled, (state, action) => {
        state.sedangMemuat = false;
        state.daftarKontak = state.daftarKontak.filter((k) => k.id !== action.payload);
      })
      .addCase(hapusKontak.rejected, (state, action) => {
        state.sedangMemuat = false;
        state.error = action.payload as string;
      });
  },
});

export const { bersihkanError, setKontakDipilih } = kontakSlice.actions;
export default kontakSlice.reducer;
