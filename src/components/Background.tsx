"use client";

import React from "react";
import { Spotlight } from "@/components/ui/spotlight-new";
import { BackgroundRippleEffect } from "./ui/background-ripple-effect";

export function SpotlightNewDemo() {
  return (
    <div className="h-svh w-full flex md:items-center md:justify-center bg-black/96 antialiased bg-grid-white/[0.02] relative overflow-hidden">
      <Spotlight />
      <BackgroundRippleEffect />
    </div>
  );
}
