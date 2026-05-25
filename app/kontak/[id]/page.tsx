"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { ambilSatuKontak, hapusKontak, perbaruiKontak } from "@/lib/store/kontakSlice";
import { Kontak } from "@/lib/types";
import {
  ArrowLeft, Phone, Mail, MapPin,
  Loader2, AlertCircle,
} from "lucide-react";
import Link from "next/link";

function getInisial(nama: string) {
  return nama.split(" ").slice(0, 2).map((n) => n[0]).join("").toUpperCase();
}

const warnaBg = [
  "bg-blue-100 text-blue-700",
  "bg-emerald-100 text-emerald-700",
  "bg-violet-100 text-violet-700",
  "bg-orange-100 text-orange-700",
  "bg-rose-100 text-rose-700",
];
function getWarna(id: string) {
  return warnaBg[id.charCodeAt(0) % warnaBg.length];
}

export default function HalamanDetailKontak() {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { kontakDipilih, sedangMemuat, error } = useAppSelector((s) => s.kontak);

  const [modeEdit, setModeEdit] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [pesanBerhasil, setPesanBerhasil] = useState("");

  useEffect(() => {
    if (id) dispatch(ambilSatuKontak(id));
  }, [id, dispatch]);

  const handlePerbarui = async (data: Omit<Kontak, "id">) => {
    const hasil = await dispatch(perbaruiKontak({ id, data }));
    if (perbaruiKontak.fulfilled.match(hasil)) {
      setModeEdit(false);
      setPesanBerhasil("Kontak berhasil diperbarui!");
      setTimeout(() => setPesanBerhasil(""), 3000);
    }
  };

  const handleHapus = async () => {
    const hasil = await dispatch(hapusKontak(id));
    if (hapusKontak.fulfilled.match(hasil)) {
      router.push("/kontak");
    }
  };

  if (sedangMemuat && !kontakDipilih) {
    return (
      <div className="flex items-center justify-center py-16 gap-2 text-gray-400">
        <Loader2 size={20} className="animate-spin" />
        <span className="text-sm">Memuat kontak...</span>
      </div>
    );
  }

  if (error && !kontakDipilih) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
        <AlertCircle size={18} className="text-red-500 mt-0.5" />
        <div>
          <p className="text-sm font-medium text-red-700">Gagal memuat kontak</p>
          <p className="text-xs text-red-500 mt-0.5">{error}</p>
        </div>
      </div>
    );
  }

  if (!kontakDipilih) return null;

  return (
    <div>
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <Link href="/kontak" className="text-gray-500 hover:text-gray-700">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="text-xl font-bold text-gray-900">
          {modeEdit ? "Edit Kontak" : "Detail Kontak"}
        </h1>
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
          {/* Profile section */}
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center gap-4">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold ${getWarna(kontakDipilih.id)}`}>
                {getInisial(kontakDipilih.nama)}
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">{kontakDipilih.nama}</h2>
                <p className="text-sm text-gray-500 mt-0.5 flex items-center gap-1">
                  <Phone size={12} /> {kontakDipilih.telepon}
                </p>
              </div>
            </div>
          </div>

          <div className="divide-y divide-gray-100">
            {kontakDipilih.email && (
              <div className="flex items-center gap-3 px-6 py-4">
                <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail size={15} className="text-blue-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-0.5">Email</p>
                  <p className="text-sm text-gray-800">{kontakDipilih.email}</p>
                </div>
              </div>
            )}
            {kontakDipilih.alamat && (
              <div className="flex items-center gap-3 px-6 py-4">
                <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin size={15} className="text-green-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-0.5">Alamat</p>
                  <p className="text-sm text-gray-800">{kontakDipilih.alamat}</p>
                </div>
              </div>
            )}
          </div>
        </div>
    </div>
  );
}
