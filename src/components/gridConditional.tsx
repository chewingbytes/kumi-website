"use client";
import { useEffect, useState } from "react";
import { Skiper30 } from "@/components/ui/skiper30";
import { Skiper16 } from "./ui/skiper-ui/skiper16";

export default function ViewportConditional() {
  const [isLarge, setIsLarge] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsLarge(window.innerWidth >= 1200);
    handleResize(); // run once
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (isLarge) {
    return <Skiper30 />;
  }

  // Fallback content for smaller screens
  return <Skiper16 />;
}
