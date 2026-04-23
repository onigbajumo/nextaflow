import Link from "next/link";

export default function BookCallPage() {
  return (
    <main className="min-h-screen bg-[#070612] px-6 py-24 text-white">
      <div className="mx-auto flex w-full max-w-3xl flex-col items-start gap-6">
        <h1 className="text-4xl font-medium leading-tight md:text-5xl">
          Book A Free Call
        </h1>
        <p className="max-w-xl text-lg leading-relaxed text-white/80">
          Schedule your free strategy call and let&apos;s map the best AI
          automation path for your business.
        </p>
        <Link
          href="https://link.nextaflow.net/widget/booking/XchFTkMnL0ZY5QnwUtWN"
          className="rounded-full bg-white px-6 py-3 text-[#070612] transition-opacity duration-300 hover:opacity-90"
        >
          Open Booking Calendar
        </Link>
      </div>
    </main>
  );
}
