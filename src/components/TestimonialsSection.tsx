import Image from "next/image";
import yellowStroke from "@/assets/Element.svg";
import whiteQuoteIcon from "@/assets/Quote.svg";
import blueQuoteIcon from "@/assets/Group.svg";
import avatar1 from "@/assets/Avater_1.svg";
import avatar2 from "@/assets/Avater_2.svg";
import avatar3 from "@/assets/Avater_3.svg";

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

const testimonials = [
  {
    text: "Whitepace is designed as a collaboration tool for businesses that is a full project management solution.",
    author: "Oberon Shaw, MCH",
    role: "Head of Talent Acquisition, North America",
    avatar: avatar1,
  },
  {
    text: "Whitepace is designed as a collaboration tool for businesses that is a full project management solution.",
    author: "Oberon Shaw, MCH",
    role: "Head of Talent Acquisition, North America",
    avatar: avatar2,
  },
  {
    text: "Whitepace is designed as a collaboration tool for businesses that is a full project management solution.",
    author: "Oberon Shaw, MCH",
    role: "Head of Talent Acquisition, North America",
    avatar: avatar3,
  },
];

const TestimonialsSection = () => {
  return (
    <section className="bg-white py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Tiêu đề */}
        <div className="text-center mb-16 lg:mb-24">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight">
            What Our Clients <HighlightWord>Says</HighlightWord>
          </h2>
        </div>

        {/* Lưới 3 cột */}
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-10 w-full">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="group rounded-[20px] p-10 flex flex-col transition-all duration-300 hover:-translate-y-2 h-full bg-[#4F9CF9] hover:bg-white border border-transparent hover:border-gray-200 shadow-xl hover:shadow-2xl cursor-pointer"
            >
              {/* Icon Quote */}
              <div className="relative w-12 h-10 mb-8">
                {/* Quote Trắng: Mặc định hiện (block), khi hover thì ẩn (hidden) */}
                <Image
                  src={whiteQuoteIcon}
                  alt="White Quote"
                  fill
                  className="object-contain object-left block group-hover:hidden"
                />
                {/* Quote Xanh (Group): Mặc định ẩn (hidden), khi hover thì hiện (block) */}
                <Image
                  src={blueQuoteIcon}
                  alt="Blue Quote"
                  fill
                  className="object-contain object-left hidden group-hover:block"
                />
              </div>

              <p className="text-lg leading-relaxed flex-1 mb-10 text-white group-hover:text-slate-700 transition-colors duration-300">
                &ldquo;{t.text}&rdquo;
              </p>

              <div className="w-full h-[1px] mb-8 bg-white/20 group-hover:bg-slate-300 transition-colors duration-300"></div>

              <div className="flex items-center gap-6">
                <div className="relative w-16 h-16 rounded-full overflow-hidden flex-shrink-0 bg-gray-100">
                  <Image
                    src={t.avatar}
                    alt={t.author}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-white group-hover:text-slate-900 transition-colors duration-300">
                    {t.author}
                  </h4>
                  <p className="text-sm mt-1 text-white/80 group-hover:text-slate-500 transition-colors duration-300">
                    {t.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
