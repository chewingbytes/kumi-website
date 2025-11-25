"use client";

import { toast } from "sonner";
import React, { useEffect } from "react";
import Lenis from "lenis";
import { Toaster } from "sonner";
import { CometCard } from "@/components/ui/comet-card";
import BentoShowcase from "./BentoShowcase";
import { LayoutGrid } from "./ui/layout-grid";

const heroImage = "/horizontal-background.jpg";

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

const Hero = () => {
  useEffect(() => {
    const lenis = new Lenis();
    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
  }, []);

  return (
    <section className="relative w-full h-svh flex flex-col">
      {/* Banner */}
      <div className="w-full border-b border-white/20 bg-white/5 backdrop-blur-sm text-white text-center py-3 px-4 text-xs sm:text-base font-medium">
        Oops! Looks like you found us early.
        <span className="font-bold">
          {" "}
          Sign up for the waiting list to get a one-month free trial! →
        </span>
      </div>

      <div className="flex flex-col items-center justify-center text-white flex-1 h-full py-9">
        <div className="relative z-10 text-center max-w-4xl mb-4 sm:mb-8 px-12">
          <h1
            className="text-xl sm:text-2xl md:text-4xl font-medium mb-4 capitalize"
            data-aos="zoom-in-sm"
          >
            Build faster with <br />
            <span className="text-[#F88379] text-5xl sm:text-6xl md:text-7xl italic font-extrabold">
              Website Sections
            </span>
          </h1>
          <p
            className="text-sm sm:text-lg md:text-xl text-gray-300 mb-4"
            data-aos="fade-up-sm"
            data-aos-delay="200"
          >
            A massive list of plug-and-play, mobile-ready sections you can
            choose from, reorder, and restyle in seconds for your multi-paged
            informational business website. New designs arrive every week.
          </p>
        </div>

        <div className="relative z-10 w-full max-w-xl px-5">
          <h2
            className="text-left text-xs font-medium text-stone-400 mb-2"
            data-aos="fade-right-sm"
            data-aos-delay="250"
          >
            Get a{" "}
            <span className="font-extrabold text-stone-100 capitalize">
              one month free trial
            </span>{" "}
            when you signup for the waiting list!
          </h2>

          <form
            className="flex flex-col sm:flex-row gap-4"
            onSubmit={async (e) => {
              e.preventDefault();
              const form = e.currentTarget;
              const emailInput = form.querySelector(
                'input[type="email"]'
              ) as HTMLInputElement;
              const email = emailInput.value.trim();

              if (!email) {
                toast("Please enter a valid email.");
                return;
              }

              try {
                const res = await fetch("/api/waiting-list", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ email }),
                });

                const data = await res.json();

                if (res.ok) {
                  toast("Thanks! You’re now on the waiting list.");
                  emailInput.value = "";
                } else {
                  toast(data.error || "Something went wrong.");
                }
              } catch (err) {
                toast("Server error. Please try again later.");
              }
            }}
          >
            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-3 rounded-xl bg-white/5 text-white border border-white/20 backdrop-blur-sm placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-[#F88379] flex-1 transition-all duration-200"
              data-aos="fade-right-sm"
              data-aos-delay="300"
            />
            <button
              data-aos="fade-left-sm"
              data-aos-delay="300"
              type="submit"
              className="px-6 py-3 rounded-xl bg-[#1BA1E2] hover:bg-[#e9746b] transition font-semibold"
            >
              Join
            </button>
          </form>
        </div>

        <div className="relative z-10 w-full md:max-w-2xl mt-10 px-4">
          <div className="absolute inset-0 blur-3xl bg-[#1BA1E2]/30 rounded-xl"></div>
          <CometCard>
            <img
              src={heroImage}
              alt="Hero Visual"
              className="w-full h-auto rounded-xl object-cover"
            />
          </CometCard>
            {/* <div
              className="w-full mx-auto h-full min-h-[700px]"
              data-aos="fade-up-sm"
              data-aos-delay="100"
            >
              <LayoutGrid cards={cards} />
            </div> */}
        </div>

        <Toaster />
      </div>
    </section>
  );
};

export default Hero;
