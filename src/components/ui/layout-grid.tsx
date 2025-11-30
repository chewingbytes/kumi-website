"use client";
import React, { useState, type JSX } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

type Card = {
  id: number;
  content: JSX.Element | React.ReactNode | string;
  className: string;
  video: string; // changed from thumbnail
};

const SkeletonOne = () => (
  <div data-aos="fade-up-sm">
    <p className="font-bold md:text-4xl text-xl text-white">
      With a single click of a button
    </p>
    <p className="font-normal text-base my-4 max-w-lg text-neutral-200">
      Alert parents that their child has completed their work and is ready for
      pickup via Whatsapp, Telegram, or Email.
    </p>
  </div>
);

const SkeletonFour = () => (
  <div data-aos="fade-up-sm">
    <p className="font-bold md:text-4xl text-xl text-white">
      Receive Automated Reports
    </p>
    <p className="font-normal text-base my-4 max-w-lg text-neutral-200">
      Class is done for day! Click the "finish the day" button to send an
      automated excel report of lesson duration, attendance, punctuality, and
      student progress.
    </p>
  </div>
);

const SkeletonThree = () => (
  <div data-aos="fade-up-sm">
    <p className="font-bold md:text-4xl text-xl text-white">
      Track attendance with QR Codes
    </p>
    <p className="font-normal text-base my-4 max-w-lg text-neutral-200">
      Slide each QR code into your students’ folders and scan to check-in and
      check-out instantly.
    </p>
  </div>
);

const SkeletonTwo = () => (
  <div data-aos="fade-up-sm">
    <p className="font-bold md:text-4xl text-xl text-white">
      Manage your students
    </p>
    <p className="font-normal text-base my-4 max-w-lg text-neutral-200">
      Add, update, or remove students directly in the app.
    </p>
  </div>
);

const cards: Card[] = [
  {
    id: 1,
    content: <SkeletonOne />,
    className: "md:col-span-2",
    video:
      "https://rpkkdaycyqchqenfiful.supabase.co/storage/v1/object/sign/videos/video_2025-11-30_13-54-21.mp4?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8yNDc1ZGM0NS01ZjhhLTQ1MmEtYmY5MC1kNjRkN2JhMGI5OTAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJ2aWRlb3MvdmlkZW9fMjAyNS0xMS0zMF8xMy01NC0yMS5tcDQiLCJpYXQiOjE3NjQ0ODc0OTksImV4cCI6MTc5NjAyMzQ5OX0.Jn3sd6IryAGTtuAe_jfpkc2ZGW-77H0yoYhf4JL8ghI",
  },
  {
    id: 2,
    content: <SkeletonTwo />,
    className: "col-span-1",
    video:
      "https://rpkkdaycyqchqenfiful.supabase.co/storage/v1/object/sign/videos/student-management.mp4?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8yNDc1ZGM0NS01ZjhhLTQ1MmEtYmY5MC1kNjRkN2JhMGI5OTAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJ2aWRlb3Mvc3R1ZGVudC1tYW5hZ2VtZW50Lm1wNCIsImlhdCI6MTc2NDQ4NzQ5MSwiZXhwIjoxNzk2MDIzNDkxfQ.z3J52wwSzS9J0gg51stob49mRGPmJEYoC_DrIx1P2TU",
  },
  {
    id: 3,
    content: <SkeletonThree />,
    className: "col-span-1",
    video:
      "https://rpkkdaycyqchqenfiful.supabase.co/storage/v1/object/sign/videos/video_2025-11-30_13-55-00.mp4?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8yNDc1ZGM0NS01ZjhhLTQ1MmEtYmY5MC1kNjRkN2JhMGI5OTAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJ2aWRlb3MvdmlkZW9fMjAyNS0xMS0zMF8xMy01NS0wMC5tcDQiLCJpYXQiOjE3NjQ0ODc1MDYsImV4cCI6MTc5NjAyMzUwNn0.RGwea0k4XiKRQxbFSsKuoMzWElR35eb-u7V_cA79VWA",
  },
  {
    id: 4,
    content: <SkeletonFour />,
    className: "md:col-span-2",
    video:
      "https://rpkkdaycyqchqenfiful.supabase.co/storage/v1/object/sign/videos/report%20(1).mp4?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8yNDc1ZGM0NS01ZjhhLTQ1MmEtYmY5MC1kNjRkN2JhMGI5OTAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJ2aWRlb3MvcmVwb3J0ICgxKS5tcDQiLCJpYXQiOjE3NjQ0ODc0NzksImV4cCI6MTc5NjAyMzQ3OX0.8d9nUsSSs9khUpq495LC5y5J8Gdt9T76OBbhlps6K-4",
  },
];

export const LayoutGrid = () => {
  const [selected, setSelected] = useState<Card | null>(null);
  const [lastSelected, setLastSelected] = useState<Card | null>(null);

  const handleClick = (card: Card) => {
    setLastSelected(selected);
    setSelected(card);
  };

  const handleOutsideClick = () => {
    setLastSelected(selected);
    setSelected(null);
  };

  return (
    <div className="w-full min-h-[700px] grid grid-cols-2 md:grid-cols-3 mx-auto gap-4 relative rounded-xl">
      {cards.map((card, i) => (
        <div key={i} className={cn(card.className, "")}>
          <motion.div
            onClick={() => handleClick(card)}
            className={cn(
              card.className,
              "relative overflow-hidden",
              selected?.id === card.id
                ? "rounded-xl cursor-pointer absolute inset-0 h-1/2 w-5/6 md:w-1/2 m-auto z-50 flex justify-center items-center flex-wrap flex-col"
                : selected
                ? "rounded-xl h-full w-full brightness-50"
                : "rounded-xl h-full w-full"
            )}
            layoutId={`card-${card.id}`}
          >
            {selected?.id === card.id && <SelectedCard selected={selected} />}
            <VideoComponent card={card} />
          </motion.div>
        </div>
      ))}

      <motion.div
        onClick={handleOutsideClick}
        className={cn(
          "absolute h-full w-full left-0 top-0 bg-black opacity-0 z-10 rounded-xl",
          selected?.id ? "pointer-events-auto" : "pointer-events-none"
        )}
        animate={{ opacity: selected?.id ? 0.5 : 0 }}
      />
    </div>
  );
};

const VideoComponent = ({ card }: { card: Card }) => {
  return (
    <motion.video
      layoutId={`image-${card.id}-image`}
      src={card.video}
      muted
      autoPlay
      loop
      playsInline
      className={cn(
        "object-cover object-top absolute inset-0 h-full w-full transition duration-200"
      )}
    />
  );
};

const SelectedCard = ({ selected }: { selected: Card | null }) => {
  return (
    <div className="bg-transparent h-full w-full flex flex-col justify-end rounded-lg shadow-2xl relative z-60">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="
          absolute inset-0 h-full w-full 
          bg-gradient-to-t 
          from-black/90
          via-black/80 
          to-transparent 
          z-10
        "
      />

      <motion.div
        layoutId={`content-${selected?.id}`}
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 100 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="
          relative z-20 px-8 pb-6
          text-white 
          drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]
        "
      >
        {selected?.content}
      </motion.div>
    </div>
  );
};
