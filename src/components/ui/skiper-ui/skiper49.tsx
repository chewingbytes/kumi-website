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

export function Skiper49({
  videos,
}: {
  videos: { src: string; title: string; desc: string }[];
}) {
  return (
    <div className="flex h-full w-full items-center justify-center overflow-hidden bg-black">
      <Carousel_003 videos={videos} showPagination loop autoplay />
    </div>
  );
}

function Carousel_003({
  videos,
  className,
  showPagination = false,
  showNavigation = false,
  loop = true,
  autoplay = false,
  spaceBetween = 50,
}: {
  videos: { src: string; title: string; desc: string }[];
  className?: string;
  showPagination?: boolean;
  showNavigation?: boolean;
  loop?: boolean;
  autoplay?: boolean;
  spaceBetween?: number;
}) {
  const css = `
  .Carousal_003 {
    width: 100%;
    height: 500px;
    padding-bottom: 80px !important;
  }

  .Carousal_003 .swiper-slide {
    width: 400px;
    height: 500px;
    border-radius: 24px;
    overflow: hidden;
    position: relative;
  }

  .swiper-pagination-bullet {
    background-color: #fff !important;
  }
  `;

  return (
    <motion.div
      initial={{ opacity: 0, translateY: 20 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ duration: 0.5 }}
      className={cn("relative w-full max-w-6xl px-5 py-20", className)}
    >
      <style>{css}</style>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full"
      >
        <Swiper
          spaceBetween={spaceBetween}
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
              <motion.div
                whileHover={{ scale: 1.03 }}
                transition={{ type: "spring", stiffness: 150 }}
                className="relative w-full h-full rounded-2xl overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.6)]"
              >
                <video
                  src={video.src}
                  className="absolute inset-0 h-full w-full object-cover"
                  autoPlay
                  loop
                  muted
                  playsInline
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90" />
                <div className="absolute bottom-0 p-6 text-white z-10">
                  <motion.h3
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="text-2xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-purple-400"
                  >
                    {video.title}
                  </motion.h3>
                  <motion.p
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="text-sm text-gray-200"
                  >
                    {video.desc}
                  </motion.p>
                </div>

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
