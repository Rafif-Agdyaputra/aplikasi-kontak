import axios from "axios";
import { Kontak } from "../types";

const BASE_URL = "https://contact.herokuapp.com/contact";

const api = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
});

export const apiKontak = {
  ambilSemua: async (): Promise<Kontak[]> => {
    const res = await api.get("/");
    return res.data;
  },

  ambilSatu: async (id: string): Promise<Kontak> => {
    const res = await api.get(`/${id}`);
    return res.data;
  },

  buat: async (data: Omit<Kontak, "id">): Promise<Kontak> => {
    const res = await api.post("/", data);
    return res.data;
  },

  perbarui: async (id: string, data: Partial<Kontak>): Promise<Kontak> => {
    const res = await api.put(`/${id}`, data);
    return res.data;
  },

  hapus: async (id: string): Promise<void> => {
    await api.delete(`/${id}`);
  },
};
