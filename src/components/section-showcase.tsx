import { Button } from "@/components/ui/button";
import { Shield, Wrench, Calendar, Award } from "lucide-react";
import { LayoutGrid } from "./ui/layout-grid";

export function SectionWarrantyShowcase() {
  const SkeletonOne = () => (
    <div data-aos="fade-up-sm">
      <p className="font-bold md:text-4xl text-xl text-white">
        Precision Roofing Craftsmanship
      </p>
      <p className="font-normal text-base my-4 max-w-lg text-neutral-200">
        Every shingle installed with meticulous care and attention to detail.
        Our expert team ensures lasting protection and flawless aesthetics for
        every home we touch.
      </p>
    </div>
  );

  const SkeletonTwo = () => (
    <div data-aos="fade-up-sm">
      <p className="font-bold md:text-4xl text-xl text-white">
        Built to Withstand the Elements
      </p>
      <p className="font-normal text-base my-4 max-w-lg text-neutral-200">
        From heavy rain to scorching heat, our roofing systems are engineered
        for durability and peace of mind—no matter what nature throws your way.
      </p>
    </div>
  );

  const SkeletonThree = () => (
    <div data-aos="fade-up-sm">
      <p className="font-bold md:text-4xl text-xl text-white">
        Trusted by Homeowners for 30+ Years
      </p>
      <p className="font-normal text-base my-4 max-w-lg text-neutral-200">
        Thousands of families across the region rely on our commitment to
        quality, safety, and service—earning us a reputation built on trust.
      </p>
    </div>
  );

  const SkeletonFour = () => (
    <div data-aos="fade-up-sm">
      <p className="font-bold md:text-4xl text-xl text-white">
        Guaranteed for Life
      </p>
      <p className="font-normal text-base my-4 max-w-lg text-neutral-200">
        Every roof we install is backed by our lifetime workmanship warranty,
        giving you complete confidence that your investment is protected.
      </p>
    </div>
  );

  const cards = [
    {
      id: 1,
      content: <SkeletonOne />,
      className: "md:col-span-2",
      thumbnail: "/roof1section-showcase.png",
    },
    {
      id: 2,
      content: <SkeletonTwo />,
      className: "col-span-1",
      thumbnail: "/roof2section-showcase.png",
    },
    {
      id: 3,
      content: <SkeletonThree />,
      className: "col-span-1",
      thumbnail: "/roof3section-showcase.png",
    },
    {
      id: 4,
      content: <SkeletonFour />,
      className: "md:col-span-2",
      thumbnail: "/roof4section-showcase.png",
    },
  ];

  const features = [
    {
      icon: Shield,
      title: "Lifetime Warranty",
      description:
        "All roofing installations backed by our comprehensive lifetime workmanship guarantee.",
    },
    {
      icon: Wrench,
      title: "Free Inspections",
      description:
        "Complimentary annual roof inspections for the first 5 years after installation.",
    },
    {
      icon: Calendar,
      title: "30-Day Guarantee",
      description:
        "Not satisfied? We'll make it right or refund your money within 30 days.",
    },
    {
      icon: Award,
      title: "Top-Rated Materials",
      description:
        "We only use premium materials from industry-leading manufacturers with strong warranties.",
    },
  ];

  return (
    <section className="bg-stone-900 py-16 px-4 text-stone-50 md:py-24">
      <div className="mx-auto max-w-400">
        <div className="flex space-x-3 mb-25">
          <div className="w-1/2">
            <h2
              className="mb-6 text-4xl font-bold tracking-tight text-balance md:text-5xl"
              data-aos="fade-up-sm"
            >
              Quality Roofing. Peace of Mind Guaranteed.
            </h2>
            <p
              className="mb-8 text-lg leading-relaxed text-stone-300 max-w-2xl"
              data-aos="fade-up-sm"
              data-aos-delay="100"
            >
              With over 30 years of experience, we have installed and repaired
              thousands of roofs across Southern California. Every project comes
              with industry-leading warranties and our commitment to excellence.
            </p>

            <div className="space-y-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={index}
                    className="flex gap-4"
                    data-aos="fade-right-sm"
                    data-aos-delay={`${index * 100}`}
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-amber-600">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="max-w-xl">
                      <h3 className="mb-1 text-lg font-bold">
                        {feature.title}
                      </h3>
                      <p className="text-stone-400">{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div
            className="min-h-[700px] w-1/2"
            data-aos="zoom-in-sm"
            data-aos-delay="200"
          >
            <LayoutGrid cards={cards} />
          </div>
        </div>

        <div
          className="rounded-3xl bg-stone-800 p-8 md:p-6 shadow-2xl"
          data-aos="fade-up-sm"
          data-aos-delay="250"
        >
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div
              className="overflow-hidden"
              data-aos="zoom-in-sm"
              data-aos-delay="300"
            >
              <img
                src="/roof5section-showcase.png"
                alt="Roofing warranty certificate"
                className="h-full w-full object-cover rounded-3xl"
                data-aos="zoom-in-sm"
                data-aos-delay="300"
              />
            </div>
            <div>
              <h3
                className="mb-12 text-9xl font-semibold"
                data-aos="fade-left-sm"
                data-aos-delay="350"
              >
                Schedule Your Free Roof Inspection
              </h3>
              <p
                className="mb-6 text-lg leading-relaxed text-stone-300"
                data-aos="fade-left-sm"
                data-aos-delay="400"
              >
                Get a comprehensive assessment of your roof's condition with
                detailed photos and a written estimate. No obligation,
                completely free.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button
                  size="lg"
                  className="bg-amber-600 hover:bg-amber-700"
                  data-aos="fade-up-sm"
                  data-aos-delay="450"
                >
                  Book Inspection
                </Button>
                <Button
                  size="lg"
                  data-aos="fade-up-sm"
                  data-aos-delay="500"
                  variant="outline"
                  className="border-stone-600 text-stone-100 hover:bg-stone-700 bg-transparent"
                >
                  Call (555) 987-6543
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
