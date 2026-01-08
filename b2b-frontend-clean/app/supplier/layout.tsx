"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function SupplierLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    // 🔒 Auth guard
    if (!token || role !== "supplier") {
      router.replace("/supplier-login");
      return;
    }

    // ✅ Allow render
    setReady(true);
  }, [router]);

  // ⛔ Prevent flicker & redirect loop
  if (!ready) return null;

  return <>{children}</>;
}
