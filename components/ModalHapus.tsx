"use client";
import { Trash2, X } from "lucide-react";

interface Props {
  nama: string;
  onKonfirmasi: () => void;
  onBatal: () => void;
  sedangMemuat?: boolean;
}

export default function ModalHapus({ nama, onKonfirmasi, onBatal, sedangMemuat }: Props) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-xl animate-fadeIn">
        <div className="flex items-start justify-between mb-4">
          <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
            <Trash2 size={18} className="text-red-600" />
          </div>
          <button onClick={onBatal} className="text-gray-400 hover:text-gray-600">
            <X size={20} />
          </button>
        </div>
        <h3 className="font-semibold text-gray-900 text-lg">Hapus Kontak?</h3>
        <p className="text-sm text-gray-500 mt-1">
          Kontak <span className="font-medium text-gray-700">{nama}</span> akan dihapus
          secara permanen dan tidak bisa dikembalikan.
        </p>
        <div className="flex gap-2 mt-5">
          <button
            onClick={onBatal}
            className="flex-1 border border-gray-300 text-gray-700 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
          >
            Batal
          </button>
          <button
            onClick={onKonfirmasi}
            disabled={sedangMemuat}
            className="flex-1 bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white py-2.5 rounded-lg text-sm font-medium transition-colors"
          >
            {sedangMemuat ? "Menghapus..." : "Hapus"}
          </button>
        </div>
      </div>
    </div>
  );
}
