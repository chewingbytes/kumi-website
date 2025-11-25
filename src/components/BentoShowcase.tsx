"use client";

import { Shield, Wrench, Calendar, Award } from "lucide-react";
import { LayoutGrid } from "./ui/layout-grid";
import { Button } from "@/components/ui/button";

export default function BentoShowcase() {
  const SkeletonOne = () => (
    <div data-aos="fade-up-sm">
      <p className="font-bold md:text-4xl text-xl text-white">
        Precision Roofing Craftsmanship
      </p>
      <p className="font-normal text-base my-4 max-w-lg text-neutral-200">
        Every shingle installed with meticulous care and attention to detail.
      </p>
    </div>
  );

  const SkeletonTwo = () => (
    <div data-aos="fade-up-sm">
      <p className="font-bold md:text-4xl text-xl text-white">
        Built to Withstand the Elements
      </p>
      <p className="font-normal text-base my-4 max-w-lg text-neutral-200">
        Our roofing systems are engineered for durability and peace of mind.
      </p>
    </div>
  );

  const SkeletonThree = () => (
    <div data-aos="fade-up-sm">
      <p className="font-bold md:text-4xl text-xl text-white">
        Trusted by Homeowners for 30+ Years
      </p>
      <p className="font-normal text-base my-4 max-w-lg text-neutral-200">
        Thousands rely on our commitment to quality and safety.
      </p>
    </div>
  );

  const SkeletonFour = () => (
    <div data-aos="fade-up-sm">
      <p className="font-bold md:text-4xl text-xl text-white">
        Guaranteed for Life
      </p>
      <p className="font-normal text-base my-4 max-w-lg text-neutral-200">
        Backed by our lifetime workmanship warranty.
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

  return (
    <div
      className="w-full mx-auto"
      data-aos="fade-up-sm"
      data-aos-delay="100"
    >
      <LayoutGrid cards={cards} />
    </div>
  );
}
