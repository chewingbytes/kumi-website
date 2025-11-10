"use client";

import { motion, MotionValue, useScroll, useTransform } from "framer-motion";
import Lenis from "lenis";
import { useEffect, useRef, useState } from "react";

const videos = [
  "https://somethingiswrongwithbryan.b-cdn.net/scroll.mp4",
  "https://somethingiswrongwithbryan.b-cdn.net/gardening.mp4",
  "https://somethingiswrongwithbryan.b-cdn.net/testimonial-testi.mp4",
  "https://somethingiswrongwithbryan.b-cdn.net/gallery1.mp4",
  "https://somethingiswrongwithbryan.b-cdn.net/roofinghero.mov",
  "https://somethingiswrongwithbryan.b-cdn.net/grennery.mp4",
  "https://somethingiswrongwithbryan.b-cdn.net/hero2%20(1).mp4",
  "https://somethingiswrongwithbryan.b-cdn.net/plumbercontact.mov",
  "https://somethingiswrongwithbryan.b-cdn.net/faq-minimal-roofing.mp4",
  "https://somethingiswrongwithbryan.b-cdn.net/expertelectricalform.mov",
  "https://somethingiswrongwithbryan.b-cdn.net/gallery2.mp4",
  "https://somethingiswrongwithbryan.b-cdn.net/informational.mp4",
  "https://somethingiswrongwithbryan.b-cdn.net/informationa.mp4",
  "https://somethingiswrongwithbryan.b-cdn.net/kumon.mp4",
  "https://somethingiswrongwithbryan.b-cdn.net/section-showcase.mp4",
  "https://somethingiswrongwithbryan.b-cdn.net/blog.mp4",
  "https://somethingiswrongwithbryan.b-cdn.net/mobilehero.mov",
];

const images = [
  "https://somethingiswrongwithbryan.b-cdn.net/scroll.png",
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
  "https://somethingiswrongwithbryan.b-cdn.net/section-showcase.png",
  "https://somethingiswrongwithbryan.b-cdn.net/blog.png",
  "https://somethingiswrongwithbryan.b-cdn.net/mobilehero.png",
];

const Skiper30 = () => {
  const gallery = useRef<HTMLDivElement>(null);
  const [dimension, setDimension] = useState({ width: 0, height: 0 });

  const { scrollYProgress } = useScroll({
    target: gallery,
    offset: ["start end", "end start"],
  });

  const { height, width } = dimension;

  // Parallax motion
  const y1 = useTransform(scrollYProgress, [0, 1], [0, height * 2]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, height * 3]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, height * 1.5]);

  useEffect(() => {
    const lenis = new Lenis({ syncTouch: true });

    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };

    const resize = () => {
      setDimension({ width: window.innerWidth, height: window.innerHeight });
    };

    window.addEventListener("resize", resize);
    requestAnimationFrame(raf);
    resize();

    return () => {
      window.removeEventListener("resize", resize);
    };
  }, []);

  const mediaArray = width < 1350 ? images : videos;

  const numColumns = width < 1350 ? 2 : 3;

  const columns = Array.from({ length: numColumns }, (_, i) =>
    mediaArray.filter((_, index) => index % numColumns === i)
  );

  return (
    <main className="w-full">
      <div
        ref={gallery}
        className="relative flex h-[175vh] gap-x-[2vw] overflow-hidden bg-[#F2F3F4] p-[3vw] sm:p-[2vw]"
      >
        {columns.map((colMedia, i) => (
          <Column
            key={i}
            media={colMedia}
            y={i === 0 ? y1 : i === 1 ? y2 : y3}
            columnIndex={i}
            numColumns={numColumns}
            isVideo={width >= 1350}
          />
        ))}
      </div>
    </main>
  );
};

type ColumnProps = {
  media: string[];
  y: MotionValue<number>;
  columnIndex: number;
  numColumns: number;
  isVideo: boolean;
};

const Column = ({
  media,
  y,
  columnIndex,
  numColumns,
  isVideo,
}: ColumnProps) => {
  const topOffsets = ["-40%", "-70%", "-30%"];

  return (
    <motion.div
      className={`relative flex flex-col ${
        numColumns === 2 ? "w-1/2" : "w-1/3"
      }`}
      style={{ y, top: topOffsets[columnIndex] || "-50%" }}
    >
      {media.map((src, i) => (
        <div
          key={i}
          className="relative w-full overflow-hidden mb-[2vw] rounded-xl sm:rounded-4xl shadow-lg hover:shadow-2xl transition-all duration-300 min-h-fit"
        >
          {isVideo ? (
            <video
              src={src}
              className="pointer-events-none object-cover w-full"
              autoPlay
              muted
              loop
              playsInline
            />
          ) : (
            <img
              src={src}
              alt="media"
              className="pointer-events-none object-cover w-full"
            />
          )}
        </div>
      ))}
    </motion.div>
  );
};

export { Skiper30 };
