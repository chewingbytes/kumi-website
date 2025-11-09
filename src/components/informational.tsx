import React from "react";
import * as Icon from "react-feather"; // Feather icons

type Point = {
  title: string;
  description: string;
  icon?: string;
};

type ButtonData = {
  label: string;
  link: string;
};

type BlockData = {
  title?: string;
  description?: string;
  points?: Point[];
  images?: (string | { url: string })[];
  buttons?: ButtonData[];
};

const data = [
  {
    title: "SEO Optimization Services",
    description:
      "Boost your website's visibility and rank higher in search engines. We optimize your content, keywords, and structure to attract more organic traffic.",
    images: ["/informational1.png", "/informational2.png"],
    points: [
      {
        title: "Keyword Research",
        description:
          "Identify high-performing keywords tailored to your niche.",
        icon: "Search",
      },
      {
        title: "On-Page SEO",
        description:
          "Optimize website structure, meta tags, and content for better ranking.",
        icon: "Layers",
      },
    ],
    buttons: [
      {
        label: "Request SEO Audit",
        link: "#audit",
      },
      {
        label: "Contact Us",
        link: "#contact",
      },
    ],
  },
  {
    title: "Social Media Marketing",
    description:
      "Engage your audience and grow your brand on social platforms. We create content, run ads, and manage campaigns to increase reach and sales.",
    images: ["/informational3.png", "/informational4.png"],
    points: [
      {
        title: "Content Creation",
        description:
          "High-quality posts, graphics, and videos for your audience.",
        icon: "Camera",
      },
      {
        title: "Ad Campaigns",
        description:
          "Targeted advertising to boost engagement and conversions.",
        icon: "Target",
      },
    ],
    buttons: [
      {
        label: "Get Started",
        link: "#start",
      },
    ],
  },
  {
    title: "Website Design & Development",
    description:
      "We build responsive, modern, and user-friendly websites that showcase your brand and convert visitors into customers.",
    images: ["/informational5.png", "/informational6.png"],
    points: [
      {
        title: "Responsive Design",
        description: "Websites optimized for desktop, tablet, and mobile.",
        icon: "Smartphone",
      },
      {
        title: "Fast Loading",
        description:
          "Optimized performance to improve user experience and SEO.",
        icon: "Zap",
      },
    ],
    buttons: [
      {
        label: "Request a Quote",
        link: "#quote",
      },
    ],
  },
];

type SectionInfoProps = {
  previewViewport?: "mobile" | "desktop";
  columns?: string;
  containerMaxWidth?: string;
  body?: string;
  surface?: string;
  surfaceCardBorder?: string;
  surfaceCardBorderWidth?: number;
  surfaceBorderTopLeftRadius?: number;
  surfaceBorderTopRightRadius?: number;
  surfaceBorderBottomLeftRadius?: number;
  surfaceBorderBottomRightRadius?: number;
  surfaceTextOnSurface?: string;
  surfaceTextOnSurfaceDesc?: string;
  surfaceLetterSpacing?: number;
  surfaceLineHeight?: number;
  titleSizeDynamic?: number;
  descriptionSizeDynamic?: number;
  pointsIconBackground?: string;
  pointsIcon?: string;
  pointsSizeDynamic?: number;
  pointsIconTopLeftRadius?: number;
  pointsTitle?: string;
  pointsTitleSizeDynamic?: number;
  pointsDescription?: string;
  pointsDescriptionSizeDynamic?: number;
  buttonBorderWidth?: number;
  buttonBorder?: string;
  buttonColor?: string;
  buttonLetterSpacing?: number;
  buttonBorderTopLeftRadius?: number;
  buttonBorderTopRightRadius?: number;
  buttonBorderBottomRightRadius?: number;
  buttonBorderBottomLeftRadius?: number;
  buttonLineHeight?: number;
  buttonShadowDefault?: number;
  buttonTextDefault?: string;
  buttonSizeDynamic?: number;
  imageBorderTopLeftRadius?: number;
  imageBorderTopRightRadius?: number;
  imageBorderBottomLeftRadius?: number;
  imageBorderBottomRightRadius?: number;
  imageBorderWidth?: number;
  imageBorderColor?: string;
};

export const SectionInfo: React.FC<SectionInfoProps> = ({
  previewViewport = "desktop",
  columns = "1fr 1fr",
  containerMaxWidth,
  body = "#fff",
  surface = "#f0f0f0",
  surfaceCardBorder = "#ddd",
  surfaceCardBorderWidth = 1,
  surfaceBorderTopLeftRadius = 0,
  surfaceBorderTopRightRadius = 0,
  surfaceBorderBottomLeftRadius = 0,
  surfaceBorderBottomRightRadius = 0,
  surfaceTextOnSurface = "#000",
  surfaceTextOnSurfaceDesc = "#555",
  surfaceLetterSpacing = 0,
  surfaceLineHeight = 1.3,
  titleSizeDynamic = 60,
  descriptionSizeDynamic = 16,
  pointsIconBackground = "#eee",
  pointsIcon = "#333",
  pointsSizeDynamic = 40,
  pointsIconTopLeftRadius = 0.5,
  pointsTitle = "#000",
  pointsTitleSizeDynamic = 18,
  pointsDescription = "#555",
  pointsDescriptionSizeDynamic = 14,
  buttonBorderWidth = 1,
  buttonBorder = "#000",
  buttonColor = "#000",
  buttonLetterSpacing = 0,
  buttonBorderTopLeftRadius = 0,
  buttonBorderTopRightRadius = 0,
  buttonBorderBottomRightRadius = 0,
  buttonBorderBottomLeftRadius = 0,
  buttonLineHeight = 1.2,
  buttonShadowDefault = 0,
  buttonTextDefault = "#fff",
  buttonSizeDynamic = 14,
  imageBorderTopLeftRadius = 0,
  imageBorderTopRightRadius = 0,
  imageBorderBottomLeftRadius = 0,
  imageBorderBottomRightRadius = 0,
  imageBorderWidth = 0,
  imageBorderColor = "#000",
}) => {
  return (
    <>
      {data.map((block, i) => {
        if (!block) return null;

        const {
          title,
          description,
          points = [],
          images = [],
          buttons = [],
        } = block;
        const isEven = i % 2 === 0;

        const renderTextContent = () => (
          <div className="md:max-w-lg text-left">
            {title && (
              <h1
                data-aos="fade-up-sm"
                data-aos-delay=""
                style={{
                  color: surfaceTextOnSurface,
                  letterSpacing: `${surfaceLetterSpacing}em`,
                  lineHeight: surfaceLineHeight,
                  fontSize: `${titleSizeDynamic}px`,
                }}
              >
                {title}
              </h1>
            )}

            {description && (
              <p
                data-aos="fade-up-sm"
                data-aos-delay="100"
                style={{
                  color: surfaceTextOnSurfaceDesc,
                  letterSpacing: `${surfaceLetterSpacing}em`,
                  lineHeight: surfaceLineHeight,
                  fontSize: `${descriptionSizeDynamic}px`,
                }}
                className="mt-4"
              >
                {description}
              </p>
            )}

            {points.length > 0 && (
              <div className="mt-6 flex flex-col gap-6">
                {points.map((point, idx) => {
                  const FeatherIcon =
                    Icon[point.icon as keyof typeof Icon] || Icon["Layers"];
                  return (
                    <div
                      key={idx}
                      className="flex gap-3 items-start"
                      data-aos="fade-left-sm"
                      data-aos-delay={idx * 150}
                    >
                      <div
                        className="inline-flex items-center justify-center"
                        style={{
                          backgroundColor: pointsIconBackground,
                          color: pointsIcon,
                          width: `${pointsSizeDynamic}px`,
                          height: `${pointsSizeDynamic}px`,
                          borderRadius: `${pointsIconTopLeftRadius}rem`,
                        }}
                      >
                        <FeatherIcon
                          style={{ fontSize: `${pointsSizeDynamic / 3}px` }}
                        />
                      </div>
                      <div>
                        <h3
                          style={{
                            color: pointsTitle,
                            letterSpacing: `${surfaceLetterSpacing}em`,
                            lineHeight: surfaceLineHeight,
                            fontSize: `${pointsTitleSizeDynamic}px`,
                          }}
                        >
                          {point.title}
                        </h3>
                        <p
                          className="mt-2"
                          style={{
                            color: pointsDescription,
                            letterSpacing: `${surfaceLetterSpacing}em`,
                            lineHeight: surfaceLineHeight,
                            fontSize: `${pointsDescriptionSizeDynamic}px`,
                          }}
                        >
                          {point.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {buttons.length > 0 && (
              <div className="flex flex-wrap gap-4 mt-8 justify-start">
                {buttons.map((btn, idx) => (
                  <a
                    key={idx}
                    href={btn.link}
                    data-aos="zoom-in-sm"
                    data-aos-delay={200 + idx * 200}
                    style={{
                      borderWidth: `${buttonBorderWidth}px`,
                      borderColor: buttonBorder,
                      backgroundColor: buttonColor,
                      letterSpacing: `${buttonLetterSpacing}em`,
                      borderRadius: `${buttonBorderTopLeftRadius}rem ${buttonBorderTopRightRadius}rem ${buttonBorderBottomRightRadius}rem ${buttonBorderBottomLeftRadius}rem`,
                      lineHeight: `${buttonLineHeight}em`,
                      boxShadow: `0 4px ${buttonShadowDefault}px rgba(0,0,0,0.1)`,
                      color: buttonTextDefault,
                      fontSize: `${buttonSizeDynamic}px`,
                    }}
                    className="px-4 py-2 inline-block"
                  >
                    {btn.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        );

        const renderImages = () => (
          <div className="flex flex-col">
            {images?.[0] && (
              <img
                data-aos="fade-right-sm"
                data-aos-delay="100"
                src={typeof images[0] === "string" ? images[0] : images[0].url}
                alt={title + " image 1"}
                className="info-img ml-auto w-[75%] sm:w-[75%] min-w-[50px] aspect-[4/4] object-cover object-center"
                style={{
                  borderTopLeftRadius: `${imageBorderTopLeftRadius}rem`,
                  borderTopRightRadius: `${imageBorderTopRightRadius}rem`,
                  borderBottomLeftRadius: `${imageBorderBottomLeftRadius}rem`,
                  borderBottomRightRadius: `${imageBorderBottomRightRadius}rem`,
                  borderWidth: `${imageBorderWidth}px`,
                  borderColor: imageBorderColor,
                }}
              />
            )}
            {images?.[1] && (
              <img
                data-aos="fade-left-sm"
                data-aos-delay="200"
                src={typeof images[1] === "string" ? images[1] : images[1].url}
                alt={title + " image 2"}
                className="-mt-[25%] aspect-[4/4] w-[75%] sm:w-[75%] min-w-[50px] object-cover object-center"
                style={{
                  borderTopLeftRadius: `${imageBorderTopLeftRadius}rem`,
                  borderTopRightRadius: `${imageBorderTopRightRadius}rem`,
                  borderBottomLeftRadius: `${imageBorderBottomLeftRadius}rem`,
                  borderBottomRightRadius: `${imageBorderBottomRightRadius}rem`,
                  borderWidth: `${imageBorderWidth}px`,
                  borderColor: imageBorderColor,
                }}
              />
            )}
          </div>
        );

        return (
          <section
            key={i}
            className={`w-full px-12 py-12`}
            style={{ backgroundColor: body }}
          >
            <div
              className="grid place-items-center gap-12 mx-auto px-8 py-16"
              style={{
                display: "grid",
                gridTemplateColumns: columns,
                maxWidth: containerMaxWidth || "1430px",
                backgroundColor: surface,
                borderColor: surfaceCardBorder,
                borderWidth: `${surfaceCardBorderWidth}px`,
                borderTopLeftRadius: `${surfaceBorderTopLeftRadius}rem`,
                borderTopRightRadius: `${surfaceBorderTopRightRadius}rem`,
                borderBottomLeftRadius: `${surfaceBorderBottomLeftRadius}rem`,
                borderBottomRightRadius: `${surfaceBorderBottomRightRadius}rem`,
              }}
            >
              {isEven ? (
                <>
                  {renderImages()}
                  {renderTextContent()}
                </>
              ) : (
                <>
                  {renderTextContent()}
                  {renderImages()}
                </>
              )}
            </div>
          </section>
        );
      })}
    </>
  );
};
