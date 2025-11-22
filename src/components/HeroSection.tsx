"use client";

import { toast } from "sonner";
import React, { useState, useEffect } from "react";
import { Skiper49 } from "./ui/skiper-ui/skiper49";
import Lenis from "lenis";
import { Toaster } from "sonner";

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
  const [media, setMedia] = useState([]);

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

  useEffect(() => {
    const items = (isMobile ? images : videos).map((src) => ({ src }));
    setTimeout(() => setMedia(items), 0); // load after paint
  }, [isMobile]);

  useEffect(() => {
    // Expose Turnstile callbacks globally
  (window as any).onSuccess = function (token: string) {
    console.log("Turnstile success:", token);
    const btn = document.getElementById("submit-btn") as HTMLButtonElement;
    if (btn) btn.disabled = false;
  };

  (window as any).onError = function (errorCode: string) {
    console.error("Turnstile error:", errorCode);
    const btn = document.getElementById("submit-btn") as HTMLButtonElement;
    if (btn) btn.disabled = true;
  };

  (window as any).onExpired = function () {
    console.warn("Turnstile token expired");
    const btn = document.getElementById("submit-btn") as HTMLButtonElement;
    if (btn) btn.disabled = true;
  };
}, []);


  return (
    <section className="relative w-full min-h-svh flex flex-col items-center justify-center text-white py-12">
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
          A massive list of plug-and-play, mobile-ready sections you can choose
          from, reorder, and restyle in seconds for your multi-paged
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
              alert("Please enter a valid email.");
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
                alert(data.error || "Something went wrong.");
              }
            } catch (err) {
              console.error(err);
              alert("Server error. Please try again later.");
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
            disabled
            className="px-6 py-3 rounded-xl bg-[#F88379] hover:bg-[#e9746b] transition font-semibold"
          >
            Join
          </button>
        </form>
      </div>
      <Skiper49 videos={media} isMobile={isMobile} />
      <Toaster />
    </section>
  );
};

export default HeroCarousel;
