import Link from "next/link";

export default function SupplierDashboard() {
  return (
    <main className="p-10">
      <h1 className="text-2xl font-bold">Supplier Dashboard</h1>

      <div className="mt-6 space-y-3">
        <Link href="/supplier/products" className="btn">
          My Products
        </Link>

        <Link href="/supplier/enquiries" className="btn-outline">
          Enquiries
        </Link>
      </div>
    </main>
  );
}
