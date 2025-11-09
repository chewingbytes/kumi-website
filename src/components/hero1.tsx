import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import { CometCard } from "@/components/ui/comet-card";

const background = "/leaves-background.avif";

export function HeroCentered() {
  return (
    <section
      className="relative py-16 md:py-24 lg:py-32 transition-colors duration-300 overflow-hidden"
      data-aos="fade-up"
      data-aos-duration="800"
    >
      {/* Background image with overlay */}
      <div className="absolute inset-0 -z-10">
        <img
          src={background}
          alt="Leaves background"
          className="h-full w-full object-cover object-center opacity-80"
        />
        <div className="absolute inset-0 bg-linear-to-b from-white/70 via-white/60 to-white/90 dark:from-gray-950/80 dark:via-gray-950/70 dark:to-gray-950/90" />
      </div>

      <div className="container mx-auto px-4">
        {/* Hero Text */}
        <div className="text-center max-w-4xl mx-auto mb-12">
          <h1
            className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl mb-6 dark:text-lime-100 text-green-900"
            data-aos="fade-up-sm"
            data-aos-delay="200"
          >
            Transform Your Outdoor Space
          </h1>

          <p
            className="text-xl text-muted-foreground leading-relaxed text-pretty mb-8 dark:text-gray-300"
            data-aos="fade-up-sm"
            data-aos-delay="300"
          >
            Professional landscaping services that bring your vision to life.
            From design to maintenance, we create beautiful outdoor
            environments.
          </p>

          {/* Buttons */}
          <div
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
            data-aos="fade-right-sm"
            data-aos-delay="500"
          >
            <Button
              size="lg"
              className="text-base bg-green-500 hover:-translate-y-1 text-white dark:bg-green-500 shadow-md transition-all duration-300"
            >
              Get Free Consultation
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-base bg-transparent hover:-translate-y-1 border-border text-foreground dark:border-gray-700 dark:text-gray-200 transition-all duration-300"
            >
              View Our Work
            </Button>
          </div>

          {/* Services */}
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
            data-aos="fade-up-sm"
            data-aos-delay="500"
          >
            {["Custom Design", "Lawn Care", "Hardscaping", "Maintenance"].map(
              (service, index) => (
                <div
                  key={service}
                  className="flex items-center justify-center gap-2 text-sm"
                  data-aos="zoom-in-sm"
                  data-aos-delay={600 + index * 100}
                >
                  <CheckCircle2 className="h-5 w-5 text-green-500 dark:text-green-400" />
                  <span className="text-foreground dark:text-gray-200">
                    {service}
                  </span>
                </div>
              )
            )}
          </div>
        </div>

        {/* Project Cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {["landscape1", "landscape2", "landscape3"].map((seed, i) => (
            <div
              key={i}
              className=""
              data-aos="zoom-in-sm"
              data-aos-delay={800 + i * 150}
            >
              <CometCard>
                <button
                  type="button"
                  className="my-6 flex w-full cursor-pointer flex-col items-stretch rounded-[16px] border-0 bg-[#FDFBD4] dark:bg-[#9F8C76] p-2 md:p-4 transition-transform hover:scale-[1.03] hover:saturate-100"
                  aria-label={`View project ${i + 1}`}
                >
                  <div className="mx-2 flex-1">
                    <div className="relative mt-2 aspect-[3/4] w-full">
                      <img
                        loading="lazy"
                        className="absolute inset-0 h-full w-full rounded-[16px] bg-black object-cover contrast-75"
                        alt={`Landscaping project ${i + 1}`}
                        src={`https://picsum.photos/seed/${seed}/600/600`}
                        style={{
                          boxShadow: "rgba(0, 0, 0, 0.1) 0px 8px 12px 0px",
                        }}
                      />
                    </div>
                  </div>
                  <div className="mt-2 flex flex-shrink-0 items-center justify-between p-4 font-mono text-white">
                    <div className="text-xs text-black">Featured Project</div>
                    <div className="text-xs text-gray-600 opacity-50">
                      #{i + 1}
                    </div>
                  </div>
                </button>
              </CometCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
