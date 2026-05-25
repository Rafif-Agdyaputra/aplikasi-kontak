"use client";
import Link from "next/link";
import { BookUser} from "lucide-react";

export default function Navbar() {

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-10">
      <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/kontak" className="flex items-center gap-2 font-semibold text-gray-800">
          <BookUser size={20} className="text-blue-600" />
          <span>Kontak</span>
        </Link>
      </div>
    </nav>
  );
}
