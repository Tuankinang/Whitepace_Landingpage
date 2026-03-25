import { Button } from "@/components/ui/button";
import Image from "next/image";
import heroImg from "@/assets/hero-illustration.png";

const HeroSection = () => {
  return (
    <section className="bg-[#043873] relative overflow-hidden min-h-[90vh] flex items-center">
      {/* Wave decorations */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg
          className="absolute top-20 left-0 w-full"
          viewBox="0 0 1440 320"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M0,160L48,176C96,192,192,224,288,213.3C384,203,480,149,576,138.7C672,128,768,160,864,186.7C960,213,1056,235,1152,224C1248,213,1344,171,1392,149.3L1440,128V320H0Z"
            fill="white"
            fillOpacity="0.1"
          />
        </svg>
        <svg
          className="absolute bottom-0 left-0 w-full"
          viewBox="0 0 1440 320"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M0,256L48,234.7C96,213,192,171,288,165.3C384,160,480,192,576,213.3C672,235,768,245,864,234.7C960,224,1056,192,1152,176C1248,160,1344,160,1392,160L1440,160V320H0Z"
            fill="white"
            fillOpacity="0.05"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-32 pb-24 md:py-48 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 md:gap-24 lg:gap-32">
          <div className="flex-1 space-y-10 animate-in fade-in slide-in-from-left duration-700">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
              Get More Done with whitepace
            </h1>
            <p className="text-white/70 text-lg md:text-xl max-w-2xl leading-relaxed">
              Project management software that enables your teams to
              collaborate, plan, analyze and manage everyday tasks
            </p>
            <Button className="bg-[#4F9CF9] text-white hover:bg-[#4F9CF9]/90 rounded-lg px-10 py-8 text-lg font-medium shadow-xl shadow-secondary/20 transition-all hover:scale-105">
              Try Whitepace free →
            </Button>
          </div>
          <div className="flex-1 w-full flex justify-center animate-in fade-in slide-in-from-right duration-700">
            <Image
              src={heroImg}
              alt="Team collaborating on project management"
              className="w-full h-auto object-contain max-h-[500px] lg:max-h-none"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
