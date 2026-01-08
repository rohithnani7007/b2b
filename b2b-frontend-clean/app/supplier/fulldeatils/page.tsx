"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Loader2,
  Building2,
  MapPin,
  FileText,
  Package,
  Globe,
  ShieldCheck,
  Send
} from "lucide-react";

export default function SupplierFullDetailsPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(true);

  const [form, setForm] = useState({
    companyName: "",
    productCategory: "",
    products: "",
    location: "",
    licenseNumber: "",
    gstNumber: "",
    website: "",
  });

  /* =========================
     AUTH + STATUS CHECK
  ========================= */
  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    const status = localStorage.getItem("status"); // optional if you store it

    if (!token || role !== "supplier") {
      router.replace("/supplier-login");
      return;
    }

    // Optional: block if already submitted
    if (status === "pending_admin_review" || status === "active") {
      alert("Details already submitted.");
      router.replace("/supplier-dashboard");
      return;
    }

    setChecking(false);
  }, [router]);

  /* =========================
     SUBMIT HANDLER
  ========================= */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:5001/api/supplier/submit-details", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          companyName: form.companyName,
          productCategory: form.productCategory,
          products: form.products.split(",").map(p => p.trim()),
          location: form.location,
          licenseNumber: form.licenseNumber,
          gstNumber: form.gstNumber,
          website: form.website,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Submission failed");
      }

      alert("Details submitted successfully. Admin review pending.");

      // Optional: mark locally
      localStorage.setItem("status", "pending_admin_review");

      router.replace("/supplier-dashboard");

    } catch (err: any) {
      alert(err.message || "Error submitting details");
    } finally {
      setLoading(false);
    }
  };

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader2 className="animate-spin text-emerald-500" size={40} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center p-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-2xl bg-white rounded-[2.5rem] p-10 shadow-xl border space-y-6"
      >
        <h1 className="text-3xl font-black uppercase text-[#0a192f]">
          Supplier Verification
        </h1>

        <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">
          Complete your company details for admin approval
        </p>

        {/* COMPANY NAME */}
        <Field
          icon={<Building2 size={18} />}
          placeholder="Company Name"
          value={form.companyName}
          onChange={(v) => setForm({ ...form, companyName: v })}
        />

        {/* PRODUCT CATEGORY */}
        <Field
          icon={<Package size={18} />}
          placeholder="Product Category (eg: Textiles, Electronics)"
          value={form.productCategory}
          onChange={(v) => setForm({ ...form, productCategory: v })}
        />

        {/* PRODUCTS */}
        <Field
          icon={<Package size={18} />}
          placeholder="Products (comma separated)"
          value={form.products}
          onChange={(v) => setForm({ ...form, products: v })}
        />

        {/* LOCATION */}
        <Field
          icon={<MapPin size={18} />}
          placeholder="Business Location"
          value={form.location}
          onChange={(v) => setForm({ ...form, location: v })}
        />

        {/* LICENSE */}
        <Field
          icon={<FileText size={18} />}
          placeholder="Company License Number"
          value={form.licenseNumber}
          onChange={(v) => setForm({ ...form, licenseNumber: v })}
        />

        {/* GST */}
        <Field
          icon={<ShieldCheck size={18} />}
          placeholder="GST Number"
          value={form.gstNumber}
          onChange={(v) => setForm({ ...form, gstNumber: v })}
        />

        {/* WEBSITE */}
        <Field
          icon={<Globe size={18} />}
          placeholder="Company Website (optional)"
          value={form.website}
          onChange={(v) => setForm({ ...form, website: v })}
        />

        <button
          disabled={loading}
          className="w-full bg-[#0a192f] hover:bg-emerald-600 text-white py-5 rounded-2xl font-black uppercase text-xs tracking-widest flex items-center justify-center gap-3"
        >
          {loading ? (
            <Loader2 className="animate-spin" size={18} />
          ) : (
            <>
              <Send size={16} /> Submit for Review
            </>
          )}
        </button>
      </form>
    </div>
  );
}

/* =========================
   REUSABLE FIELD
========================= */
function Field({
  icon,
  placeholder,
  value,
  onChange,
}: {
  icon: React.ReactNode;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="relative">
      <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400">
        {icon}
      </div>
      <input
        required
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-transparent rounded-2xl outline-none font-semibold focus:border-emerald-500"
      />
    </div>
  );
}
