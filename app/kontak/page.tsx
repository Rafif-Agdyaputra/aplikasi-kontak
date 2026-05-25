"use client";
import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { ambilSemuaKontak } from "@/lib/store/kontakSlice";
import KontakKartu from "@/components/KontakKartu";
import { Search, Users, Loader2, AlertCircle, RefreshCw } from "lucide-react";

export default function HalamanKontak() {
  const dispatch = useAppDispatch();
  const { daftarKontak, sedangMemuat, error } = useAppSelector((s) => s.kontak);
  const [cari, setCari] = useState("");

  useEffect(() => {
    dispatch(ambilSemuaKontak());
  }, [dispatch]);

  const hasilCari = daftarKontak.filter((k) =>
    [k.nama, k.telepon, k.email, k.alamat]
      .filter(Boolean)
      .some((v) => v!.toLowerCase().includes(cari.toLowerCase()))
  );

  // Group by first letter
  const grupAbjad: Record<string, typeof hasilCari> = {};
  hasilCari.forEach((k) => {
    const huruf = k.nama[0]?.toUpperCase() || "#";
    if (!grupAbjad[huruf]) grupAbjad[huruf] = [];
    grupAbjad[huruf].push(k);
  });

  return (
    <div>
      {/* Header */}
      <div className="mb-4">
        <h1 className="text-xl font-bold text-gray-900">Daftar Kontak</h1>
        <p className="text-sm text-gray-500 mt-0.5">
          {daftarKontak.length} kontak tersimpan
        </p>
      </div>

      {/* Search */}
      <div className="relative mb-5">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          value={cari}
          onChange={(e) => setCari(e.target.value)}
          placeholder="Cari nama, telepon, email..."
          className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-300 rounded-xl bg-white outline-none focus:border-blue-500 transition-colors"
        />
      </div>

      {/* States */}
      {sedangMemuat && (
        <div className="flex items-center justify-center py-16 gap-2 text-gray-400">
          <Loader2 size={20} className="animate-spin" />
          <span className="text-sm">Memuat kontak...</span>
        </div>
      )}

      {error && !sedangMemuat && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
          <AlertCircle size={18} className="text-red-500 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-medium text-red-700">Gagal memuat data</p>
            <p className="text-xs text-red-500 mt-0.5">{error}</p>
          </div>
          <button
            onClick={() => dispatch(ambilSemuaKontak())}
            className="flex items-center gap-1 text-xs text-red-600 hover:text-red-800 font-medium"
          >
            <RefreshCw size={12} />
            Coba lagi
          </button>
        </div>
      )}

      {!sedangMemuat && !error && daftarKontak.length === 0 && (
        <div className="text-center py-16">
          <div className="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <Users size={24} className="text-gray-400" />
          </div>
          <p className="font-medium text-gray-700">Belum ada kontak</p>
          <p className="text-sm text-gray-400 mt-1">Tambahkan kontak pertama Anda</p>
        </div>
      )}

      {!sedangMemuat && !error && hasilCari.length === 0 && daftarKontak.length > 0 && (
        <div className="text-center py-10">
          <p className="text-sm text-gray-500">Tidak ditemukan kontak dengan kata kunci &quot;{cari}&quot;</p>
        </div>
      )}

      {/* Kontak list grouped */}
      {!sedangMemuat && !error && hasilCari.length > 0 && (
        <div className="space-y-5">
          {Object.keys(grupAbjad).sort().map((huruf) => (
            <div key={huruf}>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 px-1">
                {huruf}
              </p>
              <div className="space-y-2">
                {grupAbjad[huruf].map((kontak) => (
                  <KontakKartu key={kontak.id} kontak={kontak} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
