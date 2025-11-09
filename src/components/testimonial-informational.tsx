"use client";

import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";

export function SectionTestimonialsGallery() {
  const testimonials = [
    {
      name: "Jennifer Martinez",
      location: "Downtown LA",
      rating: 5,
      text: "Sparkle Clean transformed my office space. The attention to detail is incredible, and they always arrive on time. Best cleaning service I have ever used!",
      image: "desk1test.png",
      avatar: "https://picsum.photos/seed/person1/100/100",
    },
    {
      name: "David Thompson",
      location: "Pasadena",
      rating: 5,
      text: "After construction, my home was a disaster. Their deep cleaning service made it look brand new. Professional, thorough, and incredibly efficient.",
      image: "clean1test.png",
      avatar: "https://picsum.photos/seed/person2/100/100",
    },
    {
      name: "Lisa Park",
      location: "Santa Monica",
      rating: 5,
      text: "I have been using Sparkle Clean for two years now. They are reliable, trustworthy, and the quality never wavers. Highly recommend for recurring service!",
      image: "lisaparktest.png",
      avatar: "https://picsum.photos/seed/person3/100/100",
    },
  ];

  return (
    <section className="py-16 px-4 md:py-24 bg-[#A18089] text-[#FAFAFA]">
      <div className="mx-auto max-w-7xl">
        {/* HEADER */}
        <div className="mb-12 text-center">
          <h2
            data-aos="fade-down-sm"
            className="mb-4 text-4xl font-bold tracking-tight md:text-5xl text-[#FFFFFF]"
          >
            What Our Clients Say
          </h2>
          <p
            data-aos="fade-down-sm"
            data-aos-delay="100"
            className="mx-auto max-w-2xl text-lg text-[#F0E9EA]"
          >
            Join hundreds of satisfied customers who trust us with their homes
            and businesses. Real reviews from real people.
          </p>
        </div>

        {/* TESTIMONIALS */}
        <div className="mb-12 grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              data-aos="fade-up-sm"
              data-aos-delay={150 * index}
              className="overflow-hidden rounded-3xl shadow-2xl bg-[#E8E2DA] text-[#2C1C20]"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={testimonial.image}
                  alt={`${testimonial.name}'s space`}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-6">
                <div className="mb-4 flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 fill-[#E2B44D] text-[#E2B44D]"
                    />
                  ))}
                </div>
                <p className="mb-6 leading-relaxed text-[#3D2C31] italic">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-3">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="h-12 w-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold text-[#2C1C20]">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-[#5C3E45]">
                      {testimonial.location}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="relative rounded-3xl overflow-hidden shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1600&q=80"
            alt="Clean home background"
            className="absolute inset-0 h-full w-full object-cover"
            data-aos="fade-up-sm"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-[#3A2A2D]/70 backdrop-blur-sm" />

          {/* Content */}
          <div className="relative p-8 md:p-12 text-center text-[#FFFFFF]">
            <h3
              className="mb-4 text-3xl font-bold"
              data-aos="fade-up-sm"
              data-aos-delay="100"
            >
              Ready for a Spotless Space?
            </h3>
            <p
              className="mx-auto mb-8 max-w-xl text-lg text-[#F4F0F1]"
              data-aos="fade-up-sm"
              data-aos-delay="200"
            >
              Experience the difference professional cleaning makes. Book your
              first service today and see why our customers keep coming back.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button
                size="lg"
                className="bg-[#FFD580] text-[#3A2A2D] hover:bg-[#F5C56E] font-semibold"
                data-aos="fade-right-sm"
                data-aos-delay="250"
              >
                Get Free Quote
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-[#FDF7F4]/50 text-[#FFFFFF] hover:bg-white/10"
                data-aos="fade-left-sm"
                data-aos-delay="300"
              >
                View Pricing Plans
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
