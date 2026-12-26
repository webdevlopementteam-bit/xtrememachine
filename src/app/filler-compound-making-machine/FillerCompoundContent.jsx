"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FaPlus,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaGlobe,
} from "react-icons/fa";

const machines = [
  {
    title: "1. 10 HP EVA Filler Compounding Machine",
    images: [
      "/assets/filler-compound/10-hp-eva-filler-compounding-machine-1.webp",
      "/assets/filler-compound/10-hp-eva-filler-compounding-machine-2.webp",
      "/assets/filler-compound/10-hp-eva-filler-compounding-machine-3.webp",
      "/assets/filler-compound/10-hp-eva-filler-compounding-machine-4.webp",
    ],
    alt: "10 HP EVA Filler Compounding Machine",
    description:
      "The 10 HP EVA Filler Compounding Machine is designed for processing EVA-based materials with suitable fillers and additives. It is suitable for manufacturers involved in footwear, EVA products, and other polymer processing applications.",
    specs: [
      { label: "Output Capacity", value: "200 kg/hr" },
      { label: "Machine Type", value: "Automatic" },
      { label: "Mixer Capacity", value: "200 kg" },
      { label: "Capacity", value: "1000 kg/hr" },
      { label: "Power Consumption", value: "10 HP" },
      { label: "Brand", value: "Xtreme Machines" },
      { label: "Country of Origin", value: "Made in India" },
    ],
  },
  {
    title: "2. 250HP PVC Compounding Line",
    images: [
      "/assets/filler-compound/250hp-pvc-compounding-line-1.webp",
      "/assets/filler-compound/250hp-pvc-compounding-line-2.webp",
      "/assets/filler-compound/250hp-pvc-compounding-line-3.webp",
      "/assets/filler-compound/250hp-pvc-compounding-line-4.webp",
    ],
    alt: "250HP PVC Compounding Line",
    description:
      "The 250HP PVC Compounding Line is designed for industrial-scale PVC material processing. It supports manufacturers looking for a compounding solution for PVC-based products and large-scale production requirements.",
    specs: [
      { label: "Output Capacity", value: "100 kg/hr" },
      { label: "Machine Type", value: "Automatic" },
      { label: "Mixer Capacity", value: "100 kg" },
      { label: "Capacity", value: "100-500 kg/hr" },
      { label: "Power Consumption", value: "70-250 HP" },
      { label: "Brand", value: "Xtreme Machines" },
      { label: "Country of Origin", value: "Made in India" },
    ],
  },
  {
    title: "3. PVC Compounding Machine",
    images: [
      "/assets/filler-compound/pvc-compounding-machine-1.webp",
      "/assets/filler-compound/pvc-compounding-machine-2.webp",
      "/assets/filler-compound/pvc-compounding-machine-3.webp",
      "/assets/filler-compound/pvc-compounding-machine-4.webp",
    ],
    alt: "PVC Compounding Machine",
    description:
      "The PVC Compounding Machine is used to mix PVC resin with different fillers, stabilizers, plasticizers, and other additives. It helps manufacturers prepare consistent PVC compounds for applications such as pipes, cables, profiles, and other plastic products.",
    specs: [
      { label: "Output Capacity", value: "200 kg/hr" },
      { label: "Machine Type", value: "Automatic, Semi-Automatic" },
      { label: "Mixer Capacity", value: "200 kg" },
      { label: "Capacity", value: "35 Liter" },
      { label: "Power Consumption", value: "100 HP" },
      { label: "Screw Dia", value: "90 mm" },
      { label: "Main Motor", value: "25 HP" },
      { label: "Die Face Cutter", value: "Under Water" },
      { label: "Production Hour", value: "120-200" },
      { label: "Brand", value: "Xtreme Machines" },
      { label: "Country of Origin", value: "Made in India" },
    ],
  },
  {
    title: "4. 25kW PVC Compounding Machine",
    images: [
      "/assets/filler-compound/25kw-pvc-compounding-machine-1.webp",
      "/assets/filler-compound/25kw-pvc-compounding-machine-2.webp",
      "/assets/filler-compound/25kw-pvc-compounding-machine-3.webp",
    ],
    alt: "25kW PVC Compounding Machine",
    description:
      "The 25kW PVC Compounding Machine is suitable for PVC processing applications that require controlled mixing and efficient material compounding. It can be considered by manufacturers looking for a machine based on their specific production and processing requirements.",
    specs: [
      { label: "Output Capacity", value: "300 kg/hr" },
      { label: "Machine Type", value: "Semi-Automatic" },
      { label: "Mixer Capacity", value: "300 kg" },
      { label: "Power Consumption", value: "0.2 to 0.25 Units/Kg" },
      { label: "Brand", value: "Xtreme Machines" },
      { label: "Country of Origin", value: "Made in India" },
    ],
  },
  {
    title: "5. Semi-Automatic PVC Compounding Machine",
    images: [
      "/assets/filler-compound/semi-automatic-pvc-compounding-machine-1.webp",
      "/assets/filler-compound/semi-automatic-pvc-compounding-machine-2.webp",
      "/assets/filler-compound/semi-automatic-pvc-compounding-machine-3.webp",
      "/assets/filler-compound/semi-automatic-pvc-compounding-machine-4.webp",
    ],
    alt: "Semi-Automatic PVC Compounding Machine",
    description:
      "The Semi-Automatic PVC Compounding Machine is designed for manufacturers who require a combination of automated machine operations and manual process control. It offers a practical solution for PVC compounding applications where production requirements and operating preferences need to be considered.",
    specs: [
      { label: "Output Capacity", value: "500 kg/hr" },
      { label: "Machine Type", value: "Semi-Automatic" },
      { label: "Mixer Capacity", value: "100 kg" },
      { label: "Power Consumption", value: "0.2 to 0.25 Units/Kg" },
      { label: "Brand", value: "Xtreme Machines" },
      { label: "Country of Origin", value: "Made in India" },
    ],
  },
];

const processSteps = [
  {
    title: "Raw Material Feeding",
    text: "Base polymers, fillers, and required additives are measured and fed into the mixing system according to the formulation.",
  },
  {
    title: "Mixing and Dispersion",
    text: "The materials are mixed using a suitable kneader or compounding system to achieve uniform filler distribution.",
  },
  {
    title: "Temperature Management",
    text: "Controlled processing conditions help maintain material quality and prevent overheating during mixing.",
  },
  {
    title: "Extrusion",
    text: "The prepared compound moves through the extrusion system to form a consistent output.",
  },
  {
    title: "Pelletizing",
    text: "The processed material is converted into granules using a suitable die-face cutting arrangement.",
  },
];

const keyFeatures = [
  {
    title: "Uniform Material Mixing",
    text: "Designed to support effective mixing and filler dispersion.",
  },
  {
    title: "Temperature Control",
    text: "Suitable temperature management helps maintain material quality during processing.",
  },
  {
    title: "Industrial Construction",
    text: "Built for demanding rubber and plastic processing environments.",
  },
  {
    title: "Multiple Capacity Options",
    text: "Production capacities are available for different manufacturing requirements.",
  },
  {
    title: "Pelletizing Solutions",
    text: "Die-face cutters are available separately in air and water configurations on demand.",
  },
  {
    title: "Application Flexibility",
    text: "Suitable configurations are available for different polymer types and industrial applications.",
  },
];

const whyChooseItems = [
  {
    title: "Manufacturing Infrastructure",
    text: "Our 2,000 sq. yard manufacturing facility supports industrial machinery production.",
  },
  {
    title: "Quality Control",
    text: "Our quality team monitors manufacturing processes from raw material procurement to final dispatch.",
  },
  {
    title: "Industry Experience",
    text: "We have expertise in developing machinery for different rubber and plastic processing applications.",
  },
  {
    title: "Multiple Production Capacities",
    text: "Solutions are available for small, medium, and large-scale production requirements.",
  },
  {
    title: "Domestic and International Supply",
    text: "We serve customers across India and international markets.",
  },
];

const selectionFactors = [
  {
    title: "Material Compatibility",
    text: "Check whether the machine supports your required polymer, such as PVC, PE, EVA, TPR, PLA, or PBAT.",
  },
  {
    title: "Production Capacity",
    text: "Select the required kg/hr output according to your daily production targets.",
  },
  {
    title: "Filler Requirements",
    text: "Consider the type and percentage of filler used in your formulation.",
  },
  {
    title: "Processing Technology",
    text: "Understand the mixing, extrusion, and pelletizing requirements of your final product.",
  },
  {
    title: "Machine Configuration",
    text: "Discuss suitable equipment and cutting arrangements with the manufacturer.",
  },
];

const headingClass =
  "mb-5 border-l-4 border-[#ff5c0a] pl-4 text-2xl sm:text-3xl font-bold text-[#222] leading-tight";

function ProductGallery({ images, alt }) {
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="flex aspect-[4/3] items-center justify-center bg-white rounded-xl overflow-hidden border border-gray-200">
        <img
          src={images[active]}
          alt={`${alt} - image ${active + 1}`}
          loading="lazy"
          className="max-h-full max-w-full object-contain"
        />
      </div>
      <div className="mt-3 grid grid-cols-4 gap-3">
        {images.map((src, idx) => (
          <button
            key={src}
            type="button"
            onClick={() => setActive(idx)}
            aria-label={`Show ${alt} image ${idx + 1}`}
            className={`aspect-square overflow-hidden rounded-lg border-2 bg-white cursor-pointer transition ${
              active === idx
                ? "border-[#ff5c0a]"
                : "border-gray-200 hover:border-gray-400"
            }`}
          >
            <img
              src={src}
              alt={`${alt} thumbnail ${idx + 1}`}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}

export default function FillerCompoundContent({ faqs }) {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <main className="bg-white text-[#333]">
      {/* TOP BANNER */}
      <section className="bg-[#ff5c0a]">
        <div className="mx-auto flex max-w-[1200px] items-center justify-center px-5 py-12 sm:py-14 text-center">
          <h1 className="text-3xl font-bold uppercase leading-tight text-white sm:text-4xl lg:text-5xl">
            Filler Compound Making Machine
          </h1>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="max-w-300 mx-auto px-5 space-y-14">
          {/* MANUFACTURER INTRO */}
          <div>
            <h2 className={headingClass}>
              Filler Compound Making Machine Manufacturer
            </h2>
            <div className="space-y-4 text-[17px] leading-8 text-[#555]">
              <p>
                Are you looking for a reliable Filler Compound Making Machine
                for plastic, rubber, PVC, EVA, or other polymer processing
                applications? Xtreme Machines offers advanced filler
                compounding solutions designed to deliver uniform mixing,
                effective filler dispersion, and consistent production quality.
                Our{" "}
                <Link
                  href="/pelletizing-line-compounding-line/"
                  className="font-bold text-[#E2010E] underline hover:text-[#ff5c0a]"
                >
                  compounding lines
                </Link>{" "}
                are suitable for processing different polymers with fillers
                such as calcium carbonate, talc, and other additives. Whether
                you are setting up a new production unit or upgrading your
                existing manufacturing facility, we provide machinery solutions
                according to your production requirements.
              </p>
              <p>
                As an experienced manufacturer of rubber and plastic processing
                machinery, Xtreme Machines focuses on machine performance,
                production efficiency, and long-term operational reliability.
                Contact our team to discuss your application, required output
                capacity, and machine configuration.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/contact-us/"
                className="inline-flex items-center justify-center rounded bg-[#E2010E] px-6 py-3 text-[15px] font-semibold text-white transition hover:bg-[#b8000b]"
              >
                Get Best Price
              </Link>
              <a
                href="tel:+919810322070"
                className="inline-flex items-center justify-center rounded bg-[#082542] px-6 py-3 text-[15px] font-semibold text-white transition hover:bg-[#0B0D26]"
              >
                Talk to Our Experts
              </a>
            </div>
          </div>

          {/* TYPES OF MACHINES */}
          <div>
            <h2 className={headingClass}>
              Types of Filler Compound Making Machines Offered by Xtreme
              Machines
            </h2>
            <p className="text-[17px] leading-8 text-[#555]">
              Different polymers require different processing conditions.
              Xtreme Machines provides specialized compounding solutions for
              various industrial requirements.
            </p>

            <div className="mt-8 space-y-10">
              {machines.map((machine) => (
                <article
                  key={machine.title}
                  className="rounded-xl border border-gray-200 bg-[#f5f5f5] p-5 sm:p-7 shadow-sm"
                >
                  <h3 className="mb-5 text-xl sm:text-2xl font-bold text-[#222]">
                    {machine.title}
                  </h3>
                  <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-8 items-start">
                    <ProductGallery images={machine.images} alt={machine.alt} />

                    <div>
                      <p className="mb-5 text-[16px] leading-7 text-[#555]">
                        {machine.description}
                      </p>
                      <h4 className="mb-3 text-lg font-bold text-[#222] border-l-4 border-[#E2010E] pl-3">
                        Technical Specifications
                      </h4>
                      <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
                        <table className="w-full border-collapse">
                          <tbody>
                            {machine.specs.map((spec) => (
                              <tr
                                key={spec.label}
                                className="border-b border-gray-200 last:border-b-0 odd:bg-[#f9fafb] even:bg-white"
                              >
                                <th className="px-4 py-3 text-left text-[15px] font-semibold text-[#222] w-[48%]">
                                  {spec.label}
                                </th>
                                <td className="px-4 py-3 text-[15px] text-[#555]">
                                  {spec.value}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>

                  {/* CALL US AND GET A QUOTE */}
                  <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-lg bg-[#082542] px-5 py-4">
                    <p className="text-[17px] font-semibold text-white">
                      Call us and Get a Quote
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <a
                        href="tel:+919810322070"
                        className="inline-flex items-center gap-2 rounded bg-[#ff5c0a] px-5 py-2.5 text-[15px] font-semibold text-white transition hover:bg-[#e04e04]"
                      >
                        <FaPhoneAlt className="text-sm" />
                        Call Us
                      </a>
                      <Link
                        href="/contact-us/"
                        className="inline-flex items-center justify-center rounded bg-[#E2010E] px-5 py-2.5 text-[15px] font-semibold text-white transition hover:bg-[#b8000b]"
                      >
                        Get a Quote
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* HOW IT WORKS */}
          <div>
            <h2 className={headingClass}>
              How Does a Filler Compound Making Machine Work?
            </h2>
            <p className="text-[17px] leading-8 text-[#555]">
              A filler compounding line follows a systematic process to convert
              raw materials into a usable compound. The process generally
              involves the following stages:
            </p>
            <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {processSteps.map((step, idx) => (
                <li
                  key={step.title}
                  className="border-t-4 border-[#ff5c0a] bg-[#f7f7f7] p-6"
                >
                  <h3 className="mb-2 text-lg font-bold text-[#222]">
                    {idx + 1}. {step.title}
                  </h3>
                  <p className="text-[16px] leading-7 text-[#555]">
                    {step.text}
                  </p>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-[17px] leading-8 text-[#555]">
              The final product can be used in different plastic, rubber,
              cable, packaging, and industrial manufacturing applications.
            </p>
          </div>

          {/* KEY FEATURES */}
          <div>
            <h2 className={headingClass}>
              Key Features of Our Filler Compounding Machines
            </h2>
            <p className="text-[17px] leading-8 text-[#555]">
              Choosing the right machinery can improve production consistency
              and simplify daily manufacturing operations. Xtreme Machines
              focuses on practical machine features that support industrial
              processing requirements.
            </p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {keyFeatures.map((item) => (
                <li
                  key={item.title}
                  className="flex items-start gap-3 rounded-md border border-black/5 bg-[#f7f7f7] px-5 py-3.5 text-[16px] leading-7 text-[#555]"
                >
                  <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[#E2010E]" />
                  <span>
                    <strong className="text-[#222]">{item.title}:</strong>{" "}
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* WHY CHOOSE */}
          <div>
            <h2 className={headingClass}>
              Why Choose Xtreme Machines as Your Filler Compound Making
              Machine Manufacturer?
            </h2>
            <div className="space-y-4 text-[17px] leading-8 text-[#555]">
              <p>
                Selecting an experienced machinery manufacturer is important for
                maintaining production quality and reducing operational
                challenges. Xtreme Machines is a trusted name in rubber and
                plastic processing machinery, offering compounding lines, filler
                pelletizing lines,{" "}
                <Link
                  href="/dispersion-kneader-machine/"
                  className="font-bold text-[#E2010E] underline hover:text-[#ff5c0a]"
                >
                  dispersion kneaders
                </Link>
                , and other industrial equipment.
              </p>
              <p className="font-semibold text-[#222]">
                Here is why manufacturers consider Xtreme Machines:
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
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-5 text-[17px] leading-8 text-[#555]">
              As a dedicated Filler Compound Making Machine Manufacturer, we
              focus on providing suitable machinery solutions based on the
              specific production needs of our customers.
            </p>
          </div>

          {/* HOW TO SELECT */}
          <div>
            <h2 className={headingClass}>
              How to Select the Right Filler Compound Making Machine?
            </h2>
            <p className="text-[17px] leading-8 text-[#555]">
              Before purchasing a machine, consider a few important factors:
            </p>
            <div className="mt-4 overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
              <table className="w-full border-collapse bg-white">
                <thead>
                  <tr className="bg-black text-white">
                    <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wide">
                      Factor
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wide">
                      What to Consider
                    </th>
                  </tr>
                </thead>
                <tbody className="text-gray-700">
                  {selectionFactors.map((row) => (
                    <tr
                      key={row.title}
                      className="border-b border-gray-200 last:border-b-0 hover:bg-gray-50 transition"
                    >
                      <td className="px-6 py-4 font-semibold text-[#E2010E] w-[35%]">
                        {row.title}
                      </td>
                      <td className="px-6 py-4 text-[#333]">{row.text}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-5 text-[17px] leading-8 text-[#555]">
              Sharing these details with your supplier can help you select the
              right machine for your manufacturing setup.
            </p>
          </div>

          {/* GET A QUOTE */}
          <div className="rounded-xl bg-[#082542] p-7 sm:p-10 text-white">
            <h2 className="mb-5 text-2xl sm:text-3xl font-bold leading-tight">
              Get the Right Filler Compound Making Machine from Xtreme Machines
            </h2>
            <div className="space-y-4 text-[17px] leading-8 text-gray-200">
              <p>
                Looking for a dependable Filler Compound Making Machine
                Manufacturer for your industrial production requirements?
                Xtreme Machines provides compounding solutions for different
                polymer processing applications, with multiple capacity options
                and suitable machine configurations.
              </p>
              <p>
                Whether you need a PVC, EVA, PE, TPR, or bio-polymer filler
                compounding line, our team can help you identify a suitable
                solution.
              </p>
              <p>
                Contact Xtreme Machines today to discuss your machine
                requirements and get a quotation.
              </p>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 text-[15px]">
              <a
                href="https://www.xtrememachines.in/"
                className="flex items-center gap-3 rounded-lg bg-white/10 px-4 py-3 hover:bg-white/15 transition"
              >
                <FaGlobe className="text-[#ff5c0a] shrink-0" />
                <span>Website: https://www.xtrememachines.in/</span>
              </a>
              <a
                href="mailto:info@xtrememachines.in"
                className="flex items-center gap-3 rounded-lg bg-white/10 px-4 py-3 hover:bg-white/15 transition"
              >
                <FaEnvelope className="text-[#ff5c0a] shrink-0" />
                <span>Email: info@xtrememachines.in</span>
              </a>
              <div className="flex items-center gap-3 rounded-lg bg-white/10 px-4 py-3">
                <FaPhoneAlt className="text-[#ff5c0a] shrink-0" />
                <span>
                  Phone:{" "}
                  <a href="tel:+919810322070" className="hover:underline">
                    +91 981-032-2070
                  </a>{" "}
                  /{" "}
                  <a href="tel:+919873300087" className="hover:underline">
                    +91 987-330-0087
                  </a>
                </span>
              </div>
              <div className="flex items-center gap-3 rounded-lg bg-white/10 px-4 py-3">
                <FaMapMarkerAlt className="text-[#ff5c0a] shrink-0" />
                <span>
                  Address: Swarn Park, Mundka, Rohtak Road, New Delhi – 110041,
                  India.
                </span>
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
            </div>
          </div>

          {/* FAQ */}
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
