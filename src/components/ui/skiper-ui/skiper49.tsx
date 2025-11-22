"use client";

import { motion } from "framer-motion";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import React from "react";
import {
  Autoplay,
  EffectCoverflow,
  Navigation,
  Pagination,
} from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css";

import { cn } from "@/lib/utils";

export const Skiper49 = React.memo(function Skiper49({
  videos,
  isMobile,
}: {
  videos: { src: string }[];
  isMobile: boolean;
}) {
  return (
    <div className="flex h-full w-full items-center justify-center overflow-hidden mt-10">
      <Carousel_003
        videos={videos}
        isMobile={isMobile}
        showPagination
        loop
        autoplay
      />
    </div>
  );
});

function Carousel_003({
  videos,
  className,
  showPagination = false,
  showNavigation = false,
  loop = true,
  autoplay = false,
  spaceBetween = 50,
  isMobile,
}: {
  videos: { src: string }[];
  className?: string;
  showPagination?: boolean;
  showNavigation?: boolean;
  loop?: boolean;
  autoplay?: boolean;
  spaceBetween?: number;
  isMobile?: boolean;
}) {
  const css = `
  /* Default (desktop) */
  .Carousal_003 .swiper-slide {
    width: 800px;
    aspect-ratio: 16 / 9;
    border-radius: 10px;
    overflow: hidden;
    position: relative;
  }

  /* Tablet */
  @media (max-width: 1024px) {
    .Carousal_003 .swiper-slide {
      width: 700px;
    }
  }

  /* Mobile */
  @media (max-width: 768px) {
    .Carousal_003 .swiper-slide {
      width: 90vw !important;    /* shrink to 75% of screen */
      aspect-ratio: 16 / 9;
    }
  }

  /* Small phones */
  @media (max-width: 480px) {
    .Carousal_003 .swiper-slide {
      width: 90vw !important;    /* even smaller screens get 85% width */
    }
  }

  /* Pagination bullets always visible */
  .swiper-pagination-bullet {
    background-color: #fff !important;
  }
`;

  return (
    <motion.div
      initial={{ opacity: 0, translateY: 20 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ duration: 0.5 }}
      className={cn("relative w-full py-10", className)}
    >
      <style>{css}</style>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full"
      >
        <Swiper
          spaceBetween={0}
          autoplay={
            autoplay
              ? {
                  delay: 3000,
                  disableOnInteraction: true,
                }
              : false
          }
          effect="coverflow"
          grabCursor={true}
          slidesPerView="auto"
          centeredSlides={true}
          loop={loop}
          coverflowEffect={{
            rotate: 30,
            stretch: 0,
            depth: 200,
            modifier: 1,
            slideShadows: true,
          }}
          navigation={
            showNavigation
              ? {
                  nextEl: ".swiper-button-next",
                  prevEl: ".swiper-button-prev",
                }
              : false
          }
          className="Carousal_003"
          modules={[EffectCoverflow, Autoplay, Pagination, Navigation]}
        >
          {videos.map((video, index) => (
            <SwiperSlide key={index}>
              <motion.div className="relative w-full h-full rounded-2xl overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.6)]">
                {isMobile ? (
                  <img
                    src={video.src}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  <video
                    src={video.src}
                    className="absolute inset-0 h-full w-full object-cover"
                    preload="none"
                    autoPlay
                    loop
                    muted
                    playsInline
                  />
                )}

                {/* Subtle floating gradient overlay for depth */}
                <motion.div
                  animate={{
                    background: [
                      "radial-gradient(circle at 30% 70%, rgba(255,0,150,0.15), transparent 60%)",
                      "radial-gradient(circle at 70% 30%, rgba(0,150,255,0.15), transparent 60%)",
                      "radial-gradient(circle at 50% 50%, rgba(255,255,0,0.15), transparent 60%)",
                    ],
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    repeatType: "reverse",
                  }}
                  className="absolute inset-0 pointer-events-none"
                />
              </motion.div>
            </SwiperSlide>
          ))}

          {showNavigation && (
            <div>
              <div className="swiper-button-next after:hidden">
                <ChevronRightIcon className="h-8 w-8 text-white" />
              </div>
              <div className="swiper-button-prev after:hidden">
                <ChevronLeftIcon className="h-8 w-8 text-white" />
              </div>
            </div>
          )}
        </Swiper>
      </motion.div>
    </motion.div>
  );
}
