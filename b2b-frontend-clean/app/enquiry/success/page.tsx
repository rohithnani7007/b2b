import Link from "next/link";

export default function EnquirySuccess() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="bg-white p-8 rounded-xl border text-center">
        <h1 className="text-2xl font-bold mb-2">Enquiry Sent ✅</h1>

        <Link
          href="/buyer/enquiries"
          className="block bg-orange-500 text-white py-3 rounded-lg mt-4"
        >
          Go to My Enquiries
        </Link>
      </div>
    </main>
  );
}
