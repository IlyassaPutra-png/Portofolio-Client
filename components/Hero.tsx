"use client";

import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Download, Mail, Star, Home, Languages } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 100, damping: 15 },
    },
  };

  return (
    <section className="relative min-h-screen pt-32 pb-24 md:pb-36 flex items-center bg-gradient-to-tr from-[#3A506B]/15 via-[#F0F9FF]/40 to-[#5BC0BE]/20 dark:from-[#080e18] dark:via-zinc-950 dark:to-[#051413] overflow-hidden">
      {/* Premium Decorative Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] -z-10" />

      {/* Floating Dot Grid Shape */}
      <div className="absolute top-1/4 left-10 opacity-30 dark:opacity-15 pointer-events-none -z-10">
        <svg width="120" height="120" fill="currentColor" className="text-[#3A506B]">
          <pattern id="hero-dot-pattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="2" />
          </pattern>
          <rect width="120" height="120" fill="url(#hero-dot-pattern)" />
        </svg>
      </div>

      <div className="absolute bottom-1/3 right-10 opacity-30 dark:opacity-15 pointer-events-none -z-10">
        <svg width="100" height="100" fill="currentColor" className="text-[#5BC0BE]">
          <pattern id="hero-dot-pattern-2" x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="1.5" />
          </pattern>
          <rect width="100" height="100" fill="url(#hero-dot-pattern-2)" />
        </svg>
      </div>

      {/* Hospitality Theme Shape: Floating Service Bell */}
      <motion.div
        animate={{ y: [0, 15, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[20%] left-[8%] text-[#3A506B]/15 dark:text-[#3A506B]/10 w-20 h-20 pointer-events-none -z-10 hidden md:block"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
          <path d="M2 18h20" />
          <path d="M12 4v2" />
          <path d="M12 6a6 6 0 0 1 6 6v6H6v-6a6 6 0 0 1 6-6z" />
        </svg>
      </motion.div>

      {/* Property Theme Shape: Floating House Outline */}
      <motion.div
        animate={{ y: [0, -20, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[20%] right-[10%] text-[#5BC0BE]/20 dark:text-[#5BC0BE]/10 w-24 h-24 pointer-events-none -z-10 hidden md:block"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      </motion.div>

      {/* Floating Sparkles / Rating Stars */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[45%] left-[40%] text-[#F4A261]/25 w-7 h-7 pointer-events-none -z-10"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      </motion.div>

      {/* Interactive/Animated Glow Blobs (Lengkungan/Bulatan Halus) */}
      <motion.div
        animate={{
          x: [0, 45, -30, 0],
          y: [0, -60, 45, 0],
          scale: [1, 1.15, 0.9, 1],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-20 right-[-10%] w-[350px] md:w-[600px] h-[350px] md:h-[600px] rounded-full bg-[#5BC0BE]/15 dark:bg-[#5BC0BE]/5 blur-3xl -z-10 pointer-events-none"
      />
      
      <motion.div
        animate={{
          x: [0, -35, 45, 0],
          y: [0, 45, -45, 0],
          scale: [1, 0.9, 1.15, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-10 left-[-10%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] rounded-full bg-[#3A506B]/15 dark:bg-[#3A506B]/5 blur-3xl -z-10 pointer-events-none"
      />

      {/* Floating Wavy Lines (Lengkungan/Garis Artistik dengan Warna Lebih Hidup & Tebal) */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none -z-10 opacity-80 dark:opacity-60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <motion.path
          d="M -100,250 C 200,100 400,600 800,300 C 1200,50 1050,700 1700,500"
          stroke="url(#hero-line-grad-1)"
          strokeWidth="3.5"
          strokeDasharray="10 8"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 4.5, ease: "easeOut" }}
        />
        <motion.path
          d="M -50,450 C 350,250 500,750 1000,450 C 1500,150 1300,900 1800,700"
          stroke="url(#hero-line-grad-2)"
          strokeWidth="3"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 5.5, ease: "easeOut", delay: 0.5 }}
        />
        <defs>
          <linearGradient id="hero-line-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5BC0BE" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#3A506B" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#F4A261" stopOpacity="0.4" />
          </linearGradient>
          <linearGradient id="hero-line-grad-2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3A506B" stopOpacity="0.4" />
            <stop offset="50%" stopColor="#5BC0BE" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#F4A261" stopOpacity="0.6" />
          </linearGradient>
        </defs>
      </svg>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        {/* Text Area */}
        <motion.div 
          className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left order-2 lg:order-1"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants}>
            <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-[#5BC0BE]/15 dark:bg-[#5BC0BE]/20 text-[#5BC0BE] border border-[#5BC0BE]/30 mb-8 shadow-sm backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#5BC0BE] animate-pulse" />
              Open to New Opportunities
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl lg:text-6.5xl font-black tracking-tight text-[#1F2937] dark:text-zinc-50 leading-[1.05] mb-6"
          >
            Hi, I&apos;m <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#3A506B] via-[#4a6382] to-[#5BC0BE] dark:from-[#5BC0BE] dark:via-[#83DFDD] dark:to-[#3A506B] font-extrabold select-none">Hendrik</span>
          </motion.h1>

          <motion.h2
            variants={itemVariants}
            className="text-2xl sm:text-3xl font-extrabold text-[#3A506B] dark:text-zinc-300 mb-6 tracking-wide"
          >
            Administration, Communication & Asisten Property Manager
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="max-w-xl text-base sm:text-lg text-[#6B7280] dark:text-zinc-400 leading-relaxed mb-10 mx-auto lg:mx-0 font-medium"
          >
            A skilled professional in office administration, communication relations, and property operations. Experienced assists managing operational services, daily team coordination, administrative management, and organizational leadership.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-14"
          >
            <Button
              asChild
              className="bg-[#3A506B] hover:bg-[#2c3d52] text-white font-bold px-8 py-7 rounded-full shadow-xl shadow-[#3A506B]/25 flex items-center justify-center gap-2 cursor-pointer transition-all hover:-translate-y-1 dark:shadow-none"
            >
              <a href="/Hendrik_Resume.pdf" download="Hendrik_Resume.pdf">
                <Download className="w-5 h-5" />
                Download CV
              </a>
            </Button>

            <Button
              asChild
              variant="outline"
              className="border-gray-200 dark:border-zinc-800 text-[#3A506B] dark:text-zinc-300 hover:bg-gray-50/50 dark:hover:bg-zinc-900/60 backdrop-blur-sm font-bold px-8 py-7 rounded-full flex items-center justify-center gap-2 cursor-pointer transition-all hover:-translate-y-1 hover:border-[#5BC0BE]/50"
            >
              <a href="#contact">
                <Mail className="w-5 h-5 text-[#5BC0BE]" />
                Contact Me
              </a>
            </Button>
          </motion.div>

          {/* Stats Bar */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-3 gap-6 pt-10 border-t border-gray-200/60 dark:border-zinc-800/80 max-w-lg mx-auto lg:mx-0"
          >
            <div className="group cursor-default">
              <p className="text-3xl sm:text-4xl font-black text-[#3A506B] dark:text-[#5BC0BE] transition-transform group-hover:scale-105 inline-block origin-left duration-300">5+</p>
              <p className="text-xs text-[#6B7280] dark:text-zinc-500 font-semibold mt-1.5">Assists Managed Properties</p>
            </div>
            <div className="group cursor-default">
              <p className="text-3xl sm:text-4xl font-black text-[#3A506B] dark:text-[#5BC0BE] transition-transform group-hover:scale-105 inline-block origin-left duration-300">85%+</p>
              <p className="text-xs text-[#6B7280] dark:text-zinc-500 font-semibold mt-1.5">Occupancy Rate</p>
            </div>
            <div className="group cursor-default">
              <p className="text-3xl sm:text-4xl font-black text-[#3A506B] dark:text-[#5BC0BE] transition-transform group-hover:scale-105 inline-block origin-left duration-300">17+</p>
              <p className="text-xs text-[#6B7280] dark:text-zinc-500 font-semibold mt-1.5">Operational Staff</p>
            </div>
          </motion.div>

          {/* Languages Section */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-1.5 sm:gap-3 mt-6 pt-6 border-t border-gray-200/60 dark:border-zinc-800/80 max-w-lg mx-auto lg:mx-0 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <div className="flex items-center gap-1 sm:gap-2 text-[10px] sm:text-xs font-bold text-[#6B7280] dark:text-zinc-500 uppercase tracking-wider shrink-0">
              <Languages className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#5BC0BE]" />
              <span>language:</span>
            </div>
            <div className="inline-flex items-center text-[10px] sm:text-xs font-bold px-2 py-1 sm:px-3 sm:py-1.5 rounded-lg bg-gray-50 text-[#3A506B] border border-gray-100 dark:bg-zinc-900/60 dark:text-zinc-300 dark:border-zinc-800 hover:border-[#5BC0BE] hover:text-[#5BC0BE] dark:hover:text-[#5BC0BE] hover:scale-105 transition-all duration-200 cursor-default shadow-sm gap-1 sm:gap-1.5 shrink-0">
              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Indonesia (Active)</span>
            </div>
            <div className="inline-flex items-center text-[10px] sm:text-xs font-bold px-2 py-1 sm:px-3 sm:py-1.5 rounded-lg bg-gray-50 text-[#3A506B] border border-gray-100 dark:bg-zinc-900/60 dark:text-zinc-300 dark:border-zinc-800 hover:border-[#5BC0BE] hover:text-[#5BC0BE] dark:hover:text-[#5BC0BE] hover:scale-105 transition-all duration-200 cursor-default shadow-sm gap-1 sm:gap-1.5 shrink-0">
              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-amber-500" />
              <span>English (Passive)</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Image Area */}
        <div className="lg:col-span-5 flex justify-center items-center order-1 lg:order-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ type: "spring" as const, stiffness: 100, damping: 15, delay: 0.3 }}
            className="relative w-full max-w-[340px] md:max-w-[380px] aspect-[380/480] group"
          >
            {/* Elegant Floating Decorative Glow Background */}
            <motion.div
              animate={{ rotate: [0, 6, -6, 0], scale: [1, 1.03, 0.97, 1] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -inset-2 rounded-[34px] bg-gradient-to-tr from-[#5BC0BE] via-[#3A506B] to-[#F4A261] opacity-50 blur-md -z-10 group-hover:opacity-75 transition-opacity duration-500"
            />
            
            <div className="relative w-full h-full rounded-[28px] overflow-hidden shadow-2xl bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 z-10">
              <Image
                src="/hendrik-1.svg"
                alt="Hendrik Prasetya Profile Photo 1"
                fill
                priority
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-w-[380px]) 100vw, 380px"
              />
            </div>

            {/* Floating OTA Rating Badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-5 -right-6 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md border border-gray-200/50 dark:border-zinc-800 p-3.5 rounded-2xl shadow-xl shadow-[#3A506B]/10 z-20 hidden sm:flex items-center gap-3 hover:scale-105 transition-transform"
            >
              <div className="w-9 h-9 rounded-xl bg-[#F4A261]/15 flex items-center justify-center text-[#F4A261] shrink-0">
                <Star className="w-5 h-5 fill-[#F4A261]" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-[#6B7280] dark:text-zinc-400 leading-none uppercase tracking-wider">Education</p>
                <p className="text-xs font-black text-[#3A506B] dark:text-white mt-1">Communication Studies</p>
              </div>
            </motion.div>

            {/* Floating Occupancy Badge
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute top-[40%] -left-12 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md border border-gray-200/50 dark:border-zinc-800 p-3.5 rounded-2xl shadow-xl shadow-[#5BC0BE]/10 z-20 hidden sm:flex items-center gap-3 hover:scale-105 transition-transform"
            >
              <div className="w-9 h-9 rounded-xl bg-[#5BC0BE]/15 flex items-center justify-center text-[#5BC0BE] shrink-0">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-[#6B7280] dark:text-zinc-400 leading-none uppercase tracking-wider">Umur</p>
                <p className="text-xs font-black text-[#3A506B] dark:text-white mt-1">Rata-rata 85%+</p>
              </div>
            </motion.div> */}

            {/* Decorative small PMS badge */}
            <div className="absolute -bottom-4 -left-4 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md border border-gray-100 dark:border-zinc-800 p-4 rounded-2xl shadow-xl shadow-[#3A506B]/5 z-20 hidden sm:flex items-center gap-3 hover:scale-105 transition-all">
              <div className="w-9 h-9 rounded-xl bg-[#5BC0BE]/15 flex items-center justify-center text-[#5BC0BE] shrink-0 font-bold">
                <Home className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] font-bold text-[#6B7280] dark:text-zinc-400 leading-none">Location</p>
                <p className="text-xs font-black text-[#3A506B] dark:text-white mt-1">Bogor, Indonesia</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Wave Dividers at the Bottom (Lengkungan Pembatas Halaman Premium & Berwarna Multi-Layer) */}
      <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-[0] pointer-events-none select-none z-20">
        {/* Layer 1: Vibrant Teal-Blue Gradient Wave (Deep Background) */}
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="relative block w-full h-[65px] md:h-[110px] opacity-25 dark:opacity-30">
          <path
            d="M0,32L120,42.7C240,53,480,75,720,74.7C960,75,1200,53,1320,42.7L1440,32L1440,120L1320,120C1200,120,960,120,720,120C480,120,240,120,120,120L0,120Z"
            fill="url(#hero-bottom-grad-1)"
          />
        </svg>
        {/* Layer 2: Warm Peach-Teal Gradient Wave (Middle Accent - slightly shifted) */}
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="relative block w-full h-[55px] md:h-[95px] -mt-[50px] md:-mt-[85px] opacity-20 dark:opacity-25">
          <path
            d="M0,64L120,58.7C240,53,480,43,720,48C960,53,1200,75,1320,85.3L1440,96L1440,120L1320,120C1200,120,960,120,720,120C480,120,240,120,120,120L0,120Z"
            fill="url(#hero-bottom-grad-2)"
          />
        </svg>
        {/* Layer 3: Solid Wave blending into the next (About) section */}
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="relative block w-full h-[40px] md:h-[80px] -mt-[35px] md:-mt-[70px] text-white dark:text-zinc-900 fill-current">
          <path d="M0,64L120,58.7C240,53,480,43,720,48C960,53,1200,75,1320,85.3L1440,96L1440,120L1320,120C1200,120,960,120,720,120C480,120,240,120,120,120L0,120Z"></path>
        </svg>

        {/* Linear Gradients definitions */}
        <svg width="0" height="0" className="absolute">
          <defs>
            <linearGradient id="hero-bottom-grad-1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#5BC0BE" />
              <stop offset="50%" stopColor="#3A506B" />
              <stop offset="100%" stopColor="#5BC0BE" />
            </linearGradient>
            <linearGradient id="hero-bottom-grad-2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F4A261" />
              <stop offset="50%" stopColor="#5BC0BE" />
              <stop offset="100%" stopColor="#3A506B" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  );
}
