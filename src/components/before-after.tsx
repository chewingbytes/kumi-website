import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function SectionBeforeAfter() {
  const background = "/before-after-background.jpg";
  const projects = [
    {
      title: "Family Backyard",
      location: "Westwood, CA",
      before: "/before1.png",
      after: "/after1.png",
      descriptionTitle: "Elegant Backyard Makeover",
      descriptionText:
        "Transformed a plain backyard into a cozy and stylish outdoor living space with lush greenery, lighting, and modern seating.",
    },
    {
      title: "Modern Patio & Garden",
      location: "Beverly Hills, CA",
      before: "/before2.png",
      after: "/after2.png",
      descriptionTitle: "Sleek Patio & Garden Upgrade",
      descriptionText:
        "Upgraded an outdated patio with contemporary furniture, built-in planters, and subtle landscaping for a luxurious vibe.",
    },
    {
      title: "Poolside Paradise",
      location: "Santa Monica, CA",
      before: "/before3.png",
      after: "/after3.png",
      descriptionTitle: "Stunning Poolside Transformation",
      descriptionText:
        "Revamped the pool area with stylish decking, lush plants, and elegant lighting to create a resort-style retreat.",
    },
  ];

  return (
    <section className="relative py-16 px-4 md:py-24 overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${background})`,
        }}
        data-aos="zoom-out-sm"
      />
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-[#86A2A2]/80 backdrop-blur-sm"
        data-aos="fade-down-sm"
      />

      {/* Content */}
      <div className="relative mx-auto z-10" data-aos="fade-up-sm">
        <div className="flex">
          {projects.map((project, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-3xl"
              data-aos="fade-up-sm"
              data-aos-delay={index * 200}
            >
              <div className="p-6 md:p-10">
                <div className="text-left mb-6" data-aos="fade-down-sm">
                  <h3 className="mb-2 text-4xl font-bold text-emerald-950">
                    <span className="font-normal">
                      The Transformation Of<br/></span>{" "}
                    <span className="italic font-extrabold capitalize">
                      {project.title}
                    </span>
                  </h3>
                  <p className="text-gray-900">{project.location}</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  {/* Before */}
                  <div
                    className="relative group w-full"
                    data-aos="fade-right-sm"
                  >
                    <div className="absolute top-4 left-4 z-10 rounded-full bg-red-100 px-4 py-1.5 text-sm font-semibold text-red-800 shadow-md">
                      Before
                    </div>
                    <img
                      src={project.before}
                      alt={`${project.title} before`}
                      className="w-full h-auto object-cover rounded-3xl group-hover:scale-105 transition-transform duration-300 shadow-2xl"
                    />
                  </div>

                  {/* After */}
                  <div
                    className="relative group w-full"
                    data-aos="fade-left-sm"
                  >
                    <div className="absolute top-4 left-4 z-10 rounded-full bg-emerald-100 px-4 py-1.5 text-sm font-semibold text-emerald-800 shadow-md">
                      After
                    </div>
                    <img
                      src={project.after}
                      alt={`${project.title} after`}
                      className="w-full h-auto object-cover rounded-3xl group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                </div>

                <div
                  className="mt-6 text-center md:text-left w-full space-y-1"
                  data-aos="fade-up-sm"
                >
                  <h5 className="text-xl font-semibold text-[#022E1F]">
                    {project.descriptionTitle}
                  </h5>
                  <p className="text-gray-900 text-xs">
                    {project.descriptionText}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div
          className="mt-12 flex flex-col gap-4 text-center sm:flex-row sm:justify-center"
          data-aos="zoom-in-sm"
        >
          <Button size="lg" className="bg-emerald-900 hover:bg-emerald-700">
            Start Your Project <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-emerald-900 border-2 text-emerald-900 bg-transparent"
          >
            View More
          </Button>
        </div>
      </div>
    </section>
  );
}
