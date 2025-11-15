import { useEffect } from "react";
import { countUp } from "@/lib/utils/countup";

export function WeeklyCountUp({
  number = 40,
  duration = 1500,
  easing = "ease-in-out",
  className = "",
}) {
  useEffect(() => {
    if (typeof window !== "undefined") {
      countUp();
    }
  }, []);

  return (
    <div className="flex items-center justify-center">
      <div
        data-countup
        data-countup-number={number}
        data-countup-duration={duration}
        data-countup-easing={easing}
        className={`text-3xl md:text-xl font-semibold text-white ${className}`}
      />
      <span
        className={`text-3xl md:text-xl font-semibold text-white mr-2 ${className}`}
      >
        +
      </span>
      <span className="text-gray-400 text-sm md:text-base">
        sections available today · updated weekly
      </span>
    </div>
  );
}
