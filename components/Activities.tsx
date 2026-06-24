"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { Sparkles, Award, BookOpen, Users, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Activities() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const activities = [
    {
      title: "Pelatihan Operasional Front Office & Housekeeping",
      description: "Terlibat aktif dalam program pelatihan operasional Front Office dan Housekeeping yang diselenggarakan oleh PT Behomy Solusi Property. Berhasil meraih penghargaan sebagai 'Karyawan Paling Aktif', membuktikan dedikasi tinggi, kedisiplinan, dan kemampuan adaptasi yang cepat dalam operasional pelayanan pelanggan.",
      image: "/1.svg",
      imagePosition: "object-[center_45%]",
      badgeColor: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20",
    },
    {
      title: "Wakil Ketua Umum & Ketua Pelaksana Meet Up HIMA ILKOM",
      description: "Mengisi acara Meet Up Volume 1 Himpunan Mahasiswa Ilmu Komunikasi (HIMA ILKOM) Universitas Terbuka. Bertindak sebagai Ketua Pelaksana sekaligus Wakil Ketua Umum, memimpin perencanaan, memberikan sambutan resmi, serta arahan strategis guna menyelaraskan program kerja dan mempererat kolaborasi antar anggota.",
      image: "/2.svg",
      imagePosition: "object-[center_32%]",
      badgeColor: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20",
    },
    {
      title: "Narasumber Sharing Sessions LDKS SMK Yasidik",
      description: "Hadir sebagai narasumber utama dalam sharing session pada Latihan Dasar Kepemimpinan Siswa (LDKS) SMK Yasidik Parakansalak. Memberikan pembekalan materi mengenai kerja sama tim (teamwork) yang solid, komunikasi organisasi, dan motivasi kerja kepada sekitar 25 calon pengurus baru.",
      image: "/3.svg",
      imagePosition: "object-[center_42%]",
      badgeColor: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20",
    },
    {
      title: "Narasumber Belajar Bersama Mahasiswa Baru UT Bogor",
      description: "Menginisiasi dan menjadi narasumber aktif dalam kegiatan belajar bersama bagi mahasiswa baru Program Studi Ilmu Komunikasi Universitas Terbuka Bogor. Membagikan metode belajar efektif dan kiat adaptasi perkuliahan jarak jauh kepada lebih dari 80 mahasiswa baru yang hadir.",
      image: "/4.svg",
      imagePosition: "object-[center_40%]",
      badgeColor: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20",
    }
  ];

  const checkScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const { scrollLeft, clientWidth } = scrollContainerRef.current;
      // Scroll by 85% of clientWidth for smooth pagination
      const scrollAmount = clientWidth * 0.85;
      scrollContainerRef.current.scrollTo({
        left: direction === "left" ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      el.addEventListener("scroll", checkScroll);
      // Initial check
      checkScroll();
      // Check scroll limits on resize too
      window.addEventListener("resize", checkScroll);
    }
    return () => {
      if (el) el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, []);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 100, damping: 15 },
    },
  };

  return (
    <section 
      id="activities" 
      className="relative py-28 pb-40 bg-gradient-to-b from-[#F1F5F9]/50 via-[#F8FAFC] to-white dark:from-[#07111a] dark:via-zinc-950 dark:to-zinc-900 border-b border-gray-100 dark:border-zinc-900/60 overflow-hidden"
    >
      {/* Decorative Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808005_1px,transparent_1px),linear-gradient(to_bottom,#80808005_1px,transparent_1px)] bg-[size:30px_30px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_80%,transparent_100%)] -z-10" />

      {/* Decorative Background Blur Orbs */}
      <div className="absolute top-[20%] right-[-15%] w-[450px] h-[450px] rounded-full bg-gradient-to-br from-[#5BC0BE]/15 to-[#3A506B]/15 blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-15%] w-[400px] h-[400px] rounded-full bg-gradient-to-tr from-[#3A506B]/15 to-[#F4A261]/15 blur-3xl -z-10 pointer-events-none" />

      {/* Dotted Patterns */}
      <div className="absolute top-12 left-[10%] opacity-30 dark:opacity-15 pointer-events-none -z-10">
        <svg width="100" height="100" fill="currentColor" className="text-[#5BC0BE]">
          <pattern id="act-dot-pattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="2" />
          </pattern>
          <rect width="100" height="100" fill="url(#act-dot-pattern)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
        
        {/* Header with Navigation Arrows */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="text-center md:text-left">
            <span className="text-xs font-black tracking-widest text-[#5BC0BE] uppercase mb-3 block">
              Dokumentasi Aktivitas
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1F2937] dark:text-zinc-50 tracking-tight leading-none">
              Kegiatan & Pengalaman Kerja Sama
            </h2>
            <div className="h-1 w-12 bg-gradient-to-r from-[#5BC0BE] to-[#3A506B] rounded-full mt-4 mx-auto md:mx-0" />
          </div>

          {/* Navigation Arrows for Medium/Large Screens */}
          <div className="hidden md:flex items-center gap-3 mt-6 md:mt-0 select-none">
            <button
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-300 ${
                canScrollLeft
                  ? "border-[#3A506B]/30 hover:border-[#5BC0BE] text-[#3A506B] hover:text-[#5BC0BE] dark:border-zinc-700 dark:text-zinc-300 dark:hover:text-[#5BC0BE] dark:hover:border-[#5BC0BE] cursor-pointer hover:scale-105 active:scale-95 shadow-sm"
                  : "border-gray-200 text-gray-300 dark:border-zinc-800 dark:text-zinc-700 cursor-not-allowed opacity-50"
              }`}
              aria-label="Geser Kiri"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-300 ${
                canScrollRight
                  ? "border-[#3A506B]/30 hover:border-[#5BC0BE] text-[#3A506B] hover:text-[#5BC0BE] dark:border-zinc-700 dark:text-zinc-300 dark:hover:text-[#5BC0BE] dark:hover:border-[#5BC0BE] cursor-pointer hover:scale-105 active:scale-95 shadow-sm"
                  : "border-gray-200 text-gray-300 dark:border-zinc-800 dark:text-zinc-700 cursor-not-allowed opacity-50"
              }`}
              aria-label="Geser Kanan"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Activities Slider Container */}
        <div className="relative -mx-6 px-6 md:mx-0 md:px-0">
          <motion.div 
            ref={scrollContainerRef}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="flex overflow-x-auto snap-x snap-mandatory gap-6 md:gap-8 pb-8 scrollbar-none"
            style={{ scrollSnapType: "x mandatory" }}
          >
            {activities.map((act, idx) => (
              <motion.div
                key={idx}
                variants={cardVariants}
                className="shrink-0 w-[85vw] sm:w-[500px] md:w-[calc(50%-16px)] lg:w-[calc(33.333%-22px)] snap-start flex flex-col bg-white dark:bg-zinc-900/80 backdrop-blur-sm rounded-3xl overflow-hidden border border-gray-150 dark:border-zinc-800 shadow-sm hover:shadow-xl hover:border-[#5BC0BE]/30 dark:hover:border-[#5BC0BE]/20 hover:-translate-y-1.5 transition-all duration-300 group"
              >
                {/* Image Container */}
                <div className="relative w-full aspect-[16/9] overflow-hidden bg-gray-50 dark:bg-zinc-950 border-b border-gray-100 dark:border-zinc-850">
                  <Image
                    src={act.image}
                    alt={act.title}
                    fill
                    className={`object-cover ${act.imagePosition} transition-transform duration-700 ease-out group-hover:scale-105`}
                        sizes="(max-w-[768px]) 100vw, 450px"
                      />
                                      
                  {/* Dynamic Category Overlay */}
                  <div className="absolute top-4 left-4 z-20">
                    <span className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold backdrop-blur-md ${act.badgeColor}`}>
                    </span>
                  </div>
                </div>

                {/* Text Content */}
                <div className="p-6 sm:p-8 flex flex-col flex-1">
                  <h3 className="text-lg sm:text-xl font-extrabold text-[#3A506B] dark:text-zinc-100 leading-snug group-hover:text-[#5BC0BE] transition-colors duration-300 mb-4">
                    {act.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6B7280] dark:text-zinc-400 leading-relaxed font-medium mb-6 flex-1">
                    {act.description}
                  </p>
                  
                  {/* Bottom indicator */}
                  <div className="flex items-center gap-2 text-xs font-extrabold text-[#3A506B] dark:text-[#5BC0BE] uppercase tracking-wider group-hover:gap-3 transition-all duration-300 mt-auto">
                    {/* <span>Kontribusi & Keterlibatan</span> */}
                    {/* <ArrowRight className="w-4 h-4" /> */}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Mobile / Tablet Swipe Hint */}
        <div className="flex justify-center items-center gap-2 mt-4 md:hidden text-xs text-[#9CA3AF] dark:text-zinc-500 font-bold uppercase tracking-wider">
          <span>Geser kiri untuk melihat lainnya</span>
          <span className="animate-bounce-horizontal">→</span>
        </div>
      </div>

      {/* Wave Dividers at the Bottom */}
      <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-[0] pointer-events-none select-none z-20">
        {/* Layer 1 */}
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="relative block w-full h-[60px] md:h-[95px] opacity-25 dark:opacity-30">
          <path
            d="M0,32 C240,70 480,100 720,100 C960,100 1200,70 1440,32 L1440,120 L0,120 Z"
            fill="url(#act-bottom-grad-1)"
          />
        </svg>
        {/* Layer 2 */}
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="relative block w-full h-[50px] md:h-[80px] -mt-[45px] md:-mt-[70px] opacity-20 dark:opacity-25">
          <path
            d="M0,45 C200,75 440,95 720,95 C1000,95 1240,75 1440,45 L1440,120 L0,120 Z"
            fill="url(#act-bottom-grad-2)"
          />
        </svg>
        {/* Layer 3 */}
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="relative block w-full h-[40px] md:h-[70px] -mt-[35px] md:-mt-[60px] text-white dark:text-zinc-900 fill-current">
          <path d="M0,32 C240,70 480,100 720,100 C960,100 1200,70 1440,32 L1440,120 L0,120 Z"></path>
        </svg>

        {/* Linear Gradients definitions */}
        <svg width="0" height="0" className="absolute">
          <defs>
            <linearGradient id="act-bottom-grad-1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F4A261" />
              <stop offset="100%" stopColor="#3A506B" />
            </linearGradient>
            <linearGradient id="act-bottom-grad-2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#5BC0BE" />
              <stop offset="100%" stopColor="#3A506B" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  );
}
