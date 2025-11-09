"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import ReactLenis from "lenis/react";
import React, { useRef } from "react";

const projects = [
  {
    src: "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/gardening.mp4",
  },
  {
    src: "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/testimonial-testi.mp4",
  },
  {
    src: "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/informational.mp4",
  },
  {
    src: "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/roofinghero.mov",
  },
  {
    src: "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/grennery.mp4",
  },
  {
    src: "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/hero2%20(1).mp4",
  },
  {
    src: "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/plumbercontact.mov",
  },
  {
    src: "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/expertelectricalform.mov",
  },
  {
    src: "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/informationa.mp4",
  },
  {
    src: "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/kumon.mp4",
  },
  {
    src: "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/section-showcase.mp4",
  },
  {
    src: "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/blog.mp4",
  },
];

const StickyCard_001 = ({
  i,
  src,
  progress,
  range,
  targetScale,
}: {
  i: number;
  src: string;
  progress: any;
  range: [number, number];
  targetScale: number;
}) => {
  const container = useRef<HTMLDivElement>(null);
  const scale = useTransform(progress, range, [1, targetScale]);

  const isVideo =
    src.endsWith(".mp4") || src.endsWith(".webm") || src.endsWith(".mov");

  return (
    <div
      ref={container}
      className="sticky top-0 flex items-center justify-center"
    >
      <motion.div
        style={{
          scale,
          top: `calc(-5vh + ${i * 20 + 250}px)`,
        }}
        className="rounded-2xl relative -top-1/4 flex min-h-max w-auto origin-top flex-col overflow-hidden shadow-2xl bg-white"
      >
        {isVideo ? (
          <video
            src={src}
            className="pointer-events-none object-cover w-full h-full"
            // autoPlay
            // muted
            // loop
            // playsInline
          />
        ) : (
          <img
            src={src}
            alt="media"
            className="pointer-events-none object-cover w-full h-full"
          />
        )}
      </motion.div>
    </div>
  );
};

const Skiper16 = () => {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  return (
    <ReactLenis root>
      <main
        ref={container}
        className="relative flex w-full flex-col items-center justify-center pb-[40vh]"
      >
        {projects.map((project, i) => {
          const start = (i / projects.length) * 0.8; 
          const end = start + 0.2;

          return (
            <StickyCard_001
              key={`p_${i}`}
              i={i}
              {...project}
              progress={scrollYProgress}
              range={[start, end]}
              targetScale={0.8 - i * 0.02}
            />
          );
        })}
      </main>
    </ReactLenis>
  );
};

export { Skiper16, StickyCard_001 };
