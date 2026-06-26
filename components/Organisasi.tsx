"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { motion } from "framer-motion";

export default function Organisasi() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const activities = [
    {
      title: "Vice Chairman & Chairman of HIMA ILKOM Meet Up",
      description:
        "Presented at Meet Up Volume 1 of the Communication Science Student Association (HIMA ILKOM) of Universitas Terbuka. Acted as both Event Chairman and Vice Chairman, leading planning, delivering official remarks, and providing strategic direction to align program activities and strengthen collaboration among members.",
      image: "/2.svg",
      imagePosition: "object-[center_32%]",
    },
    {
      title: "Speaker at LDKS SMK Yasidik Sharing Sessions",
      description:
        "Presented as the keynote speaker in a sharing session at the Student Leadership Basic Training (LDKS) for SMK Yasidik Parakansalak. Provided training material on solid teamwork, organizational communication, and work motivation to approximately 25 prospective new committee members.",
      image: "/3.svg",
      imagePosition: "object-[center_42%]",
    },
    {
      title: "Charity for Orphans & Underprivileged",
      description:
        "Initiated and coordinated social charity activities for orphans and underprivileged communities as a practical demonstration of social care. Managed fundraising, event logistics, and direct distribution of aid to beneficiaries to help alleviate their burdens.",
      image: "/8.svg",
      imagePosition: "object-[center_42%]",
    },
    {
      title: "Communication Science Meet Up 1.0",
      description:
        "Participated as a committee member in the Inaugural Meet Up of Communication Science Students at Universitas Terbuka Bogor, bringing together students from various regions to build networks, collaboration, and student-to-student communication.",
      image: "/9.svg",
      imagePosition: "object-[center_42%]",
    },
    {
      title: "Ormawa Organization Meeting",
      description:
        "Attended the inaugural extraordinary meeting and the official endorsement of the Himakom (Communication Student Association) decree under UT Bogor Student Organization. Acted as a co-founder of the first communication student organization at UT Bogor, officially validated by the university.",
      image: "/12.svg",
      imagePosition: "object-[center_42%]",
    },
    {
      title: "Speaker for UT Bogor New Student Study Sessions",
      description:
        "Initiated and served as a speaker in study group sessions for new Communication Science students at Universitas Terbuka Bogor. Shared effective study methods and tips for adapting to distance learning with more than 80 new students in attendance.",
      image: "/4.svg",
      imagePosition: "object-[center_40%]",
    },
  ];

  const checkScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } =
        scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const { scrollLeft, clientWidth } = scrollContainerRef.current;
      const scrollAmount = clientWidth * 0.85;
      scrollContainerRef.current.scrollTo({
        left:
          direction === "left"
            ? scrollLeft - scrollAmount
            : scrollLeft + scrollAmount,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      el.addEventListener("scroll", checkScroll);
      checkScroll();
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
      id="organisasi"
      className="relative py-28 pb-40 bg-gradient-to-b from-[#F1F5F9]/50 via-[#F8FAFC] to-white dark:from-[#07111a] dark:via-zinc-950 dark:to-zinc-900 border-b border-gray-100 dark:border-zinc-900/60 overflow-hidden"
    >
      {/* Decorative Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808005_1px,transparent_1px),linear-gradient(to_bottom,#80808005_1px,transparent_1px)] bg-[size:30px_30px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_80%,transparent_100%)] -z-10" />

      {/* Decorative Background Blur Orbs */}
      <div className="absolute top-[20%] right-[-15%] w-[450px] h-[450px] rounded-full bg-gradient-to-br from-[#5BC0BE]/15 to-[#3A506B]/15 blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-15%] w-[400px] h-[400px] rounded-full bg-gradient-to-tr from-[#3A506B]/15 to-[#F4A261]/15 blur-3xl -z-10 pointer-events-none" />

      {/* Dotted Patterns */}
      <div className="absolute top-12 left-[10%] opacity-30 dark:opacity-15 pointer-events-none -z-10">
        <svg
          width="100"
          height="100"
          fill="currentColor"
          className="text-[#5BC0BE]"
        >
          <pattern
            id="org-dot-pattern"
            x="0"
            y="0"
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="2" />
          </pattern>
          <rect width="100" height="100" fill="url(#org-dot-pattern)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
        {/* Header with Navigation Arrows */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="text-center md:text-left">
            <span className="text-xs font-black tracking-widest text-[#5BC0BE] uppercase mb-3 block">
              Activity Documentation
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1F2937] dark:text-zinc-50 tracking-tight leading-none">
              Organizational Activities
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
              aria-label="Scroll Left"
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
              aria-label="Scroll Right"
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
                </div>

                {/* Text Content */}
                <div className="p-6 sm:p-8 flex flex-col flex-1">
                  <h3 className="text-lg sm:text-xl font-extrabold text-[#3A506B] dark:text-zinc-100 leading-snug group-hover:text-[#5BC0BE] transition-colors duration-300 mb-4">
                    {act.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6B7280] dark:text-zinc-400 leading-relaxed font-medium mb-6 flex-1">
                    {act.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Mobile / Tablet Swipe Hint */}
        <div className="flex justify-center items-center gap-2 mt-4 md:hidden text-xs text-[#9CA3AF] dark:text-zinc-500 font-bold uppercase tracking-wider">
          <span>Swipe left to see more</span>
          <span className="animate-bounce-horizontal">→</span>
        </div>
      </div>

      {/* Wave Dividers at the Bottom */}
      <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-[0] pointer-events-none select-none z-20">
        {/* Layer 1 */}
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="relative block w-full h-[60px] md:h-[95px] opacity-25 dark:opacity-30"
        >
          <path
            d="M0,32 C240,70 480,100 720,100 C960,100 1200,70 1440,32 L1440,120 L0,120 Z"
            fill="url(#org-bottom-grad-1)"
          />
        </svg>
        {/* Layer 2 */}
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="relative block w-full h-[50px] md:h-[80px] -mt-[45px] md:-mt-[70px] opacity-20 dark:opacity-25"
        >
          <path
            d="M0,45 C200,75 440,95 720,95 C1000,95 1240,75 1440,45 L1440,120 L0,120 Z"
            fill="url(#org-bottom-grad-2)"
          />
        </svg>
        {/* Layer 3 */}
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="relative block w-full h-[40px] md:h-[70px] -mt-[35px] md:-mt-[60px] text-white dark:text-zinc-900 fill-current"
        >
          <path d="M0,32 C240,70 480,100 720,100 C960,100 1200,70 1440,32 L1440,120 L0,120 Z"></path>
        </svg>

        {/* Linear Gradients definitions */}
        <svg width="0" height="0" className="absolute">
          <defs>
            <linearGradient
              id="org-bottom-grad-1"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#F4A261" />
              <stop offset="100%" stopColor="#3A506B" />
            </linearGradient>
            <linearGradient
              id="org-bottom-grad-2"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#5BC0BE" />
              <stop offset="100%" stopColor="#3A506B" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  );
}
