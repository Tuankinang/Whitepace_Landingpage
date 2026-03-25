import { Button } from "@/components/ui/button";
import Image from "next/image";
import bgPattern from "@/assets/BACKGROUND.svg";
import blueStroke from "@/assets/Element_1.svg";

const HighlightWord = ({ children }: { children: React.ReactNode }) => (
  <span className="relative inline-block whitespace-nowrap">
    <span className="relative z-10">{children}</span>
    <span className="absolute left-0 -bottom-2 w-[105%] h-[12px] md:h-[16px] z-0">
      <Image
        src={blueStroke}
        alt="Highlight stroke"
        fill
        className="object-fill"
      />
    </span>
  </span>
);

const WorkEverywhereSection = () => {
  return (
    <section className="bg-[#043873] relative overflow-hidden py-24 md:py-32">
      <div className="absolute left-0 top-0 h-full w-[300px] md:w-[500px] pointer-events-none z-0">
        <Image
          src={bgPattern}
          alt="Background decoration"
          fill
          className="object-cover object-left opacity-60"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 text-center flex justify-center">
        <div className="max-w-5xl w-full space-y-8 animate-in fade-in zoom-in duration-700">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
            Your work, everywhere <HighlightWord>you are</HighlightWord>
          </h2>

          <p className="text-white/80 text-lg leading-relaxed max-w-3xl mx-auto">
            Access your notes from your computer, phone or tablet by
            synchronising with various services, including whitepace, Dropbox
            and OneDrive. The app is available on Windows, macOS, Linux, Android
            and iOS. A terminal app is also available!
          </p>

          <Button className="bg-[#4F9CF9] text-white hover:bg-[#4F9CF9]/90 rounded-lg px-8 py-6 text-base font-medium shadow-lg shadow-blue-500/20 transition-all hover:scale-105 mt-4">
            Try Taskey →
          </Button>
        </div>
      </div>
    </section>
  );
};

export default WorkEverywhereSection;
