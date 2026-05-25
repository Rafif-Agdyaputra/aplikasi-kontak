"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookUser, Plus } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-10">
      <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/kontak" className="flex items-center gap-2 font-semibold text-gray-800">
          <BookUser size={20} className="text-blue-600" />
          <span>Kontak</span>
        </Link>

        {pathname !== "/kontak/tambah" && (
          <Link
            href="/kontak/tambah"
            className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-3.5 py-2 rounded-lg transition-colors"
          >
            <Plus size={16} />
            Tambah
          </Link>
        )}
      </div>
    </nav>
  );
}
