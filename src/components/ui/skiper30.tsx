"use client";

import { motion, MotionValue, useScroll, useTransform } from "framer-motion";
import Lenis from "lenis";
import { useEffect, useRef, useState } from "react";

const images = [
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

// const images = [
//   // "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/blog.mov",
//   "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/scroll.mp4",
//   "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/gardening.mp4",
//   "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/testimonial-testi.mp4",
//   "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/gallery1.mp4",
//   "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/roofinghero.mov",
//   "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/grennery.mp4",
//   "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/hero2%20(1).mp4",
//   "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/plumbercontact.mov",
//   "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/faq-minimal-roofing.mp4",
//   "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/expertelectricalform.mov",
//   "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/gallery2.mp4",
//   "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/informational.mp4",
//   "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/informationa.mp4",
//   "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/kumon.mp4",
//   "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/section-showcase.mp4",
//   "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/blog.mp4",
//   "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/mobilehero.mov",
// ];

const Skiper30 = () => {
  const gallery = useRef<HTMLDivElement>(null);
  const [dimension, setDimension] = useState({ width: 0, height: 0 });

  const { scrollYProgress } = useScroll({
    target: gallery,
    offset: ["start end", "end start"],
  });

  const { height } = dimension;

  // Parallax motion
  const y1 = useTransform(scrollYProgress, [0, 1], [0, height * 2]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, height * 3]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, height * 1.5]);

  useEffect(() => {
    const lenis = new Lenis({
      syncTouch: true,
    });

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

  // ✅ Dynamically determine number of columns (2 for small screens, 3 for larger)
  const numColumns = dimension.width < 1350 ? 2 : 3;

  const columns = Array.from({ length: numColumns }, (_, i) =>
    images.filter((_, index) => index % numColumns === i)
  );

  return (
    <main className="w-full">
      <div
        ref={gallery}
        className="relative box-border flex h-[175vh] gap-x-[2vw] overflow-hidden bg-[#F2F3F4] p-[3vw] sm:p-[2vw]"
      >
        {columns.map((colImages, i) => (
          <Column
            key={i}
            images={colImages}
            y={i === 0 ? y1 : i === 1 ? y2 : y3}
            columnIndex={i}
            numColumns={numColumns}
          />
        ))}
      </div>
    </main>
  );
};

type ColumnProps = {
  images: string[];
  y: MotionValue<number>;
  columnIndex: number;
  numColumns: number;
};

const Column = ({ images, y, columnIndex, numColumns }: ColumnProps) => {
  const topOffsets = ["-40%", "-70%", "-30%"];

  return (
    <motion.div
      className={`relative flex flex-col ${
        numColumns === 2 ? "w-1/2" : "w-1/3"
      }`}
      style={{ y, top: topOffsets[columnIndex] || "-50%" }}
    >
      {images.map((src, i) => {
        const isVideo =
          src.startsWith("https:") ||
          src.endsWith(".mp4") ||
          src.endsWith(".webm") ||
          src.endsWith(".mov");

        return (
          <div
            key={i}
            className="relative w-full overflow-hidden mb-[2vw] rounded-lg sm:rounded-4xl shadow-lg hover:shadow-2xl transition-shadow duration-300 min-h-fit"
          >
            {isVideo ? (
              <video
                src={src}
                className="pointer-events-none object-cover"
                autoPlay
                muted
                loop
                playsInline
              />
            ) : (
              <img
                src={src}
                alt="media"
                className="pointer-events-none object-cover"
              />
            )}
          </div>
        );
      })}
    </motion.div>
  );
};

export { Skiper30 };
