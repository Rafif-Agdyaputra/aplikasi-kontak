"use client";
import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { buatKontak } from "@/lib/store/kontakSlice";
import KontakForm from "@/components/KontakForm";
import { Kontak } from "@/lib/types";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function HalamanTambahKontak() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { sedangMemuat } = useAppSelector((s) => s.kontak);

  const handleSubmit = async (data: Omit<Kontak, "id">) => {
    const hasil = await dispatch(buatKontak(data));
    if (buatKontak.fulfilled.match(hasil)) {
      router.push("/kontak");
    }
  };

  return (
    <div>
      <div className="flex items-center gap-3 mb-5">
        <Link href="/kontak" className="text-gray-500 hover:text-gray-700">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-xl font-bold text-gray-900">Tambah Kontak</h1>
          <p className="text-sm text-gray-500">Isi detail kontak baru</p>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl p-5">
        <KontakForm
          onSubmit={handleSubmit}
          sedangMemuat={sedangMemuat}
          labelTombol="Simpan Kontak"
        />
      </div>
    </div>
  );
}
