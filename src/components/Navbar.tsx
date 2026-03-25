"use client";
import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import logoSvg from "@/assets/Logo.svg";

const NAV_LINKS = ["Products", "Solutions", "Resources", "Pricing"];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="absolute top-0 left-0 right-0 z-50">
      <div className="container mx-auto px-6 py-6 flex items-center justify-between">
        <Link href="/" className="flex items-center">
          <div className="relative w-32 md:w-40 h-8 md:h-10 hover:opacity-90 transition-opacity">
            <Image
              src={logoSvg}
              alt="Whitepace Logo"
              fill
              className="object-contain object-left"
              priority
            />
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((item) => (
            <Link
              key={item}
              href={`/${item.toLowerCase()}`}
              className="text-white/90 hover:text-white flex items-center gap-1 text-sm font-medium transition-colors"
            >
              {item}
              <ChevronDown className="w-4 h-4" />
            </Link>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="hidden lg:flex items-center gap-4">
          <Button className="bg-[#FFE492] text-slate-900 hover:bg-[#FFE492]/90 rounded-lg px-8 font-medium">
            Login
          </Button>
          <Button className="bg-[#4F9CF9] text-white hover:bg-[#4F9CF9]/90 rounded-lg px-6 font-medium">
            Try Whitepace free →
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-[#043873]/95 backdrop-blur-sm px-6 pb-6 space-y-4">
          {NAV_LINKS.map((item) => (
            <Link
              key={item}
              href={`/${item.toLowerCase()}`}
              className="block text-white/90 hover:text-white text-sm font-medium"
              onClick={() => setIsOpen(false)}
            >
              {item}
            </Link>
          ))}
          <div className="flex flex-col gap-3 pt-4">
            <Button className="bg-[#FFE492] text-slate-900 rounded-lg font-medium w-full">
              Login
            </Button>
            <Button className="bg-[#4F9CF9] text-white rounded-lg font-medium w-full">
              Try Whitepace free →
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
