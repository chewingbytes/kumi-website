"use client";

import { useState } from "react";
import { Carousel_002 } from "./ui/skiper-ui/skiper48";

export default function FaqMinimalRoofing() {
  const [selectedFaq, setSelectedFaq] = useState(0);
  const [currentImage, setCurrentImage] = useState(0);

  const faqs = [
    {
      question: "How long does a roof replacement take?",
      answer:
        "Most residential roof replacements are completed in 1-3 days, depending on the size and complexity of your roof. We work efficiently without sacrificing quality, and we'll provide a detailed timeline during your free inspection. Weather can occasionally extend timelines, but we'll keep you informed every step of the way.",
      images: [
        {
          src: "/faq-minimal-roofing6.png",
          alt: "Roofing example 2",
        },
        {
          src: "/faq-minimal-roofing2.png",
          alt: "Roofing example 2",
        },
        {
          src: "https://picsum.photos/seed/somethinggg/700/700",
          alt: "Warranty 3",
        },
      ],
    },
    {
      question: "What roofing materials do you recommend?",
      answer:
        "We offer asphalt shingles (most popular and cost-effective), metal roofing (highly durable and energy-efficient), tile (elegant and long-lasting), and flat roof systems. During your consultation, we'll assess your home's architecture, your budget, and your long-term goals to recommend the best material for your specific needs.",
      images: [
        {
          src: "/faq-minimal-roofing3.png",
          alt: "Roofing material",
        },
      ],
    },
    {
      question: "Do you handle insurance claims?",
      answer:
        "We work directly with insurance companies and have helped thousands of homeowners navigate the claims process. We'll inspect your roof for storm damage, document everything thoroughly, meet with adjusters, and ensure you receive fair compensation. Our goal is to make the process as stress-free as possible.",
      images: [
        {
          src: "/faq-minimal-roofing4.png",
          alt: "Insurance process",
        },
        {
          src: "/faq-minimal-roofing5.png",
          alt: "Insurance process",
        },
      ],
    },
    {
      question: "What's included in your warranty?",
      answer:
        "We offer a 10-year workmanship warranty on all installations, and materials come with manufacturer warranties ranging from 25 to 50 years depending on the product. If any issues arise from our installation, we'll fix them at no cost. We also provide detailed warranty documentation for your records.",
      images: [
        {
          src: "https://picsum.photos/seed/somethingelse2/700/500",
          alt: "Warranty 1",
        },
        {
          src: "https://picsum.photos/seed/somethingsnnsn/700/500",
          alt: "Warranty 2",
        },
        {
          src: "https://picsum.photos/seed/somethinggg/700/500",
          alt: "Warranty 3",
        },
      ],
    },
    {
      question: "Can you repair my roof or does it need replacement?",
      answer:
        "Many roofing issues can be repaired! During our free inspection, we'll honestly assess your roof's condition. If repairs can extend your roof's life by 5+ years, we'll recommend that option first. We'll only suggest replacement when it's truly the most cost-effective long-term solution.",
      images: [
        {
          src: "https://picsum.photos/seed/somethinggggggggg/700/500",
          alt: "Roof repair",
        },
      ],
    },
  ];

  const selected = faqs[selectedFaq];
  const images = selected.images;

  const handleSelectFaq = (index: number) => {
    setSelectedFaq(index);
    setCurrentImage(0);
  };

  return (
    <section
      className="py-20 px-4 bg-[#162238]"
      data-aos="fade-left-sm"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' version='1.1' xmlns:xlink='http://www.w3.org/1999/xlink' xmlns:svgjs='http://svgjs.dev/svgjs' width='800' height='700' preserveAspectRatio='none' viewBox='0 0 800 700'%3e%3cg mask='url(%26quot%3b%23SvgjsMask1101%26quot%3b)' fill='none'%3e%3cpath d='M266.65 834.56C399.31 774.71 417.45 359.04 594.91 353.79 772.38 348.54 826.15 555.06 923.18 563.79' stroke='rgba(15%2c 114%2c 205%2c 0.58)' stroke-width='2'%3e%3c/path%3e%3cpath d='M501.02 810.5C576.01 736.21 469.62 496.66 650.55 415.64 831.47 334.62 852.19 173.78 949.6 156.64' stroke='rgba(15%2c 114%2c 205%2c 0.58)' stroke-width='2'%3e%3c/path%3e%3cpath d='M210.21 813.73C334.27 783.69 344.04 480.5 568.05 449.52 792.06 418.54 824.88 266.21 925.89 260.52' stroke='rgba(15%2c 114%2c 205%2c 0.58)' stroke-width='2'%3e%3c/path%3e%3cpath d='M362.28 770.65C444.28 723.24 344.89 504.54 551.59 442.45 758.3 380.36 807.71 141.21 930.22 120.45' stroke='rgba(15%2c 114%2c 205%2c 0.58)' stroke-width='2'%3e%3c/path%3e%3cpath d='M189.57 836.71C311.35 800.65 297.5 505.14 525.3 455.44 753.09 405.74 755.06 204.9 861.02 189.44' stroke='rgba(15%2c 114%2c 205%2c 0.58)' stroke-width='2'%3e%3c/path%3e%3c/g%3e%3cdefs%3e%3cmask id='SvgjsMask1101'%3e%3crect width='800' height='700' fill='white'%3e%3c/rect%3e%3c/mask%3e%3c/defs%3e%3c/svg%3e");`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: FAQ List */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2
                data-aos="fade-up-sm"
                className="text-4xl md:text-7xl font-bold text-white text-balance"
              >
                Roofing Questions Answered
              </h2>
              <p
                className="text-slate-200 text-lg leading-relaxed"
                data-aos="fade-up-sm"
                data-aos-delay="100"
              >
                Get clear, honest answers about our roofing services, materials,
                and process.
              </p>
            </div>

            <div
              className="space-y-1"
              data-aos="fade-right-sm"
              data-aos-delay="200"
            >
              {faqs.map((faq, index) => (
                <button
                  key={index}
                  onClick={() => handleSelectFaq(index)}
                  className={`w-full text-left px-6 py-4 rounded-xl transition-all ${
                    selectedFaq === index
                      ? "bg-slate-200 text-slate-900"
                      : "text-slate-200 hover:bg-slate-900 hover:text-slate-200"
                  }`}
                >
                  <span className="font-semibold text-lg">{faq.question}</span>
                </button>
              ))}
            </div>

            <div className="pt-4" data-aos="zoom-in-sm" data-aos-delay="300">
              <button className="bg-slate-100 text-slate-950 px-8 py-4 rounded-xl font-semibold hover:bg-white transition-colors">
                Schedule Free Roof Inspection
              </button>
            </div>
          </div>

          {/* Right: Answer Display */}
          <div
            className="lg:sticky lg:top-8 px-16 py-12 rounded-xl bg-slate-900"
            data-aos="fade-left-sm"
          >
            <div className="w-full h-full">
              {/* Image Carousel */}
              <div
                className="relative rounded-xl mb-5"
                data-aos="zoom-in-sm"
                data-aos-delay="100"
              >
                <Carousel_002 images={images} loop spaceBetween={40} />
              </div>

              {/* FAQ Answer */}
              <div className="mt-16">
                <h3
                  className="text-2xl font-bold text-white mb-4"
                  data-aos="fade-up-sm"
                  data-aos-delay="150"
                >
                  {selected.question}
                </h3>
                <p
                  className="text-slate-300 leading-relaxed text-lg"
                  data-aos="fade-up-sm"
                  data-aos-delay="300"
                >
                  {selected.answer}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
