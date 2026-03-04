import AnimatedStat from "../components/AnimatedStat";

export default function Stats() {
  return (
    <section className="w-full mt-20">
      <div className="max-w-7xl mx-auto md:px-6 px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 text-white gap-8">
          <div>
            <h3 className="md:text-3xl text-xl font-[500]">
              <AnimatedStat value="+1000K" />
            </h3>
            <p className="mt-2 text-sm text-white/70">leads</p>
            <p className="text-sm text-white/50">managed daily</p>
          </div>

          <div>
            <h3 className="md:text-3xl text-xl font-[500]">
              <AnimatedStat value="$10K" />
            </h3>
            <p className="mt-2 text-sm text-white/70">paid</p>
            <p className="text-sm text-white/50">from lead forms</p>
          </div>

          <div>
            <h3 className="md:text-3xl text-xl font-[500]">
              <AnimatedStat value="+6K" />
            </h3>
            <p className="mt-2 text-sm text-white/70">invoices</p>
            <p className="text-sm text-white/50">paid on Nextaflow</p>
          </div>

          <div>
            <h3 className="md:text-3xl text-xl font-[500]">
              <AnimatedStat value="10X" />
            </h3>
            <p className="mt-2 text-sm text-white/70">revenue</p>
            <p className="text-sm text-white/50">increase from automations</p>
          </div>
        </div>
      </div>
    </section>
  );
}
