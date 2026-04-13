import { privacy } from "@/utils/constant";

export default function PrivacyPolicy() {
  
  return (
    <section className="pt-16">
      <div className="rounded-2xl md:px-6 xl:px-12 px-4 pt-14">
        <h1 className="md:text-3xl text-xl font-[500] text-(--primary) my-4">
          Privacy Policy
        </h1>

        <p className="text-gray-300 font-[300] mb-10 md:text-[17px] text-[15px] leading-relaxed">
          At Nextaflow, we collect information necessary to provide our business
          automation, CRM, and customer relationship management services. We
          gather information including:
        </p>

        {privacy.map((section, index) => (
          <div key={index} className="mb-10">
            <h2 className="md:text-[23px] md:text-[17px] font-[500] text-(--tertiary) mb-3">
              {section.title}
            </h2>

            {section.description && (
              <p className="text-gray-300 md:text-[17px] text-[15px] font-[300] mb-4 leading-relaxed">
                {section.description}
              </p>
            )}

            {section.paragraph && (
              <p className="text-gray-300 mb-4 md:text-[17px] text-[15px] leading-relaxed font-[300]">
                {section.paragraph}
              </p>
            )}

            {section.type === "list" && section.content && (
              <ul className="list-disc pl-6 space-y-2 text-gray-300 md:text-[17px] text-[15px] font-[300]">
                {section.content.map((item, i) => (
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
