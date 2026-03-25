import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import Image from "next/image";
import underlineSvg from "@/assets/Element.svg";

// Component bọc nét gạch chân
const HighlightWord = ({ children }: { children: React.ReactNode }) => (
  <span className="relative inline-block whitespace-nowrap">
    <span className="relative z-10">{children}</span>
    <span className="absolute -left-[2%] -bottom-1 w-[104%] h-[12px] md:h-[16px] z-0">
      <Image
        src={underlineSvg}
        alt="Highlight stroke"
        fill
        className="object-fill"
      />
    </span>
  </span>
);

const plans = [
  {
    name: "Free",
    price: "$0",
    description: "Capture ideas and find them quickly",
    features: [
      "Sync unlimited devices",
      "10 GB monthly uploads",
      "200 MB max. note size",
      "Customize Home dashboard and access extra widgets",
      "Connect primary Google Calendar account",
      "Add due dates, reminders, and notifications to your tasks",
    ],
  },
  {
    name: "Personal",
    price: "$11.99",
    description: "Keep home and family on track",
    features: [
      "Sync unlimited devices",
      "10 GB monthly uploads",
      "200 MB max. note size",
      "Customize Home dashboard and access extra widgets",
      "Connect primary Google Calendar account",
      "Add due dates, reminders, and notifications to your tasks",
    ],
  },
  {
    name: "Organization",
    price: "$49.99",
    description: "Capture ideas and find them quickly",
    features: [
      "Sync unlimited devices",
      "10 GB monthly uploads",
      "200 MB max. note size",
      "Customize Home dashboard and access extra widgets",
      "Connect primary Google Calendar account",
      "Add due dates, reminders, and notifications to your tasks",
    ],
  },
];

const PricingSection = () => {
  return (
    <section className="bg-white py-24 md:py-32">
      {/* Container chuẩn max-w-7xl dùng chung cho mọi section */}
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16 lg:mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 tracking-tight">
            Choose <HighlightWord>Your Plan</HighlightWord>
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Whether you want to get organized, keep your personal life on track,
            or boost workplace productivity, Evernote has the right plan for
            you.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 lg:gap-10 w-full items-center">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className="group bg-white text-slate-900 border border-[#FFE492] rounded-2xl px-6 py-10 xl:px-8 flex flex-col transition-all duration-300 hover:bg-[#043873] hover:text-white hover:shadow-2xl hover:scale-105 hover:border-transparent cursor-pointer"
            >
              <h3 className="text-xl font-semibold mb-6">{plan.name}</h3>
              <div className="text-4xl font-bold mb-6 group-hover:text-[#FFE492] transition-colors">
                {plan.price}
              </div>
              <h4 className="font-semibold mb-2">
                Keep home and family on track
              </h4>
              <p className="text-sm mb-8 text-slate-600 group-hover:text-white/80 transition-colors">
                {plan.description}
              </p>

              <ul className="space-y-5 mb-10 flex-1">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm">
                    <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-slate-900 group-hover:text-[#FFE492] transition-colors" />
                    <span className="text-slate-700 group-hover:text-white/90 transition-colors">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Button className="rounded-lg w-full py-6 font-medium border border-[#FFE492] bg-white text-slate-900 group-hover:bg-[#4F9CF9] group-hover:text-white group-hover:border-transparent transition-all">
                Get Started
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
