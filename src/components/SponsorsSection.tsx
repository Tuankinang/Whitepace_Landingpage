import Image from "next/image";

import appleLogo from "@/assets/Apple.svg";
import microsoftLogo from "@/assets/Microsoft.svg";
import slackLogo from "@/assets/Slack.svg";
import googleLogo from "@/assets/Google.svg";

import yellowStroke from "@/assets/Element.svg";

const HighlightWord = ({ children }: { children: React.ReactNode }) => (
  <span className="relative inline-block whitespace-nowrap">
    <span className="relative z-10">{children}</span>
    <span className="absolute -left-[2%] -bottom-1 w-[104%] h-[12px] md:h-[16px] z-0">
      <Image
        src={yellowStroke}
        alt="Highlight stroke"
        fill
        className="object-fill"
      />
    </span>
  </span>
);

const SponsorsSection = () => {
  return (
    <section className="bg-white py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16 lg:mb-24">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight">
            Our <HighlightWord>sponsors</HighlightWord>
          </h2>
        </div>

        <div className="flex flex-wrap items-center justify-center md:justify-between gap-10 md:gap-8 w-full">
          <div className="relative w-28 md:w-32 lg:w-40 h-10 md:h-14 hover:scale-110 transition-transform duration-300">
            <Image
              src={appleLogo}
              alt="Apple logo"
              fill
              className="object-contain object-center md:object-left"
            />
          </div>

          <div className="relative w-36 md:w-44 lg:w-56 h-10 md:h-14 hover:scale-110 transition-transform duration-300">
            <Image
              src={microsoftLogo}
              alt="Microsoft logo"
              fill
              className="object-contain object-center"
            />
          </div>

          <div className="relative w-32 md:w-40 lg:w-48 h-10 md:h-14 hover:scale-110 transition-transform duration-300">
            <Image
              src={slackLogo}
              alt="Slack logo"
              fill
              className="object-contain object-center"
            />
          </div>

          <div className="relative w-28 md:w-32 lg:w-40 h-10 md:h-14 hover:scale-110 transition-transform duration-300">
            <Image
              src={googleLogo}
              alt="Google logo"
              fill
              className="object-contain object-center md:object-right"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default SponsorsSection;
