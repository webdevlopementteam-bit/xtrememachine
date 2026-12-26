"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FaPlus,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

const specifications = [
  { label: "Shredding Capacity", value: "100 to 1000 kg/hr" },
  { label: "Shredding Material", value: "Plastic" },
  { label: "Brand", value: "Xtreme Machines" },
  { label: "Automation Grade", value: "Automatic" },
  { label: "Machine Type", value: "Automatic" },
  { label: "Shredding Material", value: "Waste" },
];

const applicationBenefits = [
  "Helps reduce the size of bulky plastic waste.",
  "Supports plastic recycling and material recovery operations.",
  "Makes plastic scrap easier to collect and handle.",
  "Helps prepare material for subsequent processing.",
  "Can be selected according to material type and production capacity.",
];

const processedMaterials = [
  "HDPE and LDPE plastic waste",
  "PP plastic scrap",
  "PVC plastic lumps and scrap",
  "Plastic pipes and rejected plastic products",
  "Plastic manufacturing waste",
  "Rigid plastic components",
  "Industrial plastic lumps",
];

const whyChooseItems = [
  {
    title: "1. Manufacturing Experience",
    description:
      "Established in 2008, we have experience in manufacturing industrial rubber and plastic processing machinery.",
  },
  {
    title: "2. In-House Manufacturing Facility",
    description:
      "Our company website highlights a 2,000 sq. yards manufacturing infrastructure equipped for machinery production.",
  },
  {
    title: "3. Quality-Focused Manufacturing",
    description:
      "Our manufacturing processes are supervised by quality professionals to maintain production standards.",
  },
  {
    title: "4. Industrial Machinery Solutions",
    description:
      "We manufacture different types of rubber and plastic processing machinery, including single shaft shredders, dispersion kneaders and filler pelletizing lines.",
  },
  {
    title: "5. Domestic and International Market Reach",
    description:
      "Our machinery serves customers across India and international markets.",
  },
  {
    title: "6. Customer-Specific Requirements",
    description:
      "Share your material type, required output and production requirements with our team to discuss a suitable machine configuration.",
  },
];

const priceFactors = [
  {
    factor: "Processing Capacity",
    matters: "Determines the required output per hour",
  },
  {
    factor: "Material Type",
    matters: "Different plastics require suitable cutting arrangements",
  },
  {
    factor: "Motor Power",
    matters: "Depends on material and production requirements",
  },
  {
    factor: "Blade Configuration",
    matters: "Influences cutting and shredding performance",
  },
  {
    factor: "Machine Size",
    matters: "Depends on the size and volume of material",
  },
];

const applications = [
  "Plastic Recycling Plants: Reducing plastic waste into smaller pieces for further recycling.",
  "Plastic Manufacturing Units: Processing rejected products and production scrap.",
  "Plastic Processing Industries: Preparing plastic materials for subsequent processing.",
  "Waste Management Units: Supporting the handling and processing of suitable plastic waste.",
  "Plastic Granule Manufacturing: Preparing material for further grinding, washing and granule production processes.",
];

const machineryRange = [
  "Single Shaft Shredder",
  "Dispersion Kneader",
  "Filler Pelletizing Lines",
  "Die Face Cutters",
];

export default function PlasticShredderContent({ faqs }) {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <main className="bg-white text-[#333]">
      {/* TOP BANNER */}
      <section className="bg-[#ff5c0a]">
        <div className="mx-auto flex max-w-[1200px] items-center justify-center px-5 py-12 sm:py-14 text-center">
          <h1 className="text-3xl font-bold uppercase leading-tight text-white sm:text-4xl lg:text-5xl">
            Plastic Shredder Machine
          </h1>
        </div>
      </section>

      {/* HERO & SPECIFICATIONS */}
      <section className="bg-[#f5f5f5] py-12 lg:py-16 border-b border-gray-200">
        <div className="max-w-300 mx-auto px-5">
          <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-10 items-start">
            {/* LEFT: PRODUCT IMAGE */}
            <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200">
              <img
                src="/assets/plastic-shredder-machine.webp"
                alt="Plastic Shredder Machine"
                className="w-full h-auto object-cover"
              />
            </div>

            {/* RIGHT: SPECIFICATIONS */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sm:p-8">
              <h2 className="mb-4 text-xl font-bold text-[#222] border-l-4 border-[#E2010E] pl-4">
                Specifications
              </h2>

              <div className="overflow-hidden rounded-lg border border-gray-200">
                <table className="w-full border-collapse">
                  <tbody>
                    {specifications.map((spec, idx) => (
                      <tr
                        key={`${spec.label}-${idx}`}
                        className="border-b border-gray-200 last:border-b-0 odd:bg-[#f9fafb] even:bg-white"
                      >
                        <th className="px-5 py-3.5 text-left text-[15px] font-semibold text-[#222] w-[48%]">
                          {spec.label}
                        </th>
                        <td className="px-5 py-3.5 text-[15px] text-[#555]">
                          {spec.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact-us/"
                  className="inline-flex items-center justify-center rounded bg-[#E2010E] px-6 py-3 text-[15px] font-semibold text-white transition hover:bg-[#b8000b]"
                >
                  Get Best Price
                </Link>
                <Link
                  href="/contact-us/"
                  className="inline-flex items-center justify-center rounded bg-[#082542] px-6 py-3 text-[15px] font-semibold text-white transition hover:bg-[#0B0D26]"
                >
                  Request a Quote
                </Link>
                <a
                  href="tel:+919810322070"
                  className="inline-flex items-center justify-center rounded border border-[#222] px-6 py-3 text-[15px] font-semibold text-[#222] transition hover:bg-[#222] hover:text-white"
                >
                  Talk to Our Experts
                </a>
              </div>
            </div>
          </div>

          {/* FULL-WIDTH TECHNICAL SPECIFICATION IMAGE */}
          <div className="mt-10 bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200">
            <img
              src="/assets/technical_specification_single_shaft.webp"
              alt="Plastic Shredder Machine Technical Specifications"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="py-14 sm:py-16">
        <div className="max-w-300 mx-auto px-5 space-y-14">
          {/* SECTION 1: MANUFACTURER IN INDIA */}
          <div>
            <h2 className="mb-5 border-l-4 border-[#ff5c0a] pl-4 text-2xl sm:text-3xl font-bold text-[#222] leading-tight">
              Plastic Shredder Machine Manufacturer in India – Xtreme Machines
            </h2>
            <div className="space-y-4 text-[17px] leading-8 text-[#555]">
              <p>
                Xtreme Machines is a manufacturer and exporter of industrial
                plastic processing machinery, offering reliable shredding
                solutions for plastic waste processing and recycling
                applications. Our{" "}
                <Link
                  href="/single-shaft-shredder/"
                  className="font-bold text-[#E2010E] underline hover:text-[#ff5c0a]"
                >
                  plastic shredder machine
                </Link>{" "}
                reduces bulky plastic materials into smaller pieces, making them
                easier to handle and process in further manufacturing
                operations.
              </p>
              <p>
                Established in 2008, Xtreme Machines brings experience in
                manufacturing rubber and plastic processing machines. We offer
                industrial single shaft shredding solutions for businesses
                looking for efficient plastic size reduction. Whether you
                operate a plastic recycling plant or a plastic manufacturing
                unit, choosing the right shredding machine can help improve
                material handling and support your production requirements.
              </p>
              <p>
                Looking for a suitable plastic shredder for your business?
                Contact Xtreme Machines to discuss your material type, required
                capacity and machine specifications.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/contact-us/"
                className="inline-flex items-center justify-center rounded bg-[#E2010E] px-6 py-3 text-[15px] font-semibold text-white transition hover:bg-[#b8000b]"
              >
                Get Best Price
              </Link>
              <Link
                href="/contact-us/"
                className="inline-flex items-center justify-center rounded bg-[#ff5c0a] px-6 py-3 text-[15px] font-semibold text-white transition hover:bg-[#e04e04]"
              >
                Request a Quote
              </Link>
              <a
                href="tel:+919810322070"
                className="inline-flex items-center justify-center rounded bg-[#082542] px-6 py-3 text-[15px] font-semibold text-white transition hover:bg-[#0B0D26]"
              >
                Talk to Our Experts
              </a>
            </div>
          </div>

          {/* SECTION 2: WHAT IS A PLASTIC SHREDDER MACHINE */}
          <div>
            <h2 className="mb-5 border-l-4 border-[#ff5c0a] pl-4 text-2xl sm:text-3xl font-bold text-[#222] leading-tight">
              What Is a Plastic Shredder Machine?
            </h2>
            <div className="space-y-4 text-[17px] leading-8 text-[#555]">
              <p>
                A Plastic Shredder Machine is an industrial machine used to cut
                and reduce large plastic materials into smaller pieces for
                recycling and further processing. It helps process different
                forms of plastic waste, including rejected plastic products,
                manufacturing scrap, plastic lumps and other suitable plastic
                materials.
              </p>
              <p>
                The shredded plastic can be collected and transferred to the
                next stage of recycling or processing, depending on the material
                and production requirements.
              </p>
              <p>
                At Xtreme Machines, we manufacture single shaft shredders for
                industrial plastic processing applications. These machines are
                suitable for businesses that need controlled size reduction of
                plastic materials before further processing.
              </p>
            </div>
          </div>

          {/* SECTION 3: INDUSTRIAL SINGLE SHAFT PLASTIC SHREDDER MACHINE */}
          <div>
            <h2 className="mb-5 border-l-4 border-[#ff5c0a] pl-4 text-2xl sm:text-3xl font-bold text-[#222] leading-tight">
              Industrial Single Shaft Plastic Shredder Machine
            </h2>
            <div className="space-y-4 text-[17px] leading-8 text-[#555]">
              <p>
                Xtreme Machines offers industrial single shaft shredding
                solutions designed for plastic size reduction applications. The
                machine uses a rotating cutting system to shred suitable plastic
                materials into smaller pieces.
              </p>
              <p>
                A properly selected plastic waste shredder machine can help
                businesses manage production scrap, reduce the volume of bulky
                plastic waste and prepare material for further recycling
                operations.
              </p>
              <p className="font-semibold text-[#222]">
                Key application benefits:
              </p>
            </div>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {applicationBenefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-3 rounded-md border border-black/5 bg-[#f7f7f7] px-5 py-3.5 text-[16px] text-[#555]"
                >
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#ff5c0a]" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* SECTION 4: MATERIALS PROCESSED */}
          <div>
            <h2 className="mb-5 border-l-4 border-[#ff5c0a] pl-4 text-2xl sm:text-3xl font-bold text-[#222] leading-tight">
              Materials Processed by Plastic Shredder Machine
            </h2>
            <div className="space-y-4 text-[17px] leading-8 text-[#555]">
              <p>
                A plastic shredder can process different types of plastic
                materials, depending on the machine configuration, cutting
                system and material characteristics.
              </p>
              <p className="font-semibold text-[#222]">
                Common industrial applications include:
              </p>
            </div>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {processedMaterials.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-md border border-black/5 bg-[#f7f7f7] px-5 py-3.5 text-[16px] text-[#555]"
                >
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#E2010E]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[17px] leading-8 text-[#555]">
              Final material compatibility should be confirmed with our
              technical team before ordering.
            </p>
            <div className="mt-5">
              <Link
                href="/contact-us/"
                className="inline-flex items-center justify-center rounded bg-[#E2010E] px-6 py-3 text-[15px] font-semibold text-white transition hover:bg-[#b8000b]"
              >
                Get a qoute
              </Link>
            </div>
          </div>

          {/* SECTION 5: WHY CHOOSE XTREME MACHINES */}
          <div>
            <h2 className="mb-5 border-l-4 border-[#ff5c0a] pl-4 text-2xl sm:text-3xl font-bold text-[#222] leading-tight">
              Why Choose Xtreme Machines for Plastic Shredder Machine?
            </h2>
            <div className="space-y-4 text-[17px] leading-8 text-[#555]">
              <p>
                Choosing the right manufacturer is important for long-term
                machine performance and production requirements. Xtreme Machines
                has been working in the rubber and plastic processing machinery
                industry since 2008.
              </p>
              <p className="font-semibold text-[#222]">
                Here is why businesses can consider Xtreme Machines:
              </p>
            </div>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {whyChooseItems.map((item) => (
                <div
                  key={item.title}
                  className="border-t-4 border-[#ff5c0a] bg-[#f7f7f7] p-6"
                >
                  <h3 className="mb-2 text-xl font-bold text-[#222]">
                    {item.title}
                  </h3>
                  <p className="text-[16px] leading-7 text-[#555]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* SECTION 6: PRICE IN INDIA */}
          <div>
            <h2 className="mb-5 border-l-4 border-[#ff5c0a] pl-4 text-2xl sm:text-3xl font-bold text-[#222] leading-tight">
              Plastic Shredder Machine Price in India
            </h2>
            <p className="text-[17px] leading-8 text-[#555]">
              The Plastic Shredder Machine Price depends on several factors,
              including machine capacity, motor power, blade configuration,
              material type and machine specifications.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/contact-us/"
                className="inline-flex items-center justify-center rounded bg-[#E2010E] px-6 py-3 text-[15px] font-semibold text-white transition hover:bg-[#b8000b]"
              >
                Enquire Now
              </Link>
              <Link
                href="/contact-us/"
                className="inline-flex items-center justify-center rounded bg-[#ff5c0a] px-6 py-3 text-[15px] font-semibold text-white transition hover:bg-[#e04e04]"
              >
                Get Latest Price
              </Link>
              <Link
                href="/contact-us/"
                className="inline-flex items-center justify-center rounded bg-[#082542] px-6 py-3 text-[15px] font-semibold text-white transition hover:bg-[#0B0D26]"
              >
                Contact Manufacturer
              </Link>
            </div>

            <p className="mt-6 text-[17px] font-semibold text-[#222]">
              Before purchasing a machine, buyers should consider:
            </p>

            <div className="mt-4 overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
              <table className="w-full border-collapse bg-white">
                <thead>
                  <tr className="bg-black text-white">
                    <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wide">
                      Price Factor
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wide">
                      Why It Matters
                    </th>
                  </tr>
                </thead>
                <tbody className="text-gray-700">
                  {priceFactors.map((row) => (
                    <tr
                      key={row.factor}
                      className="border-b border-gray-200 last:border-b-0 hover:bg-gray-50 transition"
                    >
                      <td className="px-6 py-4 font-semibold text-[#E2010E] w-[35%]">
                        {row.factor}
                      </td>
                      <td className="px-6 py-4 text-[#333]">{row.matters}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-5 space-y-3 text-[17px] leading-8 text-[#555]">
              <p>
                If you are comparing the plastic shredder machine price in
                India, it is important to compare technical specifications along
                with the quotation.
              </p>
              <p>
                Get a customised quotation from Xtreme Machines. Share your
                application and production requirements to discuss the suitable
                machine and pricing.
              </p>
            </div>
          </div>

          {/* SECTION 7: APPLICATIONS */}
          <div>
            <h2 className="mb-5 border-l-4 border-[#ff5c0a] pl-4 text-2xl sm:text-3xl font-bold text-[#222] leading-tight">
              Applications of Plastic Shredder Machine
            </h2>
            <div className="space-y-4 text-[17px] leading-8 text-[#555]">
              <p>
                Plastic shredding is an important step in several industrial
                recycling and manufacturing operations.
              </p>
              <p className="font-semibold text-[#222]">
                Some common applications include:
              </p>
            </div>
            <ul className="mt-4 space-y-3">
              {applications.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-md border border-black/5 bg-[#f7f7f7] px-5 py-3.5 text-[16px] leading-7 text-[#555]"
                >
                  <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[#ff5c0a]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* SECTION 8: PLASTIC PROCESSING MACHINES MANUFACTURER IN INDIA */}
          <div>
            <h2 className="mb-5 border-l-4 border-[#ff5c0a] pl-4 text-2xl sm:text-3xl font-bold text-[#222] leading-tight">
              Plastic Processing Machines Manufacturer in India
            </h2>
            <div className="space-y-4 text-[17px] leading-8 text-[#555]">
              <p>
                Xtreme Machines is involved in manufacturing industrial plastic
                processing machines for different production applications. Our
                product range includes machinery designed for plastic
                compounding, mixing, shredding and related processing
                operations.
              </p>
              <p className="font-semibold text-[#222]">
                Our machinery range includes:
              </p>
            </div>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {machineryRange.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-md border border-black/5 bg-[#f7f7f7] px-5 py-3.5 text-[16px] font-medium text-[#222]"
                >
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#E2010E]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 space-y-4 text-[17px] leading-8 text-[#555]">
              <p>
                As a manufacturer of plastic machinery in India, we focus on
                providing industrial machinery solutions for businesses involved
                in plastic and rubber processing.
              </p>
              <p>
                Whether you need a plastic waste shredder machine or other
                plastic processing equipment, our team can help you understand
                the available machinery options.
              </p>
            </div>
          </div>

          {/* SECTION 9: GET A QUOTE */}
          <div className="rounded-xl bg-[#082542] p-7 sm:p-10 text-white">
            <h2 className="mb-5 text-2xl sm:text-3xl font-bold leading-tight">
              Get a Quote for Plastic Shredder Machine
            </h2>
            <div className="space-y-4 text-[17px] leading-8 text-gray-200">
              <p>
                Looking for an industrial Plastic Shredder Machine for your
                manufacturing or recycling business?
              </p>
              <p>
                Connect with Xtreme Machines to discuss your requirements. Our
                team can help you understand suitable machine configurations
                based on the plastic material you want to process and your
                expected production capacity.
              </p>
              <p>
                Contact Xtreme Machines today for product details, technical
                specifications and pricing.
              </p>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 text-[15px]">
              <a
                href="tel:+919810322070"
                className="flex items-center gap-3 rounded-lg bg-white/10 px-4 py-3 hover:bg-white/15 transition"
              >
                <FaPhoneAlt className="text-[#ff5c0a] shrink-0" />
                <span>Phone: +91 981-032-2070</span>
              </a>
              <a
                href="tel:+919873300087"
                className="flex items-center gap-3 rounded-lg bg-white/10 px-4 py-3 hover:bg-white/15 transition"
              >
                <FaPhoneAlt className="text-[#ff5c0a] shrink-0" />
                <span>Phone: +91 987-330-0087</span>
              </a>
              <a
                href="mailto:info@xtrememachines.in"
                className="flex items-center gap-3 rounded-lg bg-white/10 px-4 py-3 hover:bg-white/15 transition"
              >
                <FaEnvelope className="text-[#ff5c0a] shrink-0" />
                <span>Email: info@xtrememachines.in</span>
              </a>
              <div className="flex items-center gap-3 rounded-lg bg-white/10 px-4 py-3">
                <FaMapMarkerAlt className="text-[#ff5c0a] shrink-0" />
                <span>Location: Mundka, New Delhi, India</span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/contact-us/"
                className="inline-flex items-center justify-center rounded bg-[#E2010E] px-6 py-3 text-[15px] font-semibold text-white transition hover:bg-[#b8000b]"
              >
                Enquire Now
              </Link>
              <Link
                href="/contact-us/"
                className="inline-flex items-center justify-center rounded bg-[#ff5c0a] px-6 py-3 text-[15px] font-semibold text-white transition hover:bg-[#e04e04]"
              >
                Get Latest Price
              </Link>
              <Link
                href="/contact-us/"
                className="inline-flex items-center justify-center rounded bg-white px-6 py-3 text-[15px] font-semibold text-[#082542] transition hover:bg-gray-100"
              >
                Contact Manufacturer
              </Link>
            </div>
          </div>

          {/* SECTION 10: FREQUENTLY ASKED QUESTIONS */}
          <div>
            <h2 className="mb-8 text-2xl sm:text-3xl font-bold text-[#222] leading-tight">
              Frequently Asked Questions
            </h2>

            <div className="border-y border-black/10">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div
                    key={faq.name}
                    className="border-b border-black/10 last:border-b-0"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="flex w-full items-center justify-between gap-5 py-5 text-left cursor-pointer"
                      aria-expanded={isOpen}
                    >
                      <span className="text-[17px] font-bold leading-7 text-[#222]">
                        {index + 1}. {faq.name}
                      </span>
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#ff5c0a] text-white transition-transform duration-300 ${
                          isOpen ? "rotate-45" : ""
                        }`}
                      >
                        <FaPlus className="text-sm" />
                      </span>
                    </button>

                    <div
                      className={`grid transition-all duration-300 ${
                        isOpen
                          ? "grid-rows-[1fr] pb-6 opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-4xl pr-8 text-[17px] leading-8 text-[#555]">
                          {faq.acceptedAnswer.text}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
