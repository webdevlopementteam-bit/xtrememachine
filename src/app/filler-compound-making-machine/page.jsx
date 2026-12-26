import FillerCompoundContent from "./FillerCompoundContent";

export const metadata = {
  title: "Best Filler Compound Making Machine Manufacturer | Xtreme Machines",
  description:
    "Looking for a Filler Compound Making Machine? Xtreme Machines offers EVA and PVC compounding making machines for industrial production. Contact us now!",
  keywords: [
    "Filler Compound making machine",
    "Filler Compound Making Machine Manufacturer",
    "10 HP EVA Filler Compounding Machine",
    "250HP PVC Compounding Line",
    "PVC Compounding Machine",
    "25kW PVC Compounding Machine",
    "Semi-Automatic PVC Compounding Machine",
  ],
  alternates: {
    canonical: "https://www.xtrememachines.in/filler-compound-making-machine/",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the price of a Filler Compound Making Machine in India?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The price of a Filler Compound Making Machine in India depends on its capacity, motor power, automation level, material compatibility and production requirements. Share your material, filler percentage and target output with Xtreme Machines to get an accurate quotation.",
      },
    },
    {
      "@type": "Question",
      name: "Which company manufactures Filler Compound Making Machines in India?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Xtreme Machines is a manufacturer of plastic and rubber processing machinery in India. Its range includes EVA filler compounding machines and PVC compounding machines for industrial applications.",
      },
    },
    {
      "@type": "Question",
      name: "Where can I buy a Filler Compound Making Machine in India?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can buy a Filler Compound Making Machine from Xtreme Machines. Contact the company with your production requirements to get suitable machine options, technical specifications and pricing.",
      },
    },
    {
      "@type": "Question",
      name: "What materials can a Filler Compound Making Machine process?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A Filler Compound Making Machine can process polymers such as EVA and PVC mixed with fillers and additives. Material compatibility depends on the machine's configuration.",
      },
    },
    {
      "@type": "Question",
      name: "What is the production capacity of a Filler Compound Making Machine?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The production capacity of a Filler Compound Making Machine varies with machine design, motor power, material type and formulation. Xtreme Machines offers different options for different industrial output requirements.",
      },
    },
    {
      "@type": "Question",
      name: "Which industries use Filler Compound Making Machines?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Filler Compound Making Machines are used in polymer processing industries, including footwear, PVC pipes, cables, profiles, packaging and general plastic manufacturing.",
      },
    },
    {
      "@type": "Question",
      name: "What is the difference between EVA and PVC filler compounding machines?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The main difference is the base material. An EVA filler compounding machine processes EVA-based compounds, while a PVC compounding machine mixes PVC resin with fillers and additives.",
      },
    },
    {
      "@type": "Question",
      name: "Is a Semi-Automatic PVC Compounding Machine suitable for small manufacturing units?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, a Semi-Automatic PVC Compounding Machine can suit small and medium manufacturing units. The right choice depends on required output, available power, labour and operating needs.",
      },
    },
    {
      "@type": "Question",
      name: "What should I check before buying a Filler Compound Making Machine?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Check production capacity, motor power, material compatibility, filler percentage, automation level, energy consumption and after-sales support. Match these with your formulation and daily output target.",
      },
    },
    {
      "@type": "Question",
      name: "Which Filler Compound Making Machines does Xtreme Machines offer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Xtreme Machines offers a 10 HP EVA Filler Compounding Machine, a 250 HP PVC Compounding Line, a 25 kW PVC Compounding Machine and a Semi-Automatic PVC Compounding Machine.",
      },
    },
  ],
};

export default function FillerCompoundMakingMachinePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <FillerCompoundContent faqs={faqSchema.mainEntity} />
    </>
  );
}
