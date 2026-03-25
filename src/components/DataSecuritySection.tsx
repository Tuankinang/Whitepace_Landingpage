import { Button } from "@/components/ui/button";
import Image from "next/image";
import dataIllustration from "@/assets/BACKGROUND_1.svg";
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

const DataSecuritySection = () => {
  return (
    <section className="bg-white py-24 md:py-32 overflow-hidden">
      {/* Vẫn giữ nguyên chuẩn lề max-w-7xl */}
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16 md:gap-24 lg:gap-32">
          {/* Cột Trái: Nội dung Text */}
          <div className="flex-1 space-y-8 animate-in fade-in slide-in-from-left duration-700">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight tracking-tight">
              100% <HighlightWord>your data</HighlightWord>
            </h2>

            <p className="text-lg text-slate-600 leading-relaxed max-w-xl">
              The app is open source and your notes are saved to an open format,
              so you&apos;ll always have access to them. Uses End-To-End
              Encryption (E2EE) to secure your notes and ensure no-one but
              yourself can access them.
            </p>

            <Button className="bg-[#4F9CF9] text-white hover:bg-[#4F9CF9]/90 rounded-lg px-8 py-6 text-base font-medium shadow-lg shadow-blue-500/20 transition-all hover:scale-105 mt-4">
              Read more →
            </Button>
          </div>

          <div className="flex-1 w-full flex justify-center items-center animate-in fade-in slide-in-from-right duration-700">
            <div className="relative w-full max-w-[600px] aspect-square lg:aspect-auto lg:h-[500px]">
              <Image
                src={dataIllustration}
                alt="Data security and encryption illustration"
                fill
                className="object-contain"
                priority={false}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DataSecuritySection;
