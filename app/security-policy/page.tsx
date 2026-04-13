import { security } from "@/utils/constant";

export default function SecurityPolicy() {
 
  return (
    <section className="pt-16">
      <div className="md:px-6 xl:px-12 px-4">
        <h1 className="text-3xl font-semibold text-(--primary) pt-14 pb-6">
          Security Policy
        </h1>

        {security.map((section, index) => (
          <div key={index} className="mb-12">
            <h2 className="md:text-[23px] text-[17px] font-[500] text-(--tertiary) mb-4">
              {section.title}
            </h2>

            {section.description && (
              <p className="text-gray-300 md:text-[17px] text-[15px] mb-4 font-[300]">
                {section.description}
              </p>
            )}

            {section.paragraph && (
              <p className="text-gray-300 md:text-[17px] text-[15px] mb-4 leading-relaxed font-[300]">
                {section.paragraph}
              </p>
            )}

            {section.list && (
              <ul className="list-disc pl-6 space-y-2 text-gray-300 md:text-[17px] text-[15px] font-[300]">
                {section.list.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
