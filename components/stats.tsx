import AnimatedStat from "../components/AnimatedStat";

export default function Stats() {
  return (
    <section className="w-full mt-14">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 text-white gap-8">
          <div>
            <h3 className="md:text-3xl text-xl font-[500]">
              <AnimatedStat value="+22M" />
            </h3>
            <p className="mt-2 text-sm text-white/70">leads</p>
            <p className="text-sm text-white/50">managed daily</p>
          </div>

          <div>
            <h3 className="md:text-3xl text-xl font-[500]">
              <AnimatedStat value="$7B" />
            </h3>
            <p className="mt-2 text-sm text-white/70">paid</p>
            <p className="text-sm text-white/50">from lead forms</p>
          </div>

          <div>
            <h3 className="md:text-3xl text-xl font-[500]">
              <AnimatedStat value="+6M" />
            </h3>
            <p className="mt-2 text-sm text-white/70">invoices</p>
            <p className="text-sm text-white/50">paid on Nextaflow</p>
          </div>

          <div>
            <h3 className="md:text-3xl text-xl font-[500]">
              <AnimatedStat value="3x" />
            </h3>
            <p className="mt-2 text-sm text-white/70">revenue</p>
            <p className="text-sm text-white/50">increase from automations</p>
          </div>
        </div>
      </div>
    </section>
  );
}
