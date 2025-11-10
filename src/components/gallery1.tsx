"use client";

import { Button } from "@/components/ui/button";
import { Shield, Phone } from "lucide-react";

// Your actual project data from Supabase
const projects = [
  {
    title: "Garden Maintenance Promo",
    description: "Beautiful outdoor spaces crafted with care.",
    type: "Residential Landscape",
    src: "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/gardening.mp4",
  },
  {
    title: "Testimonial Showcase",
    description: "Building trust through authentic client stories.",
    type: "Corporate Marketing",
    src: "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/testimonial-testi.mp4",
  },
  {
    title: "Informational Roofing Video",
    description: "Educating homeowners with clear, compelling visuals.",
    type: "Educational Content",
    src: "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/informational.mp4",
  },
  {
    title: "Roofing Hero Campaign",
    description: "Protecting homes with excellence and durability.",
    type: "Residential Roofing",
    src: "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/roofinghero.mov",
  },
  {
    title: "Greenery Feature Video",
    description: "Enhancing architecture with natural elements.",
    type: "Eco Design",
    src: "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/grennery.mp4",
  },
  {
    title: "Hero Concept Reel",
    description: "Modern branding visualized in cinematic motion.",
    type: "Brand Showcase",
    src: "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/hero2%20(1).mp4",
  },
  {
    title: "Plumber Contact Page",
    description: "Engaging layout optimized for conversions.",
    type: "Web Design",
    src: "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/plumbercontact.mov",
  },
  {
    title: "FAQ Roofing Section",
    description: "Simplifying information for better user experience.",
    type: "UI/UX Section",
    src: "https://nlsggkzpooovjifqcbig.supabase.co/storage/v1/object/public/image_storage/dontdelete/faq-minimal-roofing.mp4",
  },
];

export default function GalleryShowcaseRoofing() {
  const [featured, ...rest] = projects;
  const midProjects = rest.slice(0, 3);
  const gridProjects = rest.slice(3, 7);

  return (
    <section
      className="py-20 bg-stone-950"
      data-aos="fade-up-sm"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' version='1.1' xmlns:xlink='http://www.w3.org/1999/xlink' xmlns:svgjs='http://svgjs.dev/svgjs' width='1440' height='560' preserveAspectRatio='none' viewBox='0 0 1440 560'%3e%3cg mask='url(%26quot%3b%23SvgjsMask1013%26quot%3b)' fill='none'%3e%3cpath d='M -360.7998909602283%2c273 C -264.8%2c294.8 -72.8%2c400.2 119.2001090397717%2c382 C 311.2%2c363.8 407.2%2c186.6 599.2001090397717%2c182 C 791.2%2c177.4 887.2%2c378 1079.2001090397716%2c359 C 1271.2%2c340 1487.04%2c72 1559.2001090397716%2c87 C 1631.36%2c102 1463.84%2c364.6 1440%2c434' stroke='rgba(219%2c 101%2c 101%2c 1)' stroke-width='2'%3e%3c/path%3e%3cpath d='M -530.8178171336014%2c159 C -434.82%2c208 -242.82%2c395.2 -50.81781713360135%2c404 C 141.18%2c412.8 237.18%2c221.8 429.18218286639865%2c203 C 621.18%2c184.2 717.18%2c325.2 909.1821828663986%2c310 C 1101.18%2c294.8 1283.02%2c131.2 1389.1821828663988%2c127 C 1495.35%2c122.8 1429.84%2c256.6 1440%2c289' stroke='rgba(219%2c 101%2c 101%2c 1)' stroke-width='2'%3e%3c/path%3e%3cpath d='M -818.6305616685061%2c344 C -722.63%2c306.2 -530.63%2c153.8 -338.6305616685061%2c155 C -146.63%2c156.2 -50.63%2c361.4 141.36943833149388%2c350 C 333.37%2c338.6 429.37%2c83.6 621.3694383314939%2c98 C 813.37%2c112.4 937.64%2c400 1101.369438331494%2c422 C 1265.1%2c444 1372.27%2c250.8 1440%2c208' stroke='rgba(219%2c 101%2c 101%2c 1)' stroke-width='2'%3e%3c/path%3e%3c/g%3e%3cdefs%3e%3cmask id='SvgjsMask1013'%3e%3crect width='1440' height='560' fill='white'%3e%3c/rect%3e%3c/mask%3e%3c/defs%3e%3c/svg%3e");`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2
            className="text-4xl md:text-6xl font-bold text-white mb-4"
            data-aos="fade-down-sm"
          >
            Premium Roofing Projects
          </h2>
          <p
            className="text-xl text-stone-50 max-w-2xl mx-auto"
            data-aos="fade-down-sm"
            data-aos-delay="100"
          >
            Quality craftsmanship that protects your home for decades
          </p>
        </div>

        {/* Featured Project */}
        <div
          className="relative overflow-hidden rounded-2xl aspect-[21/9] bg-stone-900 mb-12 group"
          data-aos="fade-up-sm"
          data-aos-delay="200"
        >
          <video
            src={featured.src}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-950/95 via-stone-950/90 to-transparent">
            <div className="absolute left-0 top-0 bottom-0 flex items-center p-8 md:p-12 max-w-2xl">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Shield className="h-6 w-6 text-red-500" />
                  <span className="text-red-400 font-semibold uppercase tracking-wide">
                    Featured Project
                  </span>
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  {featured.title}
                </h3>
                <p className="text-lg text-stone-200 mb-6">
                  {featured.description}
                </p>
                <Button className="bg-red-600 hover:bg-red-700 text-white">
                  View Project Details
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Mid Projects */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {midProjects.map((project, i) => (
            <div
              key={i}
              className="relative overflow-hidden rounded-xl aspect-[4/3] group"
              data-aos="fade-up-sm"
              data-aos-delay={`${i * 200 + 300}`}
            >
              <video
                src={project.src}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/95 to-transparent">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h4 className="text-xl font-bold text-white">
                    {project.title}
                  </h4>
                  <p className="text-stone-200 text-sm mt-1">{project.type}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Grid Projects */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {gridProjects.map((project, i) => (
            <div
              key={i}
              className="relative overflow-hidden rounded-lg aspect-square group"
              data-aos="zoom-in-sm"
              data-aos-delay={`${i * 100}`}
            >
              <video
                src={project.src}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/95 to-transparent">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h4 className="text-xl font-bold text-white">
                    {project.title}
                  </h4>
                  <p className="text-stone-200 text-sm mt-1">{project.type}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center" data-aos="fade-up-sm" data-aos-delay="400">
          <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white">
            <Phone className="mr-2 h-5 w-5" />
            Call for Roof Inspection
          </Button>
        </div>
      </div>
    </section>
  );
}
