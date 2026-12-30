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
    <div className="w-full fixed top-0 left-0 z-50 px-2 sm:px-4">
      <nav className="relative flex flex-col w-full md:w-[92%] lg:w-[85%] xl:w-[78%] max-w-5xl mx-auto bg-[#335f92] text-white rounded-b-3xl shadow-lg">
        <div className="flex items-center justify-between px-3 sm:px-5 py-2 gap-4">
          {/* Mobile Logo - visible on white pill so #69226F & black text pop cleanly */}
          <Link
            href="/"
            aria-label="SkillKwiz Home"
            className="md:hidden bg-white rounded-2xl px-3 py-1.5 shadow-sm z-20 hover:opacity-95 transition-opacity"
          >
            <SkillKwizLogo compact />
          </Link>

          {/* Desktop Logo - full brand lockup with exact Turbologo colors & sizes */}
          <Link
            href="/"
            aria-label="SkillKwiz Home"
            className="hidden md:inline-flex items-center bg-white rounded-2xl px-4 py-1.5 shadow-sm hover:opacity-95 transition-opacity shrink-0"
          >
            <SkillKwizLogo />
          </Link>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white focus:outline-none z-20 p-2 rounded-lg hover:bg-white/10 transition-colors"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:justify-end md:gap-2 lg:gap-4 flex-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative group py-2 px-3 lg:px-4 text-sm lg:text-base whitespace-nowrap transition-all ${
                    isActive
                      ? "text-yellow-400 font-semibold"
                      : "text-white hover:text-yellow-200"
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    className={`absolute left-0 bottom-0 w-full h-0.5 bg-gradient-to-r from-blue-400 to-yellow-400 transform origin-left transition-transform duration-300 ${
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  ></span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden flex flex-col items-center py-4 bg-[#335f92] rounded-b-3xl border-t border-white/15 shadow-lg transition-all duration-300 ease-in-out">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative group py-3 text-lg w-full text-center transition-colors ${
                    isActive ? "text-yellow-400 font-semibold" : "text-white"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span>{link.label}</span>
                  <span className="absolute left-1/4 right-1/4 bottom-0 w-1/2 h-0.5 bg-gradient-to-r from-blue-400 to-yellow-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
                </Link>
              );
            })}
          </div>
        )}
      </nav>
    </div>
  );
}
