"use client";

import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Zap } from "lucide-react";
import { useState } from "react";

export default function GallerySliderElectrical() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const projects = [
    {
      id: 1,
      title: "Smart Home Installation",
      description:
        "Complete electrical upgrade with smart lighting and automation",
      image: "/hero2.jpg",
    },
    {
      id: 2,
      title: "Panel Upgrade",
      description: "Modern 200-amp panel installation for growing home needs",
      image: "/roof3section-showcase.png",
    },
    {
      id: 3,
      title: "Commercial Wiring",
      description: "Full electrical system for new office building",
      image: "/faq-minimal-roofing5.png",
    },
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % projects.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  return (
    <section
      className="py-20 bg-amber-50"
      data-aos="fade-up-sm"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' version='1.1' xmlns:xlink='http://www.w3.org/1999/xlink' xmlns:svgjs='http://svgjs.dev/svgjs' width='1440' height='560' preserveAspectRatio='none' viewBox='0 0 1440 560'%3e%3cg clip-path='url(%26quot%3b%23SvgjsClipPath1058%26quot%3b)' fill='none'%3e%3cpath d='M383.4 162.67C409.97 163.73 438.8 158.35 456.1 138.15 472.66 118.81 466.83 90.91 466.66 65.45 466.49 40.28 472.4 12.03 455.12-6.27 437.61-24.81 408.89-23.28 383.4-22.73 358.66-22.2 332.26-20.69 314.69-3.26 297.07 14.22 294.21 40.63 294.5 65.45 294.79 89.9 299.78 114.53 316.28 132.57 333.48 151.38 357.93 161.65 383.4 162.67' fill='rgba(255%2c 230%2c 4%2c 1)' stroke='none'%3e%3c/path%3e%3cpath d='M368.4 154.67C394.97 155.73 423.8 150.35 441.1 130.15 457.66 110.81 451.83 82.91 451.66 57.45 451.49 32.28 457.4 4.03 440.12-14.27 422.61-32.81 393.89-31.28 368.4-30.73 343.66-30.2 317.26-28.69 299.69-11.26 282.07 6.22 279.21 32.63 279.5 57.45 279.79 81.9 284.78 106.53 301.28 124.57 318.48 143.38 342.93 153.65 368.4 154.67' fill='none' stroke-width='2' stroke='%23b5a300'%3e%3c/path%3e%3cpath d='M1098.41 216.73C1123.69 215.99 1142.25 195.33 1159.51 176.84 1175.95 159.23 1191.97 139.82 1192.7 115.74 1193.45 91.06 1182.18 66.76 1163.33 50.82 1145.71 35.93 1121.46 37.02 1098.41 36.02 1073.7 34.95 1046.74 29.26 1027.62 44.95 1007.38 61.56 1000.1 89.59 1001.26 115.74 1002.37 140.81 1016.25 162.43 1033.64 180.51 1051.46 199.04 1072.71 217.48 1098.41 216.73' fill='rgba(255%2c 230%2c 4%2c 1)' stroke='none'%3e%3c/path%3e%3cpath d='M1117.41 229.73C1142.69 228.99 1161.25 208.33 1178.51 189.84 1194.95 172.23 1210.97 152.82 1211.7 128.74 1212.45 104.06 1201.18 79.76 1182.33 63.82 1164.71 48.93 1140.46 50.02 1117.41 49.02 1092.7 47.95 1065.74 42.26 1046.62 57.95 1026.38 74.56 1019.1 102.59 1020.26 128.74 1021.37 153.81 1035.25 175.43 1052.64 193.51 1070.46 212.04 1091.71 230.48 1117.41 229.73' fill='none' stroke-width='2' stroke='%23b5a300'%3e%3c/path%3e%3cpath d='M1052.12 475.06C1073.17 475.3 1090.33 460.36 1105.12 445.38 1119.78 430.53 1134.14 413.25 1133.73 392.38 1133.33 371.77 1117.99 355.65 1103.09 341.41 1088.64 327.6 1072.11 314.34 1052.12 314.39 1032.17 314.44 1014.49 326.61 1001.41 341.67 989.25 355.67 984.59 373.84 984.4 392.38 984.2 411.16 988.44 429.63 1000.34 444.16 1013.58 460.33 1031.22 474.82 1052.12 475.06' fill='rgba(255%2c 230%2c 4%2c 1)' stroke='none'%3e%3c/path%3e%3cpath d='M1036.12 466.06C1057.17 466.3 1074.33 451.36 1089.12 436.38 1103.78 421.53 1118.14 404.25 1117.73 383.38 1117.33 362.77 1101.99 346.65 1087.09 332.41 1072.64 318.6 1056.11 305.34 1036.12 305.39 1016.17 305.44 998.49 317.61 985.41 332.67 973.25 346.67 968.59 364.84 968.4 383.38 968.2 402.16 972.44 420.63 984.34 435.16 997.58 451.33 1015.22 465.82 1036.12 466.06' fill='none' stroke-width='2' stroke='%23b5a300'%3e%3c/path%3e%3cpath d='M-5.23 237.63C22.48 236.78 51.67 236.05 72.18 217.41 93.47 198.06 101.37 168.76 102.18 140 103.02 110.28 97.73 79.09 76.68 58.09 55.65 37.11 24.46 32.28-5.23 32.84-34.26 33.38-64.42 39.77-84.13 61.1-103.29 81.82-103.68 111.79-104.28 140-104.9 169.1-108.3 201.91-87.57 222.34-66.9 242.71-34.24 238.52-5.23 237.63' fill='rgba(225%2c 113%2c 0%2c 1)' stroke='none'%3e%3c/path%3e%3cpath d='M3.77 224.63C31.48 223.78 60.67 223.05 81.18 204.41 102.47 185.06 110.37 155.76 111.18 127 112.02 97.28 106.73 66.09 85.68 45.09 64.65 24.11 33.46 19.28 3.77 19.84-25.26 20.38-55.42 26.77-75.13 48.1-94.29 68.82-94.68 98.79-95.28 127-95.9 156.1-99.3 188.91-78.57 209.34-57.9 229.71-25.24 225.52 3.77 224.63' fill='none' stroke-width='2' stroke='%239e4f00'%3e%3c/path%3e%3cpath d='M426.47 585.18C451.75 584.18 478.39 583.36 496.95 566.17 516.06 548.47 524.6 521.7 523.08 495.69 521.64 471.03 507.57 449.46 489.16 433 471.85 417.52 449.69 409.76 426.47 409.32 402.74 408.87 379.03 414.73 361.38 430.6 342.8 447.3 332.39 470.79 330.41 495.69 328.25 522.91 330.18 553.38 350.16 572 369.79 590.29 399.66 586.24 426.47 585.18' fill='rgba(225%2c 113%2c 0%2c 1)' stroke='none'%3e%3c/path%3e%3cpath d='M440.47 568.18C465.75 567.18 492.39 566.36 510.95 549.17 530.06 531.47 538.6 504.7 537.08 478.69 535.64 454.03 521.57 432.46 503.16 416 485.85 400.52 463.69 392.76 440.47 392.32 416.74 391.87 393.03 397.73 375.38 413.6 356.8 430.3 346.39 453.79 344.41 478.69 342.25 505.91 344.18 536.38 364.16 555 383.79 573.29 413.66 569.24 440.47 568.18' fill='none' stroke-width='2' stroke='%239e4f00'%3e%3c/path%3e%3cpath d='M613.55 417.43C633.05 417.16 646.42 399.48 659.61 385.12 672 371.63 685.71 357.38 685.55 339.06 685.39 320.84 671.59 306.79 658.82 293.79 645.89 280.63 631.94 267.26 613.55 265.74 593.87 264.11 573.56 271.16 560.12 285.63 547.05 299.7 544.28 319.89 545.43 339.06 546.51 356.95 554.43 372.89 566.19 386.42 579.06 401.23 593.93 417.7 613.55 417.43' fill='rgba(225%2c 113%2c 0%2c 1)' stroke='none'%3e%3c/path%3e%3cpath d='M605.55 422.43C625.05 422.16 638.42 404.48 651.61 390.12 664 376.63 677.71 362.38 677.55 344.06 677.39 325.84 663.59 311.79 650.82 298.79 637.89 285.63 623.94 272.26 605.55 270.74 585.87 269.11 565.56 276.16 552.12 290.63 539.05 304.7 536.28 324.89 537.43 344.06 538.51 361.95 546.43 377.89 558.19 391.42 571.06 406.23 585.93 422.7 605.55 422.43' fill='none' stroke-width='2' stroke='%239e4f00'%3e%3c/path%3e%3c/g%3e%3cdefs%3e%3cclipPath id='SvgjsClipPath1058'%3e%3crect width='1440' height='560' x='0' y='0'%3e%3c/rect%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e");`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2
            className="text-4xl md:text-6xl font-bold text-amber-950 mb-4"
            data-aos="fade-down-sm"
            data-aos-delay="100"
          >
            Featured Electrical Projects
          </h2>
          <p
            className="text-xl text-amber-800 max-w-2xl mx-auto"
            data-aos="fade-down-sm"
            data-aos-delay="200"
          >
            Showcasing excellence in residential and commercial electrical work
          </p>
        </div>

        <div className="relative max-w-7xl mx-auto mb-12">
          <div
            className="relative overflow-hidden rounded-2xl aspect-2/1 bg-amber-900 shadow-2xl"
            data-aos="zoom-in-sm"
            data-aos-delay="300"
          >
            <img
              src={projects[currentIndex].image || "/placeholder.svg"}
              alt={projects[currentIndex].title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-amber-950/95 via-amber-950/60 to-transparent">
              <div
                className="absolute bottom-0 left-0 right-0 p-8 md:p-12"
                data-aos="fade-up-sm"
              >
                <div
                  className="flex items-center gap-2 mb-3"
                  data-aos="fade-right-sm"
                >
                  <Zap className="h-6 w-6 text-amber-400" />
                  <span className="text-amber-400 font-semibold">
                    Project {currentIndex + 1} of {projects.length}
                  </span>
                </div>
                <h3
                  className="text-3xl md:text-4xl font-bold text-white mb-3"
                  data-aos="fade-left-sm"
                >
                  {projects[currentIndex].title}
                </h3>
                <p
                  className="text-lg text-amber-100 max-w-2xl"
                  data-aos="fade-up-sm"
                >
                  {projects[currentIndex].description}
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-amber-900/80 hover:bg-amber-900 text-white p-3 rounded-full transition-colors"
            aria-label="Previous project"
            data-aos="fade-right-sm"
            data-aos-delay="350"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-amber-900/80 hover:bg-amber-900 text-white p-3 rounded-full transition-colors"
            aria-label="Next project"
            data-aos="fade-left-sm"
            data-aos-delay="400"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          <div
            className="flex justify-center gap-2 mt-6"
            data-aos="zoom-out-sm"
            data-aos-delay="450"
          >
            {projects.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2 rounded-full transition-all ${
                  index === currentIndex
                    ? "w-8 bg-amber-600"
                    : "w-2 bg-amber-300"
                }`}
                aria-label={`Go to project ${index + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="text-center" data-aos="zoom-in-sm" data-aos-delay="500">
          <Button
            size="lg"
            className="bg-amber-600 hover:bg-amber-700 text-white"
          >
            <Zap className="mr-2 h-5 w-5" />
            Get Your Free Estimate
          </Button>
        </div>
      </div>
    </section>
  );
}
