import Link from "next/link";
import { CheckCircle, AlertTriangle, ArrowRight, Mail, Clock, Zap } from "lucide-react";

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
    billing?: string;
  }>;
}) {
  const params = await searchParams;
  const { plan, gateway, reference, trxref, billing } = params;

  const planName = plan || "your plan";
  const billingLabel = billing === "annual" ? "Annual" : "Monthly";
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

  let verified = true;
  if (gateway === "paystack") {
    const ref = reference || trxref;
    if (!ref) {
      verified = false;
    } else {
      verified = await verifyPaystack(ref, baseUrl);
    }
  }

  if (!verified) {
    return (
      <main className="bg-[#020108] text-white min-h-screen flex items-center justify-center px-4">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(234,179,8,0.08)_0%,transparent_70%)] pointer-events-none" />
        <div className="relative text-center max-w-lg space-y-6">
          <div className="h-20 w-20 rounded-full bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center mx-auto">
            <AlertTriangle className="w-10 h-10 text-yellow-400" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white">Payment Verification Failed</h1>
          <p className="text-slate-400 font-light leading-relaxed">
            We could not confirm your payment. If you were charged, please contact us immediately at{" "}
            <a href="mailto:info@edoubleone.net" className="text-[#6366f0] hover:text-indigo-400 transition-colors">
              info@edoubleone.net
            </a>{" "}
            and we will resolve it immediately.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center gap-2 bg-[#6366f0] hover:bg-indigo-500 text-white font-bold px-8 py-3 rounded-xl transition-all"
            >
              Try Again
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 border border-white/10 bg-white/5 hover:bg-white/10 text-white font-medium px-8 py-3 rounded-xl transition-all"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-[#020108] text-white min-h-screen flex items-center justify-center px-4 py-20">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(163,230,53,0.06)_0%,transparent_70%)] pointer-events-none" />

      <div className="relative max-w-xl w-full space-y-8">
        {/* Success Card */}
        <div className="bg-[#070514]/90 border border-white/10 rounded-3xl p-10 text-center backdrop-blur-xl shadow-[0_0_60px_rgba(163,230,53,0.08)] space-y-6">
          {/* Icon */}
          <div className="relative mx-auto w-24 h-24">
            <div className="absolute inset-0 rounded-full bg-[#a3e635]/20 animate-ping opacity-40" />
            <div className="relative h-24 w-24 rounded-full bg-[#a3e635]/10 border border-[#a3e635]/30 flex items-center justify-center">
              <CheckCircle className="w-12 h-12 text-[#a3e635]" />
            </div>
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl md:text-4xl font-bold text-white">Payment Successful!</h1>
            <p className="text-slate-400 font-light">
              Welcome to Nextaflow{" "}
              <span className="text-[#a3e635] font-semibold capitalize">{planName}</span>{" "}
              Plan — <span className="text-white/70">{billingLabel} billing</span>
            </p>
          </div>

          {/* Next Steps */}
          <div className="bg-white/[0.03] border border-white/5 rounded-2xl p-6 text-left space-y-4">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500 font-bold mb-4">What happens next</p>
            <div className="flex items-start gap-3">
              <div className="h-8 w-8 rounded-lg bg-[#6366f0]/10 flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4 text-[#6366f0]" />
              </div>
              <div>
                <p className="text-white text-sm font-semibold">Confirmation email sent</p>
                <p className="text-slate-500 text-xs font-light">Check your inbox for your receipt</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="h-8 w-8 rounded-lg bg-[#a3e635]/10 flex items-center justify-center shrink-0">
                <Clock className="w-4 h-4 text-[#a3e635]" />
              </div>
              <div>
                <p className="text-white text-sm font-semibold">Onboarding within 24 hours</p>
                <p className="text-slate-500 text-xs font-light">Our team will reach out with your login credentials</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="h-8 w-8 rounded-lg bg-purple-500/10 flex items-center justify-center shrink-0">
                <Zap className="w-4 h-4 text-purple-400" />
              </div>
              <div>
                <p className="text-white text-sm font-semibold">Go live fast</p>
                <p className="text-slate-500 text-xs font-light">Your system will be ready within one business day</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link
              href="/"
              className="flex-1 inline-flex items-center justify-center gap-2 bg-[#6366f0] hover:bg-indigo-500 text-white font-bold py-3 px-6 rounded-xl transition-all"
            >
              Back to Home <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="flex-1 inline-flex items-center justify-center gap-2 border border-white/10 bg-white/5 hover:bg-white/10 text-white font-medium py-3 px-6 rounded-xl transition-all"
            >
              Contact Us
            </Link>
          </div>
        </div>

        <p className="text-center text-slate-600 text-xs font-light">
          Questions? Email{" "}
          <a href="mailto:info@edoubleone.net" className="text-[#6366f0] hover:text-indigo-400 transition-colors">
            info@edoubleone.net
          </a>
        </p>
      </div>
    </main>
  );
}
