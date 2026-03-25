import { Button } from "@/components/ui/button";
import Image from "next/image";
import appsIllustration from "@/assets/Apps.svg";
import wavePattern from "@/assets/Element_3.svg";

const AppsIntegrationSection = () => {
  return (
    <section className="bg-[#043873] py-24 md:py-32 overflow-hidden relative">
      {/* Background Decorative Waves (Element_3.svg) */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0">
        <Image
          src={wavePattern}
          alt="Decorative background waves"
          fill
          className="object-cover object-center opacity-20"
        />
      </div>

      {/* Container chính */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-16 md:gap-24 lg:gap-32">
          {/* Illustration (Cột Trái - Hình ảnh vòng tròn kết nối) */}
          <div className="flex-1 w-full flex justify-center items-center animate-in fade-in slide-in-from-left duration-700">
            <div className="relative w-full max-w-[500px] aspect-square lg:aspect-auto lg:h-[500px]">
              <Image
                src={appsIllustration}
                alt="App integrations network"
                fill
                className="object-contain"
              />
            </div>
          </div>

          {/* Text Content (Cột Phải - Nội dung văn bản) */}
          <div className="flex-1 space-y-8 animate-in fade-in slide-in-from-right duration-700">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
              Work with Your Favorite Apps Using whitepace
            </h2>
            <p className="text-lg text-white/80 leading-relaxed max-w-xl">
              Whitepace teams up with your favorite software. Integrate with
              over 1000+ apps with Zapier to have all the tools you need for
              your project success.
            </p>
            <Button className="bg-[#4F9CF9] text-white hover:bg-[#4F9CF9]/90 rounded-lg px-8 py-6 text-base font-medium shadow-lg shadow-blue-500/20 transition-all hover:scale-105 mt-4">
              Read more →
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppsIntegrationSection;
