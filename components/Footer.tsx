"use client";

import React from "react";
import { Mail } from "lucide-react";
import { motion } from "framer-motion";

// Custom SVG components for brand icons
const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { name: "Beranda", href: "#" },
    { name: "Tentang", href: "#about" },
    { name: "Pengalaman", href: "#experience" },
    { name: "Keahlian", href: "#skills" },
    { name: "Kegiatan", href: "#activities" },
    { name: "Kontak", href: "#contact" },
  ];

  const socialLinks = [
    {
      name: "Email",
      icon: Mail,
      href: "mailto:hendrikptrstya@gmail.com",
    },
    {
      name: "LinkedIn",
      icon: LinkedinIcon,
      href: "https://www.linkedin.com/in/hendrikptrstya",
    },
    {
      name: "Instagram",
      icon: InstagramIcon,
      href: "https://www.instagram.com/hendrikkkkkkkkkk?igsh=bGZ6ZWw0cDc5YjU%3D&utm_source=qr",
    },
  ];

  return (
    <footer className="relative bg-[#3A506B] dark:bg-zinc-950 text-white overflow-hidden pt-28 pb-16 px-6 md:px-12 border-t border-white/5 dark:border-zinc-800/40">
      
      {/* Curved Dividers at the Top of Footer (Premium & Berwarna Multi-Layer) */}
      <div className="absolute top-0 left-0 right-0 w-full overflow-hidden leading-[0] pointer-events-none select-none z-10 -mt-[45px] md:-mt-[85px]">
        {/* Layer 1: Peach-Teal Gradient Wave (Deep Background) */}
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="relative block w-full h-[65px] md:h-[110px] opacity-25 dark:opacity-30">
          <path
            d="M0,32 C240,70 480,100 720,100 C960,100 1200,70 1440,32 L1440,120 L0,120 Z"
            fill="url(#footer-top-grad-1)"
          />
        </svg>
        {/* Layer 2: Teal-Blue Gradient Wave (Middle Accent) */}
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="relative block w-full h-[55px] md:h-[95px] -mt-[50px] md:-mt-[85px] opacity-20 dark:opacity-25">
          <path
            d="M0,45 C200,75 440,95 720,95 C1000,95 1240,75 1440,45 L1440,120 L0,120 Z"
            fill="url(#footer-top-grad-2)"
          />
        </svg>
        {/* Layer 3: Solid Wave matching the Footer background */}
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="relative block w-full h-[40px] md:h-[80px] -mt-[35px] md:-mt-[70px] text-[#3A506B] dark:text-zinc-950 fill-current">
          <path d="M0,32 C240,70 480,100 720,100 C960,100 1200,70 1440,32 L1440,120 L0,120 Z"></path>
        </svg>

        {/* Linear Gradients definitions */}
        <svg width="0" height="0" className="absolute">
          <defs>
            <linearGradient id="footer-top-grad-1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F4A261" />
              <stop offset="50%" stopColor="#5BC0BE" />
              <stop offset="100%" stopColor="#3A506B" />
            </linearGradient>
            <linearGradient id="footer-top-grad-2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#5BC0BE" />
              <stop offset="100%" stopColor="#3A506B" />
            </linearGradient>
          </defs>
        </svg>
      </div>



      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start justify-between">
          {/* Left Side: Brand Name & Tagline */}
          <div className="flex flex-col gap-3">
            <motion.h3
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-2xl md:text-3xl font-extrabold tracking-tight text-white select-none"
            >
              Hendrik Prasetya<span className="text-[#5BC0BE]">.</span>
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-sm text-white/60 dark:text-zinc-400 font-medium tracking-wide max-w-md leading-relaxed"
            >
              Profesional Administrasi, Komunikasi & Operasional
            </motion.p>
          </div>

          {/* Right Side: Social Media Icons */}
          <div className="flex gap-4 md:justify-end items-center">
            {socialLinks.map((social, index) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{ scale: 1.08 }}
                  className="w-10 h-10 rounded-full bg-white/5 dark:bg-zinc-900/50 hover:bg-white/10 dark:hover:bg-zinc-850/80 border border-white/10 dark:border-zinc-800 flex items-center justify-center text-white/70 hover:text-white transition-all shadow-sm group"
                >
                  <span className="sr-only">{social.name}</span>
                  <Icon className="w-5 h-5 group-hover:scale-105 transition-transform" />
                </motion.a>
              );
            })}
          </div>
        </div>

        {/* Divider line */}
        <hr className="border-t border-white/10 dark:border-zinc-800/60 my-10" />

        {/* Bottom Area: Copyright & Nav Links */}
        <div className="flex flex-col-reverse md:flex-row gap-6 justify-between items-center text-xs text-white/40 dark:text-zinc-500 font-medium">
          {/* Copyright */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            &copy; {currentYear} Hendrik Prasetya. All rights reserved.
          </motion.p>

          {/* Nav Links */}
          <nav className="flex flex-wrap justify-center gap-x-8 gap-y-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-white/50 hover:text-[#5BC0BE] dark:text-zinc-400 dark:hover:text-[#5BC0BE] transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
