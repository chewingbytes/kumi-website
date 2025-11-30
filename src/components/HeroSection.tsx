"use client";

import { toast } from "sonner";
import React, { useEffect } from "react";
import Lenis from "lenis";
import { Toaster } from "sonner";
import { CometCard } from "@/components/ui/comet-card";
import { LayoutGrid } from "./ui/layout-grid";
import BalancedText from "./BalancedText";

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
    <>
      <section className="relative w-full min-h-1/2 flex flex-col">
        {/* Banner */}
        <div className="w-full border-b border-white/20 bg-white/5 backdrop-blur-xs text-white text-center py-3 px-4 text-xs sm:text-base font-medium">
          Oops! Looks like you found us early.
          <span className="font-bold">
            {" "}
            Sign up early now to get a one-month free trial! →
          </span>
        </div>

        <div className="flex flex-col items-center justify-center text-white flex-1 h-full pt-15 pb-9">
          <div className="relative z-10 text-center max-w-md sm:max-w-3xl mb-6 px-4 sm:px-6">
            <h1
              className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-medium md:mb-3 capitalize"
              data-aos="zoom-in-sm"
            >
              Set up in a weekend
            </h1>
            <h1
              className="text-[#33B5E5] text-3xl sm:text-4xl md:text-5xl xl:text-6xl italic font-medium mb-4 md:mb-6 leading-tight lg:leading-17"
              data-aos="zoom-in-sm"
              data-aos-delay="100"
            >
              <BalancedText>
                Boost parents' trust, simplify administration
              </BalancedText>
            </h1>
            <p
              className="text-xs sm:text-sm md:text-lg text-white leading-relaxed"
              data-aos="fade-up-sm"
              data-aos-delay="200"
            >
              Kumi automatically notifies parents when students complete their
              classes. Choose your preferred communication channel: Email,
              WhatsApp, or Telegram. Receive automated reports on lesson
              duration, attendance, punctuality, and student progress. Tailored
              specifically towards Kumon Centers.
            </p>
          </div>

          <div className="relative z-10 w-full max-w-md px-5 md:mb-6" id="top">
            <h2
              className="text-left text-xs font-medium text-stone-400 mb-2"
              data-aos="fade-right-sm"
              data-aos-delay="250"
            >
              Sign up early to get a{" "}
              <span className="font-extrabold text-stone-100 capitalize">
                one month free trial!
              </span>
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
                className="px-4 py-3 rounded-xl bg-white/5 text-white border border-white/20 backdrop-blur-xs placeholder-gray-300 focus:outline-none focus:ring-none flex-1 transition-all duration-200"
                data-aos="fade-right-sm"
                data-aos-delay="300"
              />
              <button
                data-aos="fade-left-sm"
                data-aos-delay="300"
                type="submit"
                className="px-6 py-3 rounded-xl bg-[#1BA1E2] transition font-semibold"
              >
                Join
              </button>
            </form>
          </div>
        </div>
      </section>

      <div
        className="relative z-10 w-full md:max-w-6xl px-4 lg:px-0 mx-auto"
        data-aos="zoom-in-sm"
        data-aos-delay="350"
      >
        <div className="absolute inset-0 blur-3xl bg-[#1BA1E2] rounded-xl"></div>
        <CometCard>
          <LayoutGrid />
          <p className="mt-4 text-xs sm:text-sm md:text-lg text-white leading-relaxed mx-auto text-center">Tap each video to find out more</p>
        </CometCard>
      </div>

      <Toaster />
    </>
  );
};

export default Hero;
