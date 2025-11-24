"use client";

import { toast } from "sonner";
import React, { useState, useEffect } from "react";
import { Skiper49 } from "./ui/skiper-ui/skiper49";
import Lenis from "lenis";
import { Toaster } from "sonner";

const images = [
  "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/gardening.png",
  "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/testimonial-testi.png",
  "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/gallery1.png",
  "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/roofinghero.png",
  "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/grennery.png",
  "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/hero2%20(1).png",
  "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/plumbercontact.png",
  "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/faq-minimal-roofing.png",
  "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/expertelectricalform.png",
  "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/gallery2.png",
  "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/informationalsomething.png",
  "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/informationa.png",
  "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/kumon.png",
  "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/blog.png",
];

const videos = [
  "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/roofinghero.mov",
  "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/gardening.mp4",
  "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/gallery1.mp4",
  "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/grennery.mp4",
  "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/gallery2.mp4",
  "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/testimonial-testi.mp4",
  "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/hero2%20(1).mp4",
  "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/plumbercontact.mov",
  "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/faq-minimal-roofing.mp4",
  "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/expertelectricalform.mov",
  "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/informational.mp4",
  "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/informationa.mp4",
  "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/kumon.mp4",
  "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/section-showcase.mp4",
  "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/blog.mp4",
];

const HeroCarousel = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [media, setMedia] = useState([]);

  useEffect(() => {
    const lenis = new Lenis();

    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);

    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const items = (isMobile ? images : videos).map((src) => ({ src }));
    //@ts-ignore
    setTimeout(() => setMedia(items), 0); // load after paint
  }, [isMobile]);

  return (
    <section className="relative w-full h-svh">
      <div className="w-full border-b border-white/20 bg-white/5 backdrop-blur-sm text-white text-center py-3 px-4 text-xs sm:text-base font-medium">
        Oops! Looks like you found us early.
        <span className="font-bold">
          {" "}
          Sign up for the waiting list to get a one-month free trial! →
        </span>
      </div>
      <div className="flex flex-col items-center justify-center text-white py-6 sm:py-12 h-full">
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
                console.error(err);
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
              className="px-6 py-3 rounded-xl bg-[#F88379] hover:bg-[#e9746b] transition font-semibold"
            >
              Join
            </button>
          </form>
        </div>
        <Skiper49 videos={media} isMobile={isMobile} />
        <Toaster />
      </div>
    </section>
  );
};

export default HeroCarousel;
