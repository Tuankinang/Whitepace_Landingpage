import { Button } from "@/components/ui/button";
import Image, { StaticImageData } from "next/image";
import React from "react";
import projectImg from "@/assets/project-management.png";
import workTogetherImg from "@/assets/Work-Together-Image.svg";
import customizeImg from "@/assets/customize.png";
import girlImg from "@/assets/girl-tablet.png";
import underlineSvg from "@/assets/Element.svg";

interface FeatureBlockProps {
  title: React.ReactNode;
  description: string;
  image: string | StaticImageData;
  imageAlt: string;
  cta: string;
  reversed?: boolean;
  darkBg?: boolean;
}

const FeatureBlock = ({
  title,
  description,
  image,
  imageAlt,
  cta,
  reversed,
  darkBg,
}: FeatureBlockProps) => {
  const bgClass = darkBg ? "bg-[#043873]" : "bg-white";
  const textClass = darkBg ? "text-white" : "text-slate-900";
  const descClass = darkBg ? "text-white/70" : "text-slate-600";

  return (
    <section className={`${bgClass} w-full overflow-hidden`}>
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-20 md:py-32">
        <div
          className={`flex flex-col lg:flex-row items-center gap-16 md:gap-24 lg:gap-32 ${reversed ? "lg:flex-row-reverse" : ""}`}
        >
          {/* Text Content */}
          <div className="flex-1 space-y-6 md:space-y-8">
            <h2
              className={`text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight ${textClass}`}
            >
              {title}
            </h2>
            <p className={`text-lg leading-relaxed max-w-2xl ${descClass}`}>
              {description}
            </p>
            <Button className="bg-[#4F9CF9] text-white hover:bg-[#4F9CF9]/90 rounded-lg px-8 py-6 text-base font-medium shadow-lg shadow-blue-500/20 transition-all hover:scale-105">
              {cta} →
            </Button>
          </div>

          {/* Image Content */}
          <div className="flex-1 w-full flex justify-center">
            {typeof image === "string" && image.includes("placeholder") ? (
              <div className="w-full aspect-[4/3] bg-[#C4DEFD] flex items-center justify-center rounded-sm">
                <span className="text-blue-900/20 font-bold text-xl">
                  Illustration
                </span>
              </div>
            ) : (
              <Image
                src={image}
                alt={imageAlt}
                className="w-full h-auto object-contain max-h-[400px] lg:max-h-[500px]"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

// Component tiện ích để tạo nét gạch chân màu vàng
const HighlightWord = ({ children }: { children: React.ReactNode }) => (
  <span className="relative inline-block whitespace-nowrap">
    <span className="relative z-10">{children}</span>
    <span className="absolute left-0 -bottom-2 w-[105%] h-[12px] md:h-[16px] z-0">
      <Image
        src={underlineSvg}
        alt="Highlight stroke"
        fill
        className="object-fill"
      />
    </span>
  </span>
);

const FEATURES_DATA: FeatureBlockProps[] = [
  {
    title: (
      <>
        Project <HighlightWord>Management</HighlightWord>
      </>
    ),
    description:
      "Images, videos, PDFs and audio files are supported. Create math expressions and diagrams directly from the app. Take photos with the mobile app and save them to a note.",
    image: projectImg,
    imageAlt: "Project management illustration",
    cta: "Get Started",
    reversed: false,
    darkBg: false,
  },
  {
    title: (
      <>
        Work <HighlightWord>together</HighlightWord>
      </>
    ),
    description:
      "With whitepace, share your notes with your colleagues and collaborate on them. You can also publish a note to the internet and share the URL with others.",
    image: workTogetherImg,
    imageAlt: "Team collaboration illustration",
    cta: "Try it now",
    reversed: true,
    darkBg: false,
  },
  {
    title: (
      <>
        Use as <HighlightWord>Extension</HighlightWord>
      </>
    ),
    description:
      "Use the web clipper extension, available on Chrome and Firefox, to save web pages or take screenshots as notes.",
    image: girlImg,
    imageAlt: "Extension illustration",
    cta: "Let's Go",
    reversed: false,
    darkBg: true,
  },
  {
    title: (
      <>
        Customise it to <HighlightWord>your needs</HighlightWord>
      </>
    ),
    description:
      "Customise the app with plugins, custom themes and multiple text editors (Rich Text or Markdown). Or create your own scripts and plugins using the Extension API.",
    image: customizeImg,
    imageAlt: "Customization illustration",
    cta: "Let's Go",
    reversed: true,
    darkBg: false,
  },
];

const FeatureSection = () => {
  return (
    <>
      {FEATURES_DATA.map((feature, index) => (
        <FeatureBlock key={index} {...feature} />
      ))}
    </>
  );
};

export default FeatureSection;
