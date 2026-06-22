"use client";

import React, { useState, useEffect } from "react";
import { Sheet, SheetTrigger, SheetContent, SheetClose } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu, Download } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Skills", href: "#skills" },
    { name: "Education", href: "#education" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 dark:bg-black/80 backdrop-blur-md shadow-sm border-b border-gray-100 dark:border-zinc-800 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 select-none group">
          <div className="w-8 h-8 rounded-lg bg-[#5BC0BE] flex items-center justify-center text-white font-bold text-lg shadow-md shadow-[#5BC0BE]/20 group-hover:scale-105 transition-transform">
            H
          </div>
          <span className="font-bold text-xl text-[#3A506B] dark:text-zinc-100 tracking-tight">
            Hendrik<span className="text-[#5BC0BE]">.</span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-[#3A506B]/80 hover:text-[#5BC0BE] transition-colors dark:text-zinc-400 dark:hover:text-[#5BC0BE]"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:flex items-center gap-4">
          <Button
            asChild
            variant="outline"
            className="border-[#5BC0BE] text-[#3A506B] hover:bg-[#5BC0BE]/10 font-semibold gap-2 rounded-full cursor-pointer"
          >
            <a href="/Hendrik_Resume.pdf" download="Hendrik_Resume.pdf">
              <Download className="w-4 h-4 text-[#5BC0BE]" />
              Download CV
            </a>
          </Button>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-[#3A506B] dark:text-zinc-300">
                <Menu className="w-6 h-6" />
                <span className="sr-only">Open Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-white dark:bg-zinc-950 p-6 flex flex-col justify-between">
              <div className="mt-8 flex flex-col gap-6">
                <div className="pb-4 border-b border-gray-100 dark:border-zinc-800">
                  <span className="font-bold text-xl text-[#3A506B] dark:text-zinc-100">
                    Hendrik<span className="text-[#5BC0BE]">.</span>
                  </span>
                </div>
                <nav className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <SheetClose asChild key={link.name}>
                      <a
                        href={link.href}
                        className="text-lg font-medium text-[#3A506B] hover:text-[#5BC0BE] py-2 transition-colors dark:text-zinc-300 dark:hover:text-[#5BC0BE]"
                      >
                        {link.name}
                      </a>
                    </SheetClose>
                  ))}
                </nav>
              </div>

              <div className="mb-8 flex flex-col gap-4">
                <SheetClose asChild>
                  <Button
                    asChild
                    className="w-full bg-[#5BC0BE] hover:bg-[#4ab0ae] text-white font-semibold py-6 rounded-xl flex items-center justify-center gap-2"
                  >
                    <a href="/Hendrik_Resume.pdf" download="Hendrik_Resume.pdf">
                      <Download className="w-5 h-5" />
                      Download CV
                    </a>
                  </Button>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
