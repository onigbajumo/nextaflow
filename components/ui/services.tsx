import { services } from "@/utils/constant";
import { AnimatedItem } from "../animatedItem";
import Image from "next/image";
import Title from "../title";
import Button from "../button";
import Link from "next/link";


export default function Services() {
  return (
    <section className="py-24">
      <div className="text-center">
        <Title text="Our Services" />
        <AnimatedItem index={0} delay={0.05}>
          <p className="text-(--tertiary) lg:text-4xl text-2xl font-[400] mb-10 md:max-w-2xl mx-auto">
            The All-In-One Growth Engine to Automate, Advertise, and Scale Your
            Business
          </p>
        </AnimatedItem>
      </div>
      <div className="max-w-7xl mx-auto md:px-6 xl:px-12 px-4 grid lg:grid-cols-3 md:grid-cols-2 gap-6">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-white/3 rounded-2xl md:p-6 p-4 shadow-lg flex flex-col justify-between transition-all
              duration-500
              ease-in-out
              hover:-translate-y-2 hover:shadow-xl
              hover:border-gray-400 group"
          >
            {/* IMAGE */}
            <Image
              width={200}
              height={200}
              src={service.image}
              alt={service.title}
              className="w-full h-48 object-cover rounded-xl mb-4"
            />

            <div>
              {/* Title */}
              <div className="mb-2">
                <h3 className="text-[20px] text-[var(--tertiary)] font-[400]">
                  {service.title}
                </h3>
              </div>

              <h4 className="text-gray-300 text-md font-[300] mb-3">
                {service.subtitle}
              </h4>

              <p className="text-gray-300 font-[200] mb-4">
                {service.description}
              </p>

              {/* Items (only render if they exist) */}
              {service.items && (
                <ul className="list-disc list-inside text-gray-300 font-[200] space-y-2 mb-4">
                  {service.items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              )}

              {/* Paragraph AFTER items */}
              {service.paragraph && (
                <p className="text-gray-300 mb-6 font-[200]">
                  {service.paragraph}
                </p>
              )}
            </div>

            {/* Button */}
            <Link href="https://link.nextaflow.net/widget/booking/XchFTkMnL0ZY5QnwUtWN">
              <Button
                variant="outline"
                className="text-[var(--tertiary)] w-full"
              >
                Book a Demo
              </Button>
            </Link>
          </div>
        ))}
      </div>
      <hr className="border-t border-white/7 my-12" />
    </section>
  );
}
