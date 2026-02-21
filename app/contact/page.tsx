"use client";
import Form from "@/components/form";
import RightContact from "@/components/rightContact";
import Title from "@/components/title";

export default function Contact() {
  return (
    <section className="py-20 pt-[10rem]">
      <div className="flex justify-center pb-10">
        <Title text="Contact Us" />
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-start md:mx-6 mx-4">
        {/* LEFT - CONTACT FORM */}
        <div className="bg-white/3 rounded-2xl md:p-6 p-4">
          <h2 className="text-2xl font-[500] mb-8 text-(--primary)">
            Get In Touch
          </h2>
          {/* form */}
          <Form />
        </div>
        {/* RIGHT - CONTACT INFO */}
        <RightContact />
      </div>
    </section>
  );
}
