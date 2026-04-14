import Link from "next/link";
import { IoCloseCircle } from "react-icons/io5";

export default function PaymentCancel() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <IoCloseCircle size={72} className="text-red-400 mx-auto mb-6" />
        <h1 className="text-3xl font-[400] text-[var(--tertiary)] mb-3">
          Payment Cancelled
        </h1>
        <p className="text-gray-300 font-[300] mb-8">
          No worries — your payment was not processed. You can try again
          anytime.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/pricing"
            className="inline-block bg-[#6366f1] text-white px-8 py-3 rounded-full text-sm font-[300] hover:bg-[#6366f1]/80 transition"
          >
            View Plans
          </Link>
          <Link
            href="/"
            className="inline-block border border-[#6366f1] text-[var(--tertiary)] px-8 py-3 rounded-full text-sm font-[300] hover:bg-[#6366f1]/10 transition"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
