"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";

type VideoCard = {
  id: number;
  src: string;
  title: string;
  desc: string;
};

export const VideoGrid = ({ videos }: { videos: VideoCard[] }) => {
  const [selected, setSelected] = useState<VideoCard | null>(null);
  const [lastSelected, setLastSelected] = useState<VideoCard | null>(null);

  const handleClick = (card: VideoCard) => {
    setLastSelected(selected);
    setSelected(card);
  };

  const handleOutsideClick = () => {
    setLastSelected(selected);
    setSelected(null);
  };

  return (
    <div className="relative max-w-472 mx-auto py-6 sm:py-8 lg:py-30 px-4 sm:px-6">
      <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-center mb-20 bg-clip-text text-transparent bg-linear-to-r from-white to-gray-400 text-balance capitalize">
        New sections out every week
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-10 items-center">
        {videos.map((card, i) => (
          <div key={i} className={cn(card, "")}>
            <motion.div
              onClick={() => handleClick(card)}
              className={cn(
                card,
                "group relative overflow-hidden",
                selected?.id === card.id
                  ? "rounded-2xl sm:rounded-3xl cursor-pointer fixed inset-9 sm:inset-14 lg:inset-auto lg:top-1/2 lg:left-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 lg:h-[90vh] lg:w-[90vw] lg:max-w-8xl z-50"
                  : lastSelected?.id === card.id
                  ? // Increased mobile card height from h-64 to h-96 (384px) to fill more screen space
                    "z-40 rounded-2xl sm:rounded-3xl h-96 sm:h-[28rem] lg:h-160 xl:h-180 w-full"
                  : // Increased mobile card height from h-64 to h-96 (384px) to fill more screen space
                    "rounded-2xl sm:rounded-3xl h-96 sm:h-[28rem] lg:h-160 xl:h-180 w-full"
              )}
              layout
              layoutId={`card-${card.id}`}
              transition={{
                type: "spring",
                stiffness: 500,
                damping: 25,
              }}
            >
              {selected?.id === card.id && <SelectedCard selected={selected} />}
              <ImageComponent card={card} isPopupOpen={!!selected} />
            </motion.div>
          </div>
        ))}
        <AnimatePresence>
          {selected && (
            <motion.div
              onClick={handleOutsideClick}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="fixed inset-0 bg-black z-40 cursor-pointer"
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const ImageComponent = ({
  card,
  isPopupOpen,
}: {
  card: VideoCard;
  isPopupOpen: boolean;
}) => {
  return (
    <>
      <motion.video
        layoutId={`video-${card.id}`}
        src={card.src}
        autoPlay
        muted
        loop
        playsInline
        layout="position"
        className={cn(
          "absolute inset-0 w-full h-full object-cover transition duration-700",
          isPopupOpen
            ? "brightness-100" // No hover effect if popup is open
            : "brightness-40 group-hover:brightness-60" // Enable hover only when popup is closed
        )}
      />
      <motion.div
        layoutId={`overlay-${card.id}`}
        layout="position"
        className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/10 opacity-100 transition duration-700"
      />
      <motion.div
        layoutId={`content-${card.id}`}
        layout="position"
        className="absolute bottom-0 p-4 sm:p-6 lg:p-8 z-10 w-full"
      >
        <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-2 sm:mb-3 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 text-balance">
          {card.title}
        </h3>
        <p className="text-gray-300 text-sm sm:text-base leading-relaxed line-clamp-2 sm:line-clamp-3">
          {card.desc}
        </p>
      </motion.div>
    </>
  );
};

const SelectedCard = ({ selected }: { selected: VideoCard | null }) => {
  return (
    <div className="bg-transparent h-full w-full flex flex-col justify-end rounded-lg shadow-2xl relative z-[60]">
      <motion.div
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 0.6,
        }}
        transition={{
          duration: 0.15,
        }}
        className="absolute inset-0 h-full w-full z-10"
      />
      <motion.div
        layoutId={`content-${selected?.id}`}
        initial={{
          opacity: 0,
          y: 100,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        exit={{
          opacity: 0,
          y: 100,
        }}
        transition={{
          duration: 0.2,
          ease: "easeInOut",
        }}
        className="relative px-4 sm:px-6 lg:px-8 pb-6 sm:pb-8 lg:pb-12 z-[70] text-white text-sm sm:text-base lg:text-2xl leading-relaxed"
      >
        {selected?.desc}
      </motion.div>
    </div>
  );
};
