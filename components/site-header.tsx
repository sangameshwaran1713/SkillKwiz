"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";
import SkillKwizLogo from "@/components/skillkwiz-logo";

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  const pathname = usePathname();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/services", label: "Services" },
    { href: "/blog", label: "Blog" },
  ];

  return (
    <header className="w-full fixed top-0 left-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-2.5 gap-6">
          {/* Logo directly on clean white background for exact brand visibility */}
          <Link
            href="/"
            aria-label="SkillKwiz Home"
            className="md:hidden inline-flex items-center shrink-0 hover:opacity-90 transition-opacity"
          >
            <SkillKwizLogo compact />
          </Link>

          <Link
            href="/"
            aria-label="SkillKwiz Home"
            className="hidden md:inline-flex items-center shrink-0 hover:opacity-90 transition-opacity"
          >
            <SkillKwizLogo />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center justify-center md:gap-6 lg:gap-10 flex-1 pr-4">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative group py-2 text-[15px] lg:text-base whitespace-nowrap transition-colors ${
                    isActive
                      ? "text-[#9d4f7b] font-medium"
                      : "text-[#272727] hover:text-[#69226F]"
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    className={`absolute left-0 bottom-0 w-full h-0.5 bg-[#69226F] transform origin-left transition-transform duration-300 ${
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  ></span>
                </Link>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-[#272727] focus:outline-none p-2 rounded-lg hover:bg-gray-100 transition-colors"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden flex flex-col items-center py-3 bg-white border-t border-gray-100">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`py-3 text-base w-full text-center transition-colors ${
                    isActive
                      ? "text-[#9d4f7b] font-semibold bg-[#69226F]/5"
                      : "text-[#272727] hover:text-[#69226F]"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        )}
      </nav>
    </header>
  );
}
