import Link from "next/link";
import { XCircle, ArrowRight, LifeBuoy, RefreshCw } from "lucide-react";

export default function PaymentCancel() {
  return (
    <main className="bg-[#020108] text-white min-h-screen flex items-center justify-center px-4 py-20">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(239,68,68,0.06)_0%,transparent_70%)] pointer-events-none" />

      <div className="relative max-w-lg w-full space-y-8">
        {/* Cancel Card */}
        <div className="bg-[#070514]/90 border border-white/10 rounded-3xl p-10 text-center backdrop-blur-xl shadow-[0_0_60px_rgba(239,68,68,0.06)] space-y-6">
          {/* Icon */}
          <div className="h-24 w-24 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto">
            <XCircle className="w-12 h-12 text-red-400" />
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl md:text-4xl font-bold text-white">Payment Cancelled</h1>
            <p className="text-slate-400 font-light leading-relaxed">
              No worries — your payment was not processed and you have not been charged. You can try again anytime.
            </p>
          </div>

          {/* Info blocks */}
          <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 text-left space-y-4">
            <div className="flex items-start gap-3">
              <div className="h-8 w-8 rounded-lg bg-[#6366f0]/10 flex items-center justify-center shrink-0">
                <RefreshCw className="w-4 h-4 text-[#6366f0]" />
              </div>
              <div>
                <p className="text-white text-sm font-semibold">No charge was made</p>
                <p className="text-slate-500 text-xs font-light">Your card or payment method was not billed</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="h-8 w-8 rounded-lg bg-[#a3e635]/10 flex items-center justify-center shrink-0">
                <LifeBuoy className="w-4 h-4 text-[#a3e635]" />
              </div>
              <div>
                <p className="text-white text-sm font-semibold">Need help choosing a plan?</p>
                <p className="text-slate-500 text-xs font-light">Book a free call — we'll walk you through everything</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link
              href="/pricing"
              className="flex-1 inline-flex items-center justify-center gap-2 bg-[#6366f0] hover:bg-indigo-500 text-white font-bold py-3 px-6 rounded-xl transition-all"
            >
              <RefreshCw className="w-4 h-4" /> View Plans
            </Link>
            <Link
              href="https://link.nextaflow.net/widget/booking/XchFTkMnL0ZY5QnwUtWN"
              target="_blank"
              className="flex-1 inline-flex items-center justify-center gap-2 bg-[#a3e635] hover:bg-lime-400 text-black font-bold py-3 px-6 rounded-xl transition-all"
            >
              Book Free Call <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <Link
            href="/"
            className="inline-block text-slate-500 hover:text-slate-300 text-sm transition-colors underline underline-offset-4"
          >
            Back to Home
          </Link>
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
