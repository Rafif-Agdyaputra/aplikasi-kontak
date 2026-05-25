"use client";
import Link from "next/link";
import { Kontak } from "@/lib/types";
import { Phone, Mail, MapPin, ChevronRight } from "lucide-react";

interface Props {
  kontak: Kontak;
}

function getInisial(nama: string) {
  return nama
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

const warnaBg = [
  "bg-blue-100 text-blue-700",
  "bg-emerald-100 text-emerald-700",
  "bg-violet-100 text-violet-700",
  "bg-orange-100 text-orange-700",
  "bg-rose-100 text-rose-700",
];

function getWarna(id: string) {
  const idx = id.charCodeAt(0) % warnaBg.length;
  return warnaBg[idx];
}

export default function KontakKartu({ kontak }: Props) {
  return (
    <Link
      href={`/kontak/${kontak.id}`}
      className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl px-4 py-3.5 hover:border-blue-300 hover:shadow-sm transition-all group animate-fadeIn"
    >
      {/* Avatar */}
      <div
        className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0 ${getWarna(kontak.id)}`}
      >
        {getInisial(kontak.nama)}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="font-medium text-gray-900 truncate">{kontak.nama}</p>
        <div className="flex items-center gap-3 mt-0.5">
          <span className="flex items-center gap-1 text-xs text-gray-500">
            <Phone size={11} />
            {kontak.telepon}
          </span>
          {kontak.email && (
            <span className="flex items-center gap-1 text-xs text-gray-400 truncate">
              <Mail size={11} />
              {kontak.email}
            </span>
          )}
        </div>
        {kontak.alamat && (
          <span className="flex items-center gap-1 text-xs text-gray-400 mt-0.5 truncate">
            <MapPin size={11} />
            {kontak.alamat}
          </span>
        )}
      </div>

      <ChevronRight size={16} className="text-gray-300 group-hover:text-gray-500 flex-shrink-0 transition-colors" />
    </Link>
  );
}
