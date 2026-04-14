"use client";

import { features } from "@/utils/constant";
import { IoCheckmarkCircle } from "react-icons/io5";
import { useIsNigeria } from "@/hooks/useIsNigeria";

export default function ValueComparison() {
  const { isNigeria } = useIsNigeria();

  return (
    <section className="md:py-20 py-16">
      <div className="max-w-6xl mx-auto text-center md:px-6 px-4">
        <p className="text-[#6366f1] tracking-widest text-sm font-light uppercase mb-2">
          Value Comparison
        </p>

        <h2 className="text-2xl md:text-4xl font-light text-[var(--tertiary)] mb-4">
          Stop Wasting Money on 15+ Different Tools
        </h2>

        <p className="text-gray-400 md:text-lg mb-14 font-light">
          Nextaflow replaces all these expensive platforms, saving you over{" "}
          {isNigeria ? "₦2,000,000" : "$1,500"} every single month.
        </p>

        <div className="text-left overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-gray-400 text-sm whitespace-nowrap">
                <th className="py-4 px-4 text-left font-light">FEATURES</th>
                <th className="py-4 px-4 text-left font-light">REPLACES</th>
                <th className="py-4 px-4 text-left font-light">OTHER TOOLS</th>
                <th className="py-4 px-4 text-left font-light">NEXTAFLOW</th>
              </tr>
            </thead>

            <tbody>
              {features.map((item, index) => {
                const isLast = index === features.length - 1;

                return (
                  <tr
                    key={index}
                    className={`border-b border-white/10 transition ${
                      !isLast ? "hover:bg-white/5" : ""
                    }`}
                  >
                    {/* Feature */}
                    <td
                      className={`py-4 px-4 md:text-sm text-[12px] whitespace-nowrap ${
                        isLast
                          ? "text-white text-base font-semibold"
                          : "text-gray-300"
                      }`}
                    >
                      {item.name}
                    </td>

                    {/* Replaces */}
                    <td className="py-4 px-4">
                      {!isLast && item.replaces && (
                        <span className="bg-gray-200 text-gray-700 px-3 py-1 rounded-full md:text-xs text-sm font-[400] whitespace-nowrap">
                          {item.replaces}
                        </span>
                      )}
                    </td>

                    {/* Other Tools Price */}
                    <td
                      className={`py-4 px-4 ${
                        isLast
                          ? "text-[#6366f1] md:text-lg text-md font-bold"
                          : "text-[#6366f1] md:text-sm text-[12px] font-semibold"
                      }`}
                    >
                      {isNigeria ? item.priceNGN : item.price}
                    </td>

                    {/* Nextaflow Column */}
                    <td className="py-4 px-4">
                      {isLast ? (
                        <span className="text-[var(--primary)] md:text-lg text-md font-bold">
                          {isNigeria ? "₦50,000/mo" : "$97/mo"}
                        </span>
                      ) : (
                        <IoCheckmarkCircle
                          size={22}
                          className="text-[var(--primary)]"
                        />
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <h2 className="text-[var(--tertiary)] text-center mt-10 font-[400] text-md md:text-xl px-4 md:px-0">
        <span className="text-[#6366f1]">
          Save Over {isNigeria ? "₦2,000,000" : "$1,500"} Monthly
        </span>{" "}
        with the Nextaflow All-In-One System!
      </h2>

      <hr className="border-t border-white/10 my-12 max-w-5xl mx-auto" />
    </section>
  );
}
