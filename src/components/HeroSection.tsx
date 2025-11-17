"use client";

import React, { useState, useEffect } from "react";
import { Skiper49 } from "./ui/skiper-ui/skiper49";
import Lenis from "lenis";

const images = [
  "https://somethingiswrongwithbryan.b-cdn.net/gardening.png",
  "https://somethingiswrongwithbryan.b-cdn.net/testimonial-testi.png",
  "https://somethingiswrongwithbryan.b-cdn.net/gallery1.png",
  "https://somethingiswrongwithbryan.b-cdn.net/roofinghero.png",
  "https://somethingiswrongwithbryan.b-cdn.net/grennery.png",
  "https://somethingiswrongwithbryan.b-cdn.net/hero2%20(1).png",
  "https://somethingiswrongwithbryan.b-cdn.net/plumbercontact.png",
  "https://somethingiswrongwithbryan.b-cdn.net/faq-minimal-roofing.png",
  "https://somethingiswrongwithbryan.b-cdn.net/expertelectricalform.png",
  "https://somethingiswrongwithbryan.b-cdn.net/gallery2.png",
  "https://somethingiswrongwithbryan.b-cdn.net/informationalsomething.png",
  "https://somethingiswrongwithbryan.b-cdn.net/informationa.png",
  "https://somethingiswrongwithbryan.b-cdn.net/kumon.png",
  "https://somethingiswrongwithbryan.b-cdn.net/blog.png",
];

const videos = [
  "https://somethingiswrongwithbryan.b-cdn.net/roofinghero.mov",
  "https://somethingiswrongwithbryan.b-cdn.net/gardening.mp4",
  "https://somethingiswrongwithbryan.b-cdn.net/gallery1.mp4",
  "https://somethingiswrongwithbryan.b-cdn.net/grennery.mp4",
  "https://somethingiswrongwithbryan.b-cdn.net/gallery2.mp4",
  "https://somethingiswrongwithbryan.b-cdn.net/testimonial-testi.mp4",
  "https://somethingiswrongwithbryan.b-cdn.net/hero2%20(1).mp4",
  "https://somethingiswrongwithbryan.b-cdn.net/plumbercontact.mov",
  "https://somethingiswrongwithbryan.b-cdn.net/faq-minimal-roofing.mp4",
  "https://somethingiswrongwithbryan.b-cdn.net/expertelectricalform.mov",
  "https://somethingiswrongwithbryan.b-cdn.net/informational.mp4",
  "https://somethingiswrongwithbryan.b-cdn.net/informationa.mp4",
  "https://somethingiswrongwithbryan.b-cdn.net/kumon.mp4",
  "https://somethingiswrongwithbryan.b-cdn.net/section-showcase.mp4",
  "https://somethingiswrongwithbryan.b-cdn.net/blog.mp4",
];

const HeroCarousel = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({ syncTouch: true });

    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf); // <-- YOU FORGOT THIS

    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const media = (isMobile ? images : videos).map((src) => ({
    src,
  }));

  return (
    <section className="relative w-full min-h-screen flex flex-col items-center justify-center text-white py-12">
      <div className="relative z-10 text-center max-w-4xl mb-8 px-12">
        <h1 className="text-xl sm:text-2xl md:text-4xl font-medium mb-4 capitalize">
          Build faster with <br />
          <span className="text-[#F88379] text-5xl sm:text-6xl md:text-7xl italic font-extrabold">
            Website Sections
          </span>
        </h1>
        <p className="text-sm sm:text-lg md:text-xl text-gray-300 mb-4">
          A massive library of plug-and-play sections you can choose from, reorder, and
          restyle in seconds. New designs arrive every week, so your site always
          has something fresh.
        </p>
      </div>
      <div className="relative z-10 w-full max-w-xl px-5">
        <h2 className="text-left text-xs font-medium text-stone-400 mb-2">
          Be the first to try our builder when it launches.
        </h2>

        <form className="flex flex-col sm:flex-row gap-4">
          <input
            type="email"
            placeholder="Enter your email"
            className="px-4 py-3 rounded-xl bg-white/10 text-white border border-white/20 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-[#F88379] flex-1 transition-all duration-200"
          />
          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-[#F88379] hover:bg-[#e9746b] transition font-semibold"
          >
            Join
          </button>
        </form>
      </div>

      <Skiper49 videos={media} isMobile={isMobile} />
    </section>
  );
};

export default HeroCarousel;
