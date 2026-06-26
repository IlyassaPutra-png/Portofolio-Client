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
    { name: "Property", href: "#property-area" },
    { name: "Skills", href: "#skills" },
    { name: "Education", href: "#education" },
    { name: "Activities", href: "#activities" },
    { name: "Organizations", href: "#organisasi" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/70 dark:bg-zinc-950/75 backdrop-blur-lg shadow-sm border-b border-gray-200/50 dark:border-zinc-800/40 py-3"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 select-none group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#3A506B] to-[#5BC0BE] flex items-center justify-center text-white font-extrabold text-lg shadow-md shadow-[#5BC0BE]/20 group-hover:scale-105 transition-transform duration-300">
            H
          </div>
          <span className="font-extrabold text-xl text-[#3A506B] dark:text-zinc-100 tracking-tight">
            Hendrik<span className="text-[#5BC0BE]">.</span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-bold text-[#3A506B]/80 hover:text-[#5BC0BE] transition-colors dark:text-zinc-400 dark:hover:text-[#5BC0BE]"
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
            className="border-[#5BC0BE] text-[#3A506B] hover:bg-[#5BC0BE]/10 dark:text-[#5BC0BE] dark:hover:bg-[#5BC0BE]/15 font-bold gap-2 rounded-full cursor-pointer transition-all duration-300 hover:-translate-y-0.5"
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
              <Button variant="ghost" size="icon" className="text-[#3A506B] dark:text-zinc-300 hover:bg-[#5BC0BE]/10">
                <Menu className="w-6 h-6" />
                <span className="sr-only">Open Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md p-6 flex flex-col justify-between border-l border-gray-100 dark:border-zinc-800">
              <div className="mt-8 flex flex-col gap-6">
                <div className="pb-4 border-b border-gray-100 dark:border-zinc-800 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#3A506B] to-[#5BC0BE] flex items-center justify-center text-white font-extrabold text-base">
                    H
                  </div>
                  <span className="font-extrabold text-xl text-[#3A506B] dark:text-zinc-100">
                    Hendrik<span className="text-[#5BC0BE]">.</span>
                  </span>
                </div>
                <nav className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <SheetClose asChild key={link.name}>
                      <a
                        href={link.href}
                        className="text-lg font-bold text-[#3A506B] hover:text-[#5BC0BE] py-2 transition-colors dark:text-zinc-300 dark:hover:text-[#5BC0BE]"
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
                    className="w-full bg-[#5BC0BE] hover:bg-[#4ab0ae] text-white font-bold py-6 rounded-xl flex items-center justify-center gap-2"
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
