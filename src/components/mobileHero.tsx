"use client";

import { Button } from "@/components/ui/button";
import { Phone, ThermometerSnowflake, Award, Wrench } from "lucide-react";

const background = "/mobilehero.webp";

export function HeroMobileHvac() {
  return (
    <section className="relative bg-background dark:bg-[#0b0b0f] w-full transition-colors duration-300">
      {/* Compact Image Header */}
      <div className="relative h-[40vh] w-full overflow-hidden">
        <img
          src={background}
          alt="HVAC technician servicing air conditioning unit"
          className="object-cover w-full h-full"
        />
        <div className="absolute inset-0 bg-linear-to-b from-transparent via-black/40 to-background dark:via-black/60 dark:to-[#0b0b0f]" />

        {/* Floating Badge */}
        <div
          className="absolute bottom-4 left-4 right-4 bg-card/95 dark:bg-[#1b1b21]/90 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-border dark:border-white/10"
          data-aos="fade-up-sm"
          data-aos-delay="150"
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs font-semibold text-primary uppercase tracking-wide dark:text-blue-400">
                Available Now
              </div>
              <div className="text-lg font-bold text-foreground dark:text-white">
                24/7 Emergency HVAC
              </div>
            </div>
            <ThermometerSnowflake className="h-10 w-10 text-accent dark:text-blue-300" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 py-8 space-y-6">
        <div className="space-y-3" data-aos="fade-up-sm">
          <h1 className="text-3xl font-bold tracking-tight leading-tight text-foreground dark:text-white">
            Keep Your Home Comfortable Year-Round
          </h1>

          <p
            className="text-base text-muted-foreground dark:text-gray-300 leading-relaxed"
            data-aos="fade-up-sm"
            data-aos-delay="100"
          >
            Expert installation, repair, and maintenance for all heating and
            cooling systems. EPA certified technicians with 15+ years of
            experience.
          </p>
        </div>

        {/* Prominent Phone CTA */}
        <div className="space-y-3" data-aos="zoom-in-sm" data-aos-delay="200">
          <Button
            size="lg"
            className="w-full h-18 text-md font-semibold dark:bg-blue-600 dark:hover:bg-blue-700 dark:text-white"
          >
            <Phone className="mr-2 h-5 w-5" />
            Emergency: (555) 234-5678
          </Button>

          <div
            className="grid grid-cols-2 gap-3"
            data-aos="fade-up-sm"
            data-aos-delay="300"
          >
            <Button
              variant="outline"
              className="h-12 bg-transparent dark:border-white/20 dark:text-white dark:hover:bg-white/10"
            >
              Free Quote
            </Button>
            <Button
              variant="outline"
              className="h-12 bg-transparent dark:border-white/20 dark:text-white dark:hover:bg-white/10"
            >
              Book Service
            </Button>
          </div>
        </div>

        {/* Services Grid */}
        <div className="pt-2" data-aos="fade-up-sm" data-aos-delay="350">
          <h3 className="text-sm font-semibold mb-3 text-muted-foreground dark:text-gray-400">
            Our Specialties
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              {
                icon: ThermometerSnowflake,
                title: "AC Repair",
                desc: "Fast service",
              },
              { icon: Wrench, title: "Installation", desc: "New systems" },
              { icon: Award, title: "Maintenance", desc: "Annual plans" },
              {
                icon: ThermometerSnowflake,
                title: "Heating",
                desc: "Furnace experts",
              },
            ].map(({ icon: Icon, title, desc }, i) => (
              <div
                key={i}
                className="flex items-start gap-2 p-3 rounded-lg bg-muted/50 dark:bg-white/5 border border-transparent dark:border-white/10 transition-colors"
                data-aos={i % 2 === 0 ? "fade-right-sm" : "fade-left-sm"}
              >
                <div className="h-8 w-8 rounded-full bg-primary/10 dark:bg-blue-900/40 flex items-center justify-center shrink-0 mt-0.5">
                  <Icon className="h-4 w-4 text-primary dark:text-blue-400" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-foreground dark:text-white">
                    {title}
                  </div>
                  <div className="text-xs text-muted-foreground dark:text-gray-400">
                    {desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Trust Bar */}
        <div
          className="flex items-center justify-around py-4 border-t border-border dark:border-white/10"
          data-aos="zoom-in-sm"
          data-aos-delay="400"
        >
          {[
            { value: "15+", label: "Years" },
            { value: "1000+", label: "Projects" },
            { value: "98%", label: "Satisfaction" },
          ].map((item, i) => (
            <div
              key={i}
              className="flex flex-col items-center text-center text-foreground dark:text-white"
            >
              <div className="text-xl font-bold">{item.value}</div>
              <div className="text-xs text-muted-foreground dark:text-gray-400">
                {item.label}
              </div>
              {i < 2 && (
                <div className="hidden sm:block h-8 w-px bg-border dark:bg-white/10 mx-3" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
