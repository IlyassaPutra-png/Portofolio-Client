"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import {
  MapPin,
  ExternalLink,
  Bed,
  ChevronLeft,
  ChevronRight,
  Building
} from "lucide-react";
import { motion } from "framer-motion";

export default function PropertArea() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const properties = [
    {
      title: "Behomy Cibinong Suite (52 Rooms)",
      description:
        "The largest hospitality portfolio with a total of 52 Standard and Superior guest rooms. Managing smooth daily operations, standardizing housekeeping facilities, and maintaining consistent daily occupancy rates.",
      image: "/Pusat.svg",
      rooms: 52,
      roomTypes: "Standard & Superior Room",
      mapsUrl: "https://maps.app.goo.gl/wA9jJCAzud1MR9Fd7?g_st=ic",
    },
    {
      title: "Behomy Veteran Raya (23 Rooms)",
      description:
        "Daily rental units featuring 23 rooms configured as Superior and Standard Rooms. Responsible for guest management, coordinating fast check-ins/outs, and conducting periodic quality inspections of guest comfort.",
      image: "/Veteran.svg",
      rooms: 23,
      roomTypes: "Superior & Standard Room",
      mapsUrl: "https://maps.app.goo.gl/3vE6tCzEzT3DBZJVA?g_st=ic",
    },
    {
      title: "Behomy Urban Suite Bekasi (9 Rooms)",
      description:
        "A boutique daily rental property consisting of 9 Standard Rooms. Focusing management on preventive maintenance of room facilities and personalized guest services to ensure high satisfaction levels.",
      image: "/Urban.svg",
      rooms: 9,
      roomTypes: "Standard Room Only",
      mapsUrl: "https://maps.app.goo.gl/3tq7RiTXu3vJUcxC7?g_st=ic",
    },
    {
      title: "Behomy Urban Connect Bekasi (10 Rooms)",
      description:
        "Management of 10 premium Superior Rooms. Focusing on high-value guest service, first-class amenities readiness, and optimizing positive reviews on online booking platforms.",
      image: "/Connect.svg",
      rooms: 10,
      roomTypes: "Superior Room Only",
      mapsUrl: "https://maps.app.goo.gl/kU839YdEyKU51uH48?g_st=ic",
    },
    {
      title: "Dave Apartment (20 Units)",
      description:
        "Trusted as the official marketing and leasing agent for 20 apartment units (Dave Apartment - Diamond Land). Managing unit promotions, negotiating with potential monthly tenants, and handling unit handovers.",
      image: "/Dave.svg",
      rooms: 20,
      roomTypes: "Apartment (Monthly Rental)",
      mapsUrl: "https://maps.app.goo.gl/apZNLzdtmR4mSFva9",
    },
    {
      title: "Kost Behomy Teduh (18 Rooms)",
      description:
        "An exclusive boarding house property with a capacity of 18 monthly rental rooms. Managing monthly billing, onboarding new residents, resolving tenant complaints, and maintaining shared facilities.",
      image: "/Teduh.svg",
      rooms: 18,
      roomTypes: "Exclusive Monthly Boarding House",
      mapsUrl: "https://maps.app.goo.gl/8t5cyVw98nSZAKbR7",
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
      id="property-area"
      className="relative py-28 pb-40 bg-gradient-to-b from-[#F8FAFC] via-[#F1F5F9]/50 to-white dark:from-zinc-950 dark:via-[#07111a] dark:to-zinc-900 border-b border-gray-100 dark:border-zinc-900/60 overflow-hidden"
    >
      {/* Decorative Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808005_1px,transparent_1px),linear-gradient(to_bottom,#80808005_1px,transparent_1px)] bg-[size:30px_30px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_80%,transparent_100%)] -z-10" />

      {/* Decorative Background Blur Orbs */}
      <div className="absolute top-[20%] left-[-15%] w-[450px] h-[450px] rounded-full bg-gradient-to-br from-[#5BC0BE]/15 to-[#3A506B]/15 blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-15%] w-[400px] h-[400px] rounded-full bg-gradient-to-tr from-[#3A506B]/15 to-[#F4A261]/15 blur-3xl -z-10 pointer-events-none" />

      {/* Dotted Patterns */}
      <div className="absolute top-12 right-[10%] opacity-30 dark:opacity-15 pointer-events-none -z-10">
        <svg
          width="100"
          height="100"
          fill="currentColor"
          className="text-[#5BC0BE]"
        >
          <pattern
            id="prop-dot-pattern"
            x="0"
            y="0"
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="2" />
          </pattern>
          <rect width="100" height="100" fill="url(#prop-dot-pattern)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
        {/* Header with Navigation Arrows */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="text-center md:text-left">
            <span className="text-xs font-black tracking-widest text-[#5BC0BE] uppercase mb-3 block">
              Managed Portfolio
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1F2937] dark:text-zinc-50 tracking-tight leading-none">
              Property Area
            </h2>
            <div className="h-1 w-12 bg-gradient-to-r from-[#5BC0BE] to-[#3A506B] rounded-full mt-4 mx-auto md:mx-0" />
            <p className="text-sm text-[#6B7280] dark:text-zinc-400 mt-5 max-w-xl font-medium leading-relaxed">
              A portfolio of properties and apartment units. I assists property manager, driving success across operations, marketing, and staff development.
            </p>
          </div>

          {/* Navigation Arrows - Only visible on mobile/tablet, hidden on md when layout becomes a grid */}
          <div className="flex md:hidden items-center justify-center gap-3 mt-6 select-none">
            <button
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300 ${
                canScrollLeft
                  ? "border-[#3A506B]/30 hover:border-[#5BC0BE] text-[#3A506B] hover:text-[#5BC0BE] dark:border-zinc-700 dark:text-zinc-300 dark:hover:text-[#5BC0BE] dark:hover:border-[#5BC0BE] cursor-pointer shadow-sm"
                  : "border-gray-200 text-gray-300 dark:border-zinc-800 dark:text-zinc-700 cursor-not-allowed opacity-50"
              }`}
              aria-label="Scroll Left"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300 ${
                canScrollRight
                  ? "border-[#3A506B]/30 hover:border-[#5BC0BE] text-[#3A506B] hover:text-[#5BC0BE] dark:border-zinc-700 dark:text-zinc-300 dark:hover:text-[#5BC0BE] dark:hover:border-[#5BC0BE] cursor-pointer shadow-sm"
                  : "border-gray-200 text-gray-300 dark:border-zinc-800 dark:text-zinc-700 cursor-not-allowed opacity-50"
              }`}
              aria-label="Scroll Right"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Properties Slider (Mobile) / Grid (Desktop) */}
        <div className="relative -mx-6 px-6 md:mx-0 md:px-0">
          <motion.div
            ref={scrollContainerRef}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="flex overflow-x-auto snap-x snap-mandatory gap-6 md:gap-8 pb-8 scrollbar-none md:grid md:grid-cols-2 lg:grid-cols-3 md:overflow-x-visible md:snap-none md:pb-0"
            style={{ scrollSnapType: "x mandatory" }}
          >
            {properties.map((prop, idx) => (
              <motion.div
                key={idx}
                variants={cardVariants}
                className="shrink-0 w-[85vw] sm:w-[500px] md:w-auto snap-start flex flex-col bg-white dark:bg-zinc-900/80 backdrop-blur-sm rounded-3xl overflow-hidden border border-gray-150 dark:border-zinc-800/80 shadow-sm hover:shadow-xl hover:border-[#5BC0BE]/30 dark:hover:border-[#5BC0BE]/20 hover:-translate-y-1.5 transition-all duration-300 group"
              >
                {/* Image Container */}
                <div className="relative w-full aspect-[4/3] overflow-hidden bg-gray-50 dark:bg-zinc-950 border-b border-gray-100 dark:border-zinc-850">
                  <Image
                    src={prop.image}
                    alt={prop.title}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    sizes="(max-w-[768px]) 100vw, 450px"
                  />
                </div>

                {/* Text Content */}
                <div className="p-6 sm:p-8 flex flex-col flex-1">
                  {/* Spec Row */}
                  <div className="flex items-center gap-3 mb-3 text-[#6B7280] dark:text-zinc-400">
                    <div className="flex items-center gap-1.5">
                      <Building className="w-4 h-4 text-[#5BC0BE] shrink-0" />
                      <span className="text-xs font-bold whitespace-nowrap">{prop.rooms} Units / Rooms</span>
                    </div>
                    <div className="w-1 h-1 rounded-full bg-gray-300 dark:bg-zinc-700" />
                    <div className="flex items-center gap-1.5 min-w-0">
                      <Bed className="w-4 h-4 text-[#3A506B] dark:text-zinc-300 shrink-0" />
                      <span className="text-xs font-medium truncate">{prop.roomTypes}</span>
                    </div>
                  </div>

                  <h3 className="text-lg sm:text-xl font-extrabold text-[#3A506B] dark:text-zinc-100 leading-snug group-hover:text-[#5BC0BE] transition-colors duration-300 mb-3">
                    {prop.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#6B7280] dark:text-zinc-400 leading-relaxed font-medium mb-6 flex-1">
                    {prop.description}
                  </p>

                  {/* Action Link for Google Maps */}
                  <div className="mt-auto pt-4 border-t border-gray-100 dark:border-zinc-800">
                    <a
                      href={prop.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-extrabold text-[#3A506B] hover:text-[#5BC0BE] dark:text-[#5BC0BE] dark:hover:text-white transition-all duration-300 group/btn"
                    >
                      <MapPin className="w-4 h-4 text-[#5BC0BE] animate-pulse" />
                      <span className="uppercase tracking-wider font-extrabold">View Location on Maps</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-0 -translate-y-0.5 group-hover/btn:opacity-100 group-hover/btn:translate-x-0.5 group-hover/btn:translate-y-0 transition-all duration-300" />
                    </a>
                  </div>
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
            fill="url(#prop-bottom-grad-1)"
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
            fill="url(#prop-bottom-grad-2)"
          />
        </svg>
        {/* Layer 3 */}
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="relative block w-full h-[40px] md:h-[70px] -mt-[35px] md:-mt-[60px] text-[#F1F5F9] dark:text-zinc-950 fill-current"
        >
          <path d="M0,32 C240,70 480,100 720,100 C960,100 1200,70 1440,32 L1440,120 L0,120 Z"></path>
        </svg>

        {/* Linear Gradients definitions */}
        <svg width="0" height="0" className="absolute">
          <defs>
            <linearGradient
              id="prop-bottom-grad-1"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#F4A261" />
              <stop offset="100%" stopColor="#3A506B" />
            </linearGradient>
            <linearGradient
              id="prop-bottom-grad-2"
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
