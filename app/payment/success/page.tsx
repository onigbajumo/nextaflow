import Link from "next/link";
import { IoCheckmarkCircle, IoWarningOutline } from "react-icons/io5";

async function verifyPaystack(reference: string, baseUrl: string) {
  try {
    const res = await fetch(
      `${baseUrl}/api/paystack/verify?reference=${reference}`,
      { cache: "no-store" }
    );
    return res.ok;
  } catch {
    return false;
  }
}

export default async function PaymentSuccess({
  searchParams,
}: {
  searchParams: Promise<{
    plan?: string;
    gateway?: string;
    reference?: string;
    trxref?: string;
  }>;
}) {
  const params = await searchParams;
  const { plan, gateway, reference, trxref } = params;

  const planName = plan || "your plan";
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

  // Paystack: verify transaction and send emails
  let verified = true;
  if (gateway === "paystack") {
    const ref = reference || trxref;
    if (!ref) {
      verified = false;
    } else {
      verified = await verifyPaystack(ref, baseUrl);
    }
  }

  // USD payment links: admin was already notified at form submit time
  // Just show success

  if (!verified) {
    return (
      <section className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <IoWarningOutline size={72} className="text-yellow-400 mx-auto mb-6" />
          <h1 className="text-3xl font-[400] text-[var(--tertiary)] mb-3">
            Payment Verification Failed
          </h1>
          <p className="text-gray-300 font-[300] mb-8">
            We could not confirm your payment. If you were charged, please
            contact us at{" "}
            <a
              href="mailto:info@edoubleone.net"
              className="text-[#6366f1] underline"
            >
              info@edoubleone.net
            </a>{" "}
            and we will resolve it immediately.
          </p>
          <Link
            href="/pricing"
            className="inline-block border border-[#6366f1] text-[var(--tertiary)] px-8 py-3 rounded-full text-sm font-[300] hover:bg-[#6366f1]/10 transition"
          >
            Try Again
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <IoCheckmarkCircle
          size={72}
          className="text-[var(--primary)] mx-auto mb-6"
        />
        <h1 className="text-3xl font-[400] text-[var(--tertiary)] mb-3">
          Payment Successful!
        </h1>
        <p className="text-gray-300 font-[300] mb-2">
          Welcome to Nextaflow{" "}
          <span className="text-[var(--primary)] font-[500] capitalize">
            {planName}
          </span>{" "}
          Plan.
        </p>
        <p className="text-gray-400 font-[300] text-sm mb-2">
          A confirmation email has been sent to your inbox.
        </p>
        <p className="text-gray-400 font-[300] text-sm mb-8">
          Our team will reach out within 24 hours to complete your onboarding
          and send your login credentials.
        </p>
        <Link
          href="/"
          className="inline-block border border-[#6366f1] text-[var(--tertiary)] px-8 py-3 rounded-full text-sm font-[300] hover:bg-[#6366f1]/10 transition"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
}
