"use client";
import { useState, useEffect } from "react";
import { Kontak } from "@/lib/types";
import { User, Phone, Mail, MapPin, Loader2 } from "lucide-react";

interface Props {
  initialData?: Partial<Kontak>;
  onSubmit: (data: Omit<Kontak, "id">) => void;
  sedangMemuat?: boolean;
  labelTombol?: string;
}

export default function KontakForm({
  initialData,
  onSubmit,
  sedangMemuat,
  labelTombol = "Simpan",
}: Props) {
  const [form, setForm] = useState({
    nama: "",
    telepon: "",
    email: "",
    alamat: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (initialData) {
      setForm({
        nama: initialData.nama || "",
        telepon: initialData.telepon || "",
        email: initialData.email || "",
        alamat: initialData.alamat || "",
      });
    }
  }, [initialData]);

  const validasi = () => {
    const err: Record<string, string> = {};
    if (!form.nama.trim()) err.nama = "Nama wajib diisi";
    if (!form.telepon.trim()) err.telepon = "Nomor telepon wajib diisi";
    else if (!/^[0-9+\-\s()]{6,20}$/.test(form.telepon))
      err.telepon = "Format nomor tidak valid";
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      err.email = "Format email tidak valid";
    return err;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const err = validasi();
    if (Object.keys(err).length > 0) {
      setErrors(err);
      return;
    }
    setErrors({});
    onSubmit({
      nama: form.nama.trim(),
      telepon: form.telepon.trim(),
      email: form.email.trim() || undefined,
      alamat: form.alamat.trim() || undefined,
    });
  };

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const fields = [
    {
      key: "nama",
      label: "Nama Lengkap",
      icon: <User size={16} className="text-gray-400" />,
      type: "text",
      placeholder: "cth. Budi Santoso",
      required: true,
    },
    {
      key: "telepon",
      label: "Nomor Telepon",
      icon: <Phone size={16} className="text-gray-400" />,
      type: "tel",
      placeholder: "cth. 081234567890",
      required: true,
    },
    {
      key: "email",
      label: "Email",
      icon: <Mail size={16} className="text-gray-400" />,
      type: "email",
      placeholder: "cth. budi@email.com",
      required: false,
    },
    {
      key: "alamat",
      label: "Alamat",
      icon: <MapPin size={16} className="text-gray-400" />,
      type: "text",
      placeholder: "cth. Jl. Sudirman No. 1, Jakarta",
      required: false,
    },
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {fields.map((field) => (
        <div key={field.key}>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            {field.label}
            {field.required && <span className="text-red-500 ml-0.5">*</span>}
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2">{field.icon}</span>
            <input
              type={field.type}
              value={form[field.key as keyof typeof form]}
              onChange={(e) => handleChange(field.key, e.target.value)}
              placeholder={field.placeholder}
              className={`w-full pl-9 pr-3 py-2.5 text-sm border rounded-lg outline-none transition-colors
                ${errors[field.key]
                  ? "border-red-400 bg-red-50 focus:border-red-500"
                  : "border-gray-300 bg-white focus:border-blue-500"
                }`}
            />
          </div>
          {errors[field.key] && (
            <p className="text-xs text-red-500 mt-1">{errors[field.key]}</p>
          )}
        </div>
      ))}

      <button
        type="submit"
        disabled={sedangMemuat}
        className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium py-2.5 rounded-lg transition-colors mt-2"
      >
        {sedangMemuat && <Loader2 size={16} className="animate-spin" />}
        {sedangMemuat ? "Menyimpan..." : labelTombol}
      </button>
    </form>
  );
}
