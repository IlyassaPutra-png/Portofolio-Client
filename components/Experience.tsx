"use client";

import React from "react";
import { Calendar, Briefcase, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Experience() {
  const experiences = [
    {
      role: "Assistant Property Manager",
      company: "PT Behomy Solusi Property",
      period: "Sept 2025 – Present",
      color: "border-l-4 border-l-[#5BC0BE]",
      points: [
        "Support daily operational management across 5 hospitality properties.",
        "Oversee operations for 94 daily-rental rooms and 18 monthly-rental rooms.",
        "Supervise 17 operational staff across FO, Housekeeping, and operations.",
        "Maintain occupancy performance above 85% weekly WOR across hybrid properties.",
        "Manage procurement, inventory control, and asset administration.",
        "Oversee leasing/marketing for 18 apartment units (surveys, onboarding).",
        "Coordinate maintenance activities to ensure property readiness."
      ]
    },
    {
      role: "Front Office / Receptionist",
      company: "Behomy Cibinong Suite",
      period: "Jan 2024 – Aug 2025",
      color: "border-l-4 border-l-[#3A506B]",
      points: [
        "Assisted 30+ guests daily with reservations, check-in, and guest inquiries.",
        "Managed 52+ reservation transactions daily with high operational accuracy.",
        "Maintained property rating between 4.5–4.6 stars on key OTAs.",
        "Managed guest records, reservation documentation, and reports via PMS.",
        "Coordinated guest requests with housekeeping and operations teams."
      ]
    },
    {
      role: "Housekeeping Staff",
      company: "Behomy Cibinong Suite",
      period: "Jan 2024 – Dec 2024",
      color: "border-l-4 border-l-gray-400",
      points: [
        "Maintained guest rooms and public areas to hotel standards.",
        "Prepared rooms, amenities, and facilities to ensure guest readiness.",
        "Conducted room inspections and reported maintenance issues.",
        "Supported overall guest comfort and cleanliness standards."
      ]
    },
    {
      role: "Boarding House Caretaker",
      company: "Behomy Cibinong Suite",
      period: "Jul 2023 – Dec 2023",
      color: "border-l-4 border-l-[#F4A261]",
      points: [
        "Managed daily operations of a 7-room boarding house property.",
        "Maintained approximately 60% occupancy through tenant support.",
        "Handled tenant onboarding, check-in, and check-out processes.",
        "Coordinated maintenance requests and ensured tenant comfort."
      ]
    }
  ];

  return (
    <section id="experience" className="py-24 bg-[#FAFAFA] dark:bg-zinc-950/60 border-y border-gray-100 dark:border-zinc-900/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center md:text-left mb-16">
          <span className="text-sm font-bold tracking-wider text-[#5BC0BE] uppercase mb-3 block">
            Work History
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1F2937] dark:text-zinc-50 tracking-tight">
            Employment Record
          </h2>
          <p className="text-sm text-[#6B7280] dark:text-zinc-400 mt-2 max-w-xl">
            A comprehensive record of my operations management, hospitality services, and administrative career.
          </p>
        </div>

        {/* Responsive Grid/Carousel Container */}
        {/* Mobile: scrollable slider | Desktop: grid */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-8 md:pb-0 -mx-6 px-6 md:mx-0 md:px-0 md:grid md:grid-cols-2 md:gap-8 scrollbar-none">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`shrink-0 w-[85vw] sm:w-[500px] md:w-auto snap-center flex flex-col bg-white dark:bg-zinc-900 rounded-2xl shadow-md shadow-[#3A506B]/5 border border-gray-100 dark:border-zinc-800 ${exp.color} p-6 md:p-8 hover:shadow-lg transition-shadow duration-300`}
            >
              {/* Header */}
              <div className="flex justify-between items-start gap-4 mb-4">
                <div>
                  <h3 className="font-bold text-lg sm:text-xl text-[#3A506B] dark:text-zinc-100 leading-tight">
                    {exp.role}
                  </h3>
                  <p className="text-sm font-semibold text-[#5BC0BE] mt-1 flex items-center gap-1.5">
                    <Briefcase className="w-4 h-4" />
                    {exp.company}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#6B7280] dark:text-zinc-400 bg-gray-50 dark:bg-zinc-800 px-2.5 py-1 rounded-full whitespace-nowrap">
                  <Calendar className="w-3.5 h-3.5" />
                  {exp.period}
                </span>
              </div>

              {/* Bullet Points */}
              <ul className="space-y-3 mt-4 flex-1">
                {exp.points.map((pt, pIdx) => (
                  <li key={pIdx} className="flex gap-2.5 items-start text-xs sm:text-sm text-[#6B7280] dark:text-zinc-400 leading-relaxed">
                    <ChevronRight className="w-4 h-4 text-[#5BC0BE] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Mobile Swipe Hint */}
        <div className="flex justify-center items-center gap-2 mt-4 md:hidden text-xs text-[#9CA3AF] dark:text-zinc-500 font-medium">
          <span>Swipe left to see more</span>
          <span className="animate-bounce-horizontal">→</span>
        </div>
      </div>
    </section>
  );
}
