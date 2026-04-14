import { terms } from "@/utils/constant";

export default function TermsOfService() {
  

  return (
    <section className="pt-16">
      <div className="md:px-6 xl:px-12 px-4">
        <h1 className="md:text-3xl font-[500] text-xl text-(--primary) pt-14 pb-6">
          Terms of Service
        </h1>

        {terms.map((section, index) => (
          <div key={index} className="mb-10">
            <h2 className="md:text-[23px] text-[17px] font-[500] text-(--tertiary) mb-3">
              {section.title}
            </h2>

            {section.content.map((paragraph, i) => (
              <p
                key={i}
                className={`text-gray-300 font-[300] mb-3 leading-relaxed md:text-[17px] text-[15px] ${
                  section.content.length > 1
                    ? "pl-2 list-disc before:content-['•'] before:text-gray-300 before:mr-2 before:inline-block"
                    : ""
                }`}
              >
                {paragraph}
              </p>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
