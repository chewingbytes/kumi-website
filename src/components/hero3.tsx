"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Play, Shield, Clock, ThumbsUp, Phone, Mail, MapPin } from "lucide-react";

const background = "/hero3.png";

export function HeroVideoBg() {
  useEffect(() => {
    import("aos").then((AOS) => {
      AOS.init({
        duration: 800,
        easing: "ease-out-quart",
        once: true,
        offset: 60,
      });
    });
  }, []);

  return (
    <section className="relative h-auto min-h-svh flex items-center justify-center overflow-hidden py-16 lg:py-24 w-full">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${background})`,
        }}
      >
        {/* Warm overlay for sunset glow */}
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/60 to-orange-400/20" />
      </div>

      {/* Content */}
      <div className="container relative z-10 mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center" data-aos="fade-up-sm">
          <div
            className="inline-flex items-center gap-2 rounded-full bg-orange-500/20 backdrop-blur-sm px-4 py-2 text-sm font-medium text-orange-100 mb-6 border border-orange-400/30"
            data-aos="fade-down-sm"
          >
            <Shield className="h-4 w-4 text-orange-300" />
            Singaporean-licensed & Insured Roofing Experts
          </div>

          <h1
            className="text-4xl font-bold tracking-tight text-amber-100 drop-shadow-lg sm:text-5xl xl:text-6xl 2xl:text-7xl mb-6"
            data-aos="zoom-in-sm"
          >
            Protect Your Home with Quality Roofing
          </h1>

          <p
            className="text-xl text-rose-100/90 leading-relaxed mb-8"
            data-aos="fade-up-sm"
            data-aos-delay="100"
          >
            From repairs to complete replacements, our skilled team ensures
            long-lasting, beautiful roofs that stand strong against time and
            weather.
          </p>

          <div
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
            data-aos="zoom-in-sm"
            data-aos-delay="200"
          >
            <Button
              size="lg"
              className="text-base bg-[#25D366] hover:bg-orange-400 text-black shadow-lg hover:shadow-orange-500/40"
            >
              Whatsapp Us Now
            </Button>
            <Button
              size="lg"
              className="text-base group bg-purple-700/40 hover:bg-purple-600/60 text-white backdrop-blur-md border border-purple-400/30"
            >
              <Play className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform text-amber-200" />
              Watch Our Work
            </Button>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
            <div
              className="bg-[#E9E4D8] rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
              data-aos="fade-right-sm"
            >
              <Clock className="h-8 w-8 text-orange-500 mb-3 mx-auto" />
              <div className="text-gray-900 font-semibold mb-1 text-lg text-center">
                Fast Response
              </div>
              <div className="text-sm text-gray-600 text-center">
                Same-day emergency service available
              </div>
            </div>

            <div
              className="bg-[#E9E4D8] rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
              data-aos="fade-up-sm"
              data-aos-delay="150"
            >
              <Shield className="h-8 w-8 text-purple-600 mb-3 mx-auto" />
              <div className="text-gray-900 font-semibold mb-1 text-lg text-center">
                Warranty Protected
              </div>
              <div className="text-sm text-gray-600 text-center">
                Comprehensive coverage on all work
              </div>
            </div>

            <div
              className="bg-[#E9E4D8] rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
              data-aos="fade-left-sm"
              data-aos-delay="300"
            >
              <ThumbsUp className="h-8 w-8 text-orange-500 mb-3 mx-auto" />
              <div className="text-gray-900 font-semibold mb-1 text-lg text-center">
                Quality Guaranteed
              </div>
              <div className="text-sm text-gray-600 text-center">
                100% satisfaction or money back
              </div>
            </div>
          </div>

          {/* Contact Banner */}
          <div
            className="bg-white/5 backdrop-blur-sm border border-white/20 rounded-xl p-6 flex flex-col sm:flex-row justify-center items-center gap-6 text-white shadow-lg mt-35"
            data-aos="fade-up-sm"
            data-aos-delay="400"
          >
            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-orange-300" />
              <span className="text-sm sm:text-base">
                123 Roofing Ave, Singapore 560123
              </span>
            </div>
            <div className="hidden sm:block h-5 w-px bg-white/30" />
            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-orange-300" />
              <span className="text-sm sm:text-base">+65 9123 4567</span>
            </div>
            <div className="hidden sm:block h-5 w-px bg-white/30" />
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-orange-300" />
              <span className="text-sm sm:text-base">contact@roofingpros.sg</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
