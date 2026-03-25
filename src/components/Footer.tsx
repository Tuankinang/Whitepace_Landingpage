import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Facebook, Twitter, Linkedin, Globe, ChevronDown } from "lucide-react";

// Import Logo SVG của bạn
import logoSvg from "@/assets/Logo.svg";

const Footer = () => {
  const linkGroups = [
    {
      title: "Product",
      links: ["Overview", "Pricing", "Customer stories"]
    },
    {
      title: "Resources",
      links: ["Blog", "Guides & tutorials", "Help center"]
    },
    {
      title: "Company",
      links: ["About us", "Careers", "Media kit"]
    }
  ];

  return (
    // Nền cùng màu với CTA section
    <footer className="bg-[#043873] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-20">
          
          {/* Cột 1: Brand Logo & Mô tả */}
          <div className="space-y-6 lg:col-span-1">
            <div className="relative w-40 h-10">
              <Image 
                src={logoSvg} 
                alt="Whitepace Logo" 
                fill 
                className="object-contain object-left" 
              />
            </div>
            <p className="text-white/80 leading-relaxed text-sm max-w-xs">
              whitepace was created for the new ways we live and work. We make a better workspace around the world.
            </p>
          </div>

          {/* Cột 2, 3, 4: Link Groups */}
          {linkGroups.map((group) => (
            <div key={group.title}>
              <h4 className="font-bold text-lg mb-6">{group.title}</h4>
              <ul className="space-y-4">
                {group.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-white/80 hover:text-[#FFE492] transition-colors text-sm">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Cột 5: Try It Today */}
          <div className="space-y-6">
            <h4 className="font-bold text-xl">Try It Today</h4>
            <p className="text-white/80 text-sm">
              Get started for free. Add your whole team as your needs grow.
            </p>
            <Button className="bg-[#4F9CF9] text-white hover:bg-[#4F9CF9]/90 rounded-lg px-8 py-6 font-medium transition-all hover:scale-105">
              Start today →
            </Button>
          </div>
        </div>

        {/* Dòng kẻ ngang và Bottom Bar */}
        <div className="pt-8 border-t border-white/20 flex flex-wrap justify-between items-center gap-8">
          <div className="flex flex-wrap items-center gap-6 md:gap-12 text-sm text-white/80">
            <div className="flex items-center gap-2 cursor-pointer hover:text-white transition-colors">
              <Globe className="w-4 h-4" />
              <span>English</span>
              <ChevronDown className="w-4 h-4" />
            </div>
            <a href="#" className="hover:text-white transition-colors">Terms & privacy</a>
            <a href="#" className="hover:text-white transition-colors">Security</a>
            <a href="#" className="hover:text-white transition-colors">Status</a>
            <span>©2021 Whitepace LLC.</span>
          </div>

          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-[#FFE492] text-white transition-colors">
              <Facebook className="w-5 h-5 fill-current" />
            </a>
            <a href="#" className="hover:text-[#FFE492] text-white transition-colors">
              <Twitter className="w-5 h-5 fill-current" />
            </a>
            <a href="#" className="hover:text-[#FFE492] text-white transition-colors">
              <Linkedin className="w-5 h-5 fill-current" />
            </a>
          </div>
        </div>
        
      </div>
    </footer>
  );
};

export default Footer;