"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Award, Users } from "lucide-react";
import { countUp } from "@/lib/utils/countup";
import { useEffect } from "react";

const background = "/hero2.jpg";

export function HeroOverlay() {
  useEffect(() => {
    if (typeof window !== "undefined") {
      countUp();
    }
  }, []);
  return (
    <section
      className="relative h-auto min-h-svh flex items-center justify-center overflow-hidden py-16 lg:py-24"
      data-aos="fade-up"
      data-aos-duration="800"
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${background})`,
        }}
      >
        <div className="absolute inset-0 bg-linear-to-r from-black via-black/85 to-black/0" />
      </div>

      {/* Content Grid */}
      <div className="container relative z-10 mx-auto px-4 mb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <div className="max-w-4xl text-center lg:text-left">
            <h1
              data-aos="fade-up-sm"
              data-aos-delay="100"
              className="text-4xl font-bold tracking-tight text-white text-balance sm:text-5xl lg:text-8xl mb-6"
            >
              Expert Electrical Services for Your Home & Business
            </h1>

            <p
              data-aos="fade-up-sm"
              data-aos-delay="200"
              className="text-lg sm:text-2xl text-white/90 leading-relaxed text-pretty mb-8"
            >
              Certified electricians providing safe, efficient solutions. From
              repairs to complete installations, we deliver quality workmanship
              every time.
            </p>

            {/* Buttons */}
            <div
              data-aos="zoom-in-sm"
              data-aos-delay="300"
              className="flex flex-col sm:flex-row gap-4 mb-12 justify-center lg:justify-start"
            >
              <Button
                size="lg"
                className="text-base bg-accent hover:bg-accent/90 text-accent-foreground transition-all hover:-translate-y-1"
              >
                Schedule Service
              </Button>
              <Button
                size="lg"
                className="text-base transition-all hover:-translate-y-1"
              >
                Emergency Call
              </Button>
            </div>

            {/* Stats */}
            <div
              data-aos="fade-up-sm"
              data-aos-delay="400"
              className="grid grid-cols-1 sm:grid-cols-3 gap-6"
            >
              <div
                className="flex items-center gap-3 text-white"
                data-aos="fade-right-sm"
                data-aos-delay="450"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/20">
                  <Star className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <span className="flex">
                    <div
                      data-countup
                      data-countup-number={5}
                      data-countup-duration="1500"
                      data-countup-easing="ease-in-out"
                      className="text-2xl font-bold"
                    />
                    <div className="text-2xl font-bold">/5</div>
                  </span>
                  <div className="text-sm text-white/80">Customer Rating</div>
                </div>
              </div>

              <div
                className="flex items-center gap-3 text-white"
                data-aos="fade-up-sm"
                data-aos-delay="500"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/20">
                  <Award className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <span className="flex">
                    <div
                      data-countup
                      data-countup-number={15}
                      data-countup-duration="2000"
                      data-countup-easing="ease-in-out"
                      className="text-2xl font-bold"
                    />
                    <div className="text-2xl font-bold">+</div>
                  </span>
                  <div className="text-sm text-white/80">Years Experience</div>
                </div>
              </div>

              <div
                className="flex items-center gap-3 text-white"
                data-aos="fade-left-sm"
                data-aos-delay="550"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/20">
                  <Users className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <span className="flex">
                    <div
                      data-countup
                      data-countup-number={5000}
                      data-countup-duration="2500"
                      data-countup-easing="ease-in-out"
                      className="text-2xl font-bold"
                    />
                    <div className="text-2xl font-bold">+</div>
                  </span>
                  <div className="text-sm text-white/80">Happy Clients</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <Card
            data-aos="fade-left-sm"
            data-aos-delay="300"
            className="shadow-xl bg-white/90 backdrop-blur-md"
          >
            <CardContent className="p-6 md:p-8">
              <div className="mb-6 text-center lg:text-left">
                <h2 className="text-2xl font-bold mb-2 text-gray-900">
                  Request a Free Quote
                </h2>
                <p className="text-gray-600">
                  Fill out the form and our team will get back to you within 24
                  hours.
                </p>
              </div>

              <form className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" placeholder="John Smith" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" type="tel" placeholder="(555) 123-4567" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="service">Service Needed</Label>
                  <select
                    id="service"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <option>Electrical Repairs</option>
                    <option>Wiring & Installation</option>
                    <option>Lighting Solutions</option>
                    <option>Safety Inspection</option>
                  </select>
                </div>
                <Button
                  type="submit"
                  className="w-full transition-all hover:-translate-y-1"
                  size="lg"
                >
                  Submit Request
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
