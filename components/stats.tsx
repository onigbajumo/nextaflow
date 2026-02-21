import { useEffect, useState } from "react";

function useCounter(target: number, duration: number = 1500) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;
    setCount(0);

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;

      const progress = timestamp - startTime;
      const progressRatio = Math.min(progress / duration, 1);

      setCount(Math.floor(progressRatio * target));

      if (progress < duration) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [target, duration]);

  return count;
}
export default function Stats() {
  const leads = useCounter(22000000);
  const paid = useCounter(7000000000);
  const invoices = useCounter(6000000);
  const revenue = useCounter(3);

  return (
    <section className="w-full mt-14">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 text-white gap-8">
          {/* Stat 1 */}
          <div>
            <h3 className="md:text-3xl text-xl font-[500]">
              +{(leads / 1000000).toFixed(0)}M
            </h3>
            <p className="mt-2 text-sm text-white/70">leads</p>
            <p className="text-sm text-white/50">managed daily</p>
          </div>

          {/* Stat 2 */}
          <div>
            <h3 className="md:text-3xl text-xl font-[500]">
              ${(paid / 1000000000).toFixed(0)}B
            </h3>
            <p className="mt-2 text-sm text-white/70">paid</p>
            <p className="text-sm text-white/50">from lead forms</p>
          </div>

          {/* Stat 3 */}
          <div>
            <h3 className="md:text-3xl text-xl font-[500]">
              +{(invoices / 1000000).toFixed(0)}M
            </h3>
            <p className="mt-2 text-sm text-white/70">invoices</p>
            <p className="text-sm text-white/50">paid on Nextaflow</p>
          </div>

          {/* Stat 4 */}
          <div>
            <h3 className="md:text-3xl text-xl font-[500]">{revenue}x</h3>
            <p className="mt-2 text-sm text-white/70">revenue </p>
            <p className="text-sm text-white/50">increase from automations</p>
          </div>
        </div>
      </div>
    </section>
  );
}
