import { Button } from "@/components/ui/button";
import Image from "next/image";
import appleIcon from "@/assets/apple-black-logo 2.svg";
import windowsIcon from "@/assets/windows-logo 1.svg";
import androidIcon from "@/assets/android-logo 1.svg";

const CtaSection = () => {
  return (
    <section className="bg-[#043873] py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
        <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-8 max-w-4xl mx-auto leading-tight">
          Try Whitepace today
        </h2>

        <div className="space-y-4 mb-10">
          <p className="text-white text-lg md:text-xl">
            Get started for free.
            <br />
            Add your whole team as your needs grow.
          </p>
        </div>

        <div className="flex justify-center mb-10">
          <Button className="bg-[#4F9CF9] text-white hover:bg-[#4F9CF9]/90 rounded-lg px-10 py-6 text-base font-medium shadow-lg transition-all hover:scale-105">
            Try Taskey free →
          </Button>
        </div>

        <div className="text-white text-lg mb-12">
          On a big team?{" "}
          <a
            href="#"
            className="underline hover:text-[#4F9CF9] transition-colors font-medium"
          >
            Contact sales
          </a>
        </div>

        <div className="flex justify-center items-center gap-10 mt-12">
          <div className="relative w-12 h-12 hover:scale-110 transition-transform cursor-pointer">
            <Image
              src={appleIcon}
              alt="Apple"
              fill
              className="object-contain"
            />
          </div>
          <div className="relative w-12 h-12 hover:scale-110 transition-transform cursor-pointer">
            <Image
              src={windowsIcon}
              alt="Windows"
              fill
              className="object-contain"
            />
          </div>
          <div className="relative w-12 h-12 hover:scale-110 transition-transform cursor-pointer">
            <Image
              src={androidIcon}
              alt="Android"
              fill
              className="object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
