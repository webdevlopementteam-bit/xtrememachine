import PlasticShredderContent from "./PlasticShredderContent";

export const metadata = {
  title: "Best Plastic Shredder Machine Manufacturer | Xtreme Machines",
  description:
    "Xtreme Machines manufactures industrial Plastic Shredder Machines for efficient plastic waste processing. Explore reliable shredding solutions for recycling and get a quote today!",
  keywords: [
    "Plastic Shredder Machine",
    "Plastic Shredder Machine Price",
    "plastic waste shredder machine",
    "plastic machinery india",
    "plastic processing machines Shredding Machine",
    "Lumps Shredder Machine",
    "industrial shredder machine",
    "industrial paper shredder machine",
    "industrial shredder for sale",
  ],
  alternates: {
    canonical: "https://www.xtrememachines.in/plastic-shredder-machine/",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is a Plastic Shredder Machine and how does it work?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A Plastic Shredder Machine is used to cut bulky plastic waste into smaller pieces. It uses rotating blades to shred plastic materials, making them easier to handle, recycle and process further.",
      },
    },
    {
      "@type": "Question",
      name: "Which types of plastic can be processed in a Plastic Shredder Machine?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Depending on machine configuration, it can process HDPE, LDPE, PP, PVC, plastic lumps, pipes, rejected products and industrial plastic scrap.",
      },
    },
    {
      "@type": "Question",
      name: "What is the price of a Plastic Shredder Machine in India?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The price depends on machine capacity, motor power, blade configuration, material type and technical specifications. Contact Xtreme Machines for a customised quotation.",
      },
    },
    {
      "@type": "Question",
      name: "How do I choose the right Plastic Shredder Machine for my business?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Consider the type of plastic waste, material size, required processing capacity, desired output size, motor power and production requirements before selecting a machine.",
      },
    },
    {
      "@type": "Question",
      name: "What is the difference between a single shaft and double shaft plastic shredder?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A single shaft shredder uses one rotating shaft with cutting blades, while a double shaft shredder uses two rotating shafts. The right option depends on the plastic material, feeding requirements and shredding application.",
      },
    },
    {
      "@type": "Question",
      name: "Can a Plastic Shredder Machine be used for plastic recycling?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. It reduces plastic waste into smaller pieces that can be sent for further recycling processes such as washing, grinding and pelletizing.",
      },
    },
    {
      "@type": "Question",
      name: "What factors affect the capacity of a plastic waste shredder machine?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Processing capacity depends on plastic material, material size, bulk density, blade configuration, motor power and machine design.",
      },
    },
    {
      "@type": "Question",
      name: "What is the difference between a plastic shredder and a plastic grinder?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A plastic shredder is generally used for initial size reduction of bulky plastic waste, whereas a plastic grinder reduces the material into smaller and more uniform particles.",
      },
    },
    {
      "@type": "Question",
      name: "Where can I buy an industrial Plastic Shredder Machine in India?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can contact Xtreme Machines, a plastic processing machinery manufacturer and exporter based in Mundka, New Delhi, for product details and pricing.",
      },
    },
    {
      "@type": "Question",
      name: "What should I check before purchasing a plastic shredder machine?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Check the machine's processing capacity, motor power, blade quality, material compatibility, output requirements, maintenance needs and manufacturer support before purchasing.",
      },
    },
  ],
};

export default function PlasticShredderMachinePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <PlasticShredderContent faqs={faqSchema.mainEntity} />
    </>
  );
}
