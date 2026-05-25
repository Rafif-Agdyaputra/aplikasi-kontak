import axios from "axios";
import { Kontak } from "../types";

const BASE_URL = "https://randomuser.me/api";

const api = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
});

const mapKeKontak = (user: any): Kontak => ({
  id: user.login.uuid,
  nama: `${user.name.first} ${user.name.last}`,
  email: user.email,
  telepon: user.phone,
  foto: user.picture.large,
  alamat: `${user.location.street.name} ${user.location.street.number}, ${user.location.city}, ${user.location.country}`,
  gender: user.gender,
  nat: user.nat,
  username: user.login.username,
  umur: user.dob.age,
});

export const apiKontak = {
  ambilSemua: async (): Promise<Kontak[]> => {
    const res = await api.get("/?results=30");
    return res.data.results.map(mapKeKontak);
  },

  ambilSatu: async (_id: string): Promise<Kontak> => {
    const res = await api.get("/?results=1");
    return mapKeKontak(res.data.results[0]);
  },

};