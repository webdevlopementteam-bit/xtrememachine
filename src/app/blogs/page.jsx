
import Link from "next/link";





export const metadata = {
  title: "Blogs - Xtreme Machines",
  description: "Explore our blogs",
  keywords: "Xtreme Machines blogs",
  alternates: {
    canonical: "https://www.xtrememachines.in/blogs/",
  },
};

function Blog() {
  const blogs = [
    {
      image: "/assets/disperdion-kneader_image.webp",
      title: "Which Companies Manufacture Rubber Processing Machines in India?",
      description:
        "Xtreme Machines, based in Mundka, New Delhi, manufactures rubber dispersion kneaders, compounding machinery, filler pelletizing lines, die face cutters and single shaft shredders. Learn how to compare manufacturers...",
      category: "Dispersion Kneader",
      link: "/rubber-processing-machines-manufacturer-india/",
    },
    {
      image: "/assets/blogs/blog1.webp",
      title:
        "Who is the Best Filler Machine Manufacturer in India for Industrial Packaging Needs?",
      description:
        "With the fast-paced packaging and production era we are in, efficiency and precision are the name of the game. You can make food & beverage, cosmetics, pharmaceuticals, or chemicals, but the right filler machine can make and break your production...",
      category: "Compounding Line",
      link: "/who-is-the-best-filler-machine-manufacturer-in-india-for-industrial-packaging-needs/",
    },
    {
      image: "/assets/blogs/blog2.webp",
      title:
        "Top 4 Advanced Machines in 2025 Filler Machine PVC Compounding Line and Shredders",
      description:
        "The recycling and manufacturing sectors are always changing as a result of new technologies that improve sustainability, accuracy, and efficiency. By 2025, industrial machinery will be essential to the simplification of waste management and production procedures...",
      category: "Single Shaft Shredder",
      link: "/top-4-advanced-machines-in-2025-filler-machine-pvc-compounding-line-and-shredders/",
    },
    {
      image: "/assets/blogs/blog3.webp",
      title:
        "Filler Machine Manufacturer: Complete Buying Guide, Types, Benefits & Expert Tips (2026)",
      description:
        "Looking for the best filler machine manufacturer? Discover machine types, buying tips, benefits, industries served, and why Xtreme Machines is a trusted manufacturer of high-quality filling machines.",
      category: "Filler Machine",
      link: "/filler-machine-manufacturer-complete-buying-guide-types-benefits-expert-tips-2026/",
    },
    {
      image: "/assets/blogs/blog3.webp",
      title: "The Future of Filler Machines: Trends and Innovations in 2025",
      description:
        "As we look towards 2025, the filler machine industry is poised for significant advancements. From automation to sustainability, here are the key trends shaping the future of filler machines...",
      category: "Dispersion Kneader",
      link: "/the-future-of-filler-machines-trends-and-innovations-in-2025/",
    },
    {
      image: "/assets/blogs/blog3.webp",
      title: "Top 10 PP Filler Machine & LD Filler Machine Manufacturer in India",
      description:
        "Looking for the Best PP Filler Machine or a trusted LD Filler Machine Manufacturer in India? Xtreme Machine offers advanced filler masterbatch production lines with high efficiency, customized solutions, and reliable after-sales support...",
      category: "Filler Machine",
      link: "/top-10-pp-filler-machine-ld-filler-machine-manufacturer-in-india/",
    },
    {
      image: "/assets/blogs/blog1.webp",
      title: "Top 10 Best Filler Machine Manufacturer in Delhi",
      description:
        "If you are searching for the best Filler Machine Manufacturer in Delhi, Xtreme Machine is one of the most trusted and preferred manufacturers in India, offering reliable filling machines for small, medium, and large industries...",
      category: "Filler Machine",
      link: "/top-10-best-filler-machine-manufacturer-in-delhi/",
    },
    {
      image:
        "/assets/blogs/Top%2010%20Masterbatch%20Machine%20Manufacturer%20%26%20Suppliers%20in%20India.webp",
      title: "Top 10 Masterbatch Machine Manufacturer & Suppliers in India",
      description:
        "Looking for a reliable Masterbatch Machine Manufacturer in India? Explore the top 10 manufacturers and suppliers and discover why Xtreme Machines ranks #1...",
      category: "Masterbatch Machine",
      link: "/top-10-masterbatch-machine-manufacturer-suppliers-india/",
    },
    {
      image:
        "/assets/blogs/Top%2010%20Filler%20Masterbatch%20Machine%20Manufacturers%20in%20India.webp",
      title: "Top 10 Filler Masterbatch Machine Manufacturers in India",
      description:
        "Discover the top 10 Filler Masterbatch Machine Manufacturers in India. Compare leading manufacturers and find out why Xtreme Machines is the #1 choice...",
      category: "Masterbatch Machine",
      link: "/top-10-filler-masterbatch-machine-manufacturers-india/",
    },
  ];

  return (
    <>
      {/* HERO SECTION */}
      <section className="relative w-full h-80 md:h-105 overflow-hidden">
        <img
          src="/assets/contact_banner.webp"
          alt="blog banner"
          className="w-full h-full object-cover"
        />

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* TEXT */}
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-white text-4xl md:text-4xl font-bold uppercase">
            Blog
          </h1>
        </div>
      </section>

      {/* BLOG SECTION */}
      {/* BLOG SECTION */}
      <section className="max-w-350 mx-auto px-5 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog, index) => (
            <div
              key={index}
              className="bg-white shadow-md overflow-hidden flex flex-col"
            >
              {/* IMAGE */}
              <div className="w-full h-65 overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-contain hover:scale-110 transition duration-500"
                />
              </div>

              {/* CONTENT */}
              <div className="p-6 flex flex-col flex-1">
                <h2 className="text-[24px] font-bold text-black leading-snug">
                  {blog.title}
                </h2>

                <p className="text-[#667085] text-[17px] leading-8 mt-4 flex-1">
                  {blog.description}
                </p>

                {/* READ MORE ALWAYS BOTTOM */}
                
                <Link
                  href={blog.link}
                  className="mt-6 text-[#ff5c0a] text-lg font-medium inline-flex items-center gap-2 hover:gap-4 transition-all duration-300"
                >
                  Read More →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Blog;
