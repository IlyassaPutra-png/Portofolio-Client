"use client";

import React from "react";
import { GraduationCap, Users, Calendar, Award, CheckCircle2, Bookmark } from "lucide-react";
import { motion } from "framer-motion";

export default function EducationAndLeadership() {
  const education = [
    {
      institution: "Universitas Terbuka",
      degree: "Bachelor of Communication Science",
      period: "2024 - Present",
      gpa: "GPA: 3.44/4.00",
      details: "Focuses on corporate communication, public relations, media relations, and public speaking. Applying communication theories to service management workflows and guest relationship management."
    },
    {
      institution: "SMK Yasidik Parakansalak",
      degree: "Office Automation & Governance",
      period: "2020 – 2023",
      gpa: null,
      details: "Studied office administration governance, records management, document database management, business correspondence, and office operational management."
    }
  ];

  const leadership = [
    {
      role: "Vice President of Student Association",
      org: "Communication Science Student Association (HIMA ILKOM) – Universitas Terbuka",
      period: "March 2025 – January 2026",
      points: [
        "Supporting the planning and execution of student development programs and various organizational initiatives.",
        "Coordinating internal communication between the daily executive board members and event committees.",
        "Establishing the daily executive board of the organization and actively participating in creating student organizations at UT Bogor.",
        "Assisting in organizing academic and student events to foster active engagement and collaboration."
      ]
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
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
    <section 
      id="education" 
      className="relative py-28 pb-40 bg-gradient-to-b from-[#FAFAFA] via-[#F8FAFC] to-[#F1F5F9]/50 dark:from-[#0b0b0b] dark:via-zinc-950 dark:to-[#07111a] border-b border-gray-100 dark:border-zinc-900/60 overflow-hidden"
    >
      {/* Background Decorative Blur Orbs (Lebih Hidup & Modern) */}
      <div className="absolute top-[20%] left-[-15%] w-[450px] h-[450px] rounded-full bg-gradient-to-br from-[#5BC0BE]/15 to-[#3A506B]/15 blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[350px] h-[350px] rounded-full bg-gradient-to-tr from-[#3A506B]/15 to-[#F4A261]/15 blur-3xl -z-10 pointer-events-none" />

      {/* Modern Edge Shape - Left Margin (Tilted Intersecting Squares) */}
      <motion.div
        animate={{ y: [0, 10, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 6.8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-6 top-1/3 text-[#3A506B]/15 dark:text-[#3A506B]/10 w-24 h-24 pointer-events-none -z-10 hidden lg:block"
      >
        <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
          <rect x="10" y="25" width="55" height="55" rx="8" stroke="currentColor" strokeWidth="2" />
          <rect x="35" y="10" width="55" height="55" rx="8" stroke="currentColor" strokeWidth="2" strokeDasharray="3 3" />
        </svg>
      </motion.div>

      {/* Modern Edge Shape - Right Margin (Dashed Outline Wheel) */}
      <motion.div
        animate={{ rotate: -360, y: [0, -10, 0] }}
        transition={{ rotate: { duration: 32, repeat: Infinity, ease: "linear" }, y: { duration: 7.5, repeat: Infinity, ease: "easeInOut" } }}
        className="absolute right-6 top-1/4 text-[#5BC0BE]/25 dark:text-[#5BC0BE]/10 w-24 h-24 pointer-events-none -z-10 hidden lg:block"
      >
        <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
          <circle cx="50" cy="50" r="42" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 4" />
          <circle cx="50" cy="50" r="28" stroke="currentColor" strokeWidth="2" />
        </svg>
      </motion.div>

      {/* Decorative grid lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808005_1px,transparent_1px),linear-gradient(to_bottom,#80808005_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_80%,transparent_100%)] -z-10" />

      {/* Dotted Patterns */}
      <div className="absolute top-1/4 left-8 opacity-30 dark:opacity-15 pointer-events-none -z-10">
        <svg width="80" height="120" fill="currentColor" className="text-[#3A506B]">
          <pattern id="edu-dot-pattern" x="0" y="0" width="18" height="18" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="2" />
          </pattern>
          <rect width="80" height="120" fill="url(#edu-dot-pattern)" />
        </svg>
      </div>

      {/* Floating Outline Shape - Bookmark */}
      <motion.div
        animate={{ y: [0, 12, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 right-[10%] text-[#3A506B]/15 dark:text-[#3A506B]/10 w-14 h-14 pointer-events-none -z-10 hidden md:block"
      >
        <Bookmark strokeWidth={1} className="w-full h-full" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20">
          
          {/* Education Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-10">
              <div className="w-11 h-11 rounded-xl bg-[#5BC0BE]/10 flex items-center justify-center text-[#5BC0BE] border border-[#5BC0BE]/20 shadow-sm">
                <GraduationCap className="w-5.5 h-5.5" />
              </div>
              <h2 className="text-2xl font-extrabold text-[#1F2937] dark:text-zinc-50 tracking-tight">
                Education & Training
              </h2>
            </div>

            <div className="space-y-8 relative before:absolute before:top-2 before:bottom-2 before:left-[19px] before:w-[2px] before:bg-gradient-to-b before:from-[#5BC0BE] before:via-[#3A506B] before:to-gray-200 dark:before:to-zinc-800">
              {education.map((edu, idx) => (
                <div key={idx} className="relative pl-12">
                   {/* Glowing Timeline Dot */}
                  <div className="absolute left-[10px] top-1.5 w-5 h-5 rounded-full border-4 border-white dark:border-zinc-900 bg-[#5BC0BE] shadow-sm z-10">
                    <span className="absolute -inset-1 rounded-full bg-[#5BC0BE] animate-ping opacity-25" />
                  </div>
                  
                  <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900/80 backdrop-blur-sm border border-gray-150 dark:border-zinc-800 shadow-sm hover:shadow-lg hover:shadow-[#5BC0BE]/5 hover:border-[#5BC0BE]/20 dark:hover:border-[#5BC0BE]/20 hover:-translate-y-1 transition-all duration-300">
                    <div className="flex flex-wrap justify-between items-start gap-2 mb-3">
                      <h3 className="font-extrabold text-[#3A506B] dark:text-zinc-100 text-base leading-snug">
                        {edu.institution}
                      </h3>
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-[#6B7280] dark:text-zinc-400 bg-gray-50 dark:bg-zinc-800 px-3 py-1.5 rounded-full uppercase tracking-wider border border-gray-100 dark:border-zinc-850">
                        <Calendar className="w-3.5 h-3.5" />
                        {edu.period}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-[#5BC0BE] mb-2.5 uppercase tracking-wider">{edu.degree}</p>
                    {edu.gpa && (
                      <span className="inline-block text-[10px] font-black text-[#F4A261] bg-[#F4A261]/10 px-2.5 py-1 rounded mb-4 uppercase tracking-wider border border-[#F4A261]/25">
                        {edu.gpa}
                      </span>
                    )}
                    <p className="text-xs sm:text-sm text-[#6B7280] dark:text-zinc-400 leading-relaxed font-medium">
                      {edu.details}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Leadership & Certifications Column */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-col justify-between"
          >
            <div>
              <motion.div variants={itemVariants} className="flex items-center gap-3 mb-10">
                <div className="w-11 h-11 rounded-xl bg-[#5BC0BE]/10 flex items-center justify-center text-[#5BC0BE] border border-[#5BC0BE]/20 shadow-sm">
                  <Users className="w-5.5 h-5.5" />
                </div>
                <h2 className="text-2xl font-extrabold text-[#1F2937] dark:text-zinc-50 tracking-tight">
                  Leadership & Organization
                </h2>
              </motion.div>

              {leadership.map((lead, idx) => (
                <motion.div 
                  key={idx} 
                  variants={itemVariants}
                  className="p-6 rounded-2xl bg-white dark:bg-zinc-900/80 backdrop-blur-sm border border-gray-150 dark:border-zinc-800 shadow-sm hover:shadow-lg hover:shadow-[#5BC0BE]/5 hover:border-[#5BC0BE]/20 dark:hover:border-[#5BC0BE]/20 hover:-translate-y-1 transition-all duration-300 mb-8"
                >
                  <div className="flex flex-wrap justify-between items-start gap-2 mb-3">
                    <h3 className="font-extrabold text-[#3A506B] dark:text-zinc-100 text-base leading-snug">
                      {lead.role}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-[#6B7280] dark:text-zinc-400 bg-gray-50 dark:bg-zinc-800 px-3 py-1.5 rounded-full uppercase tracking-wider border border-gray-100 dark:border-zinc-850">
                      <Calendar className="w-3.5 h-3.5" />
                      {lead.period}
                    </span>
                  </div>
                  <p className="text-xs font-bold text-[#5BC0BE] mb-4 uppercase tracking-wider">{lead.org}</p>
                  <ul className="space-y-3">
                    {lead.points.map((pt, pIdx) => (
                      <li key={pIdx} className="flex gap-2.5 items-start text-xs sm:text-sm text-[#6B7280] dark:text-zinc-400 leading-relaxed font-medium">
                        <CheckCircle2 className="w-4 h-4 text-[#5BC0BE] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>

            {/* Certifications Block */}
            <motion.div variants={itemVariants} className="mt-auto pt-4">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#F4A261]/10 flex items-center justify-center text-[#F4A261] border border-[#F4A261]/25 shadow-sm">
                  <Award className="w-5.5 h-5.5" />
                </div>
                <h2 className="text-xl font-bold text-[#1F2937] dark:text-zinc-100 tracking-tight">
                  Certifications
                </h2>
              </div>

              <div className="p-4 rounded-xl bg-white dark:bg-zinc-900 border border-gray-150 dark:border-zinc-800 flex gap-4 items-center hover:border-[#F4A261]/30 hover:shadow-md hover:shadow-[#F4A261]/5 transition-all duration-300">
                <div className="w-10 h-10 rounded-lg bg-[#F4A261]/10 flex items-center justify-center text-[#F4A261] shrink-0">
                  <Award className="w-5.5 h-5.5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-[#3A506B] dark:text-zinc-200 text-sm">
                    FO & HK Staff Training
                  </h4>
                  <p className="text-xs text-[#6B7280] dark:text-zinc-400 mt-1 font-semibold">
                    PT Behomy Solusi Property • August 2025
                  </p>
                </div>
              </div>
            </motion.div>

          </motion.div>

        </div>
      </div>

      {/* Wave Dividers at the Bottom (Lengkungan Pembatas Halaman Premium & Berwarna Multi-Layer) */}
      <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-[0] pointer-events-none select-none z-20">
        {/* Layer 1: Peach-Teal Gradient Wave (Deep Background) */}
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="relative block w-full h-[60px] md:h-[95px] opacity-25 dark:opacity-30">
          <path
            d="M0,96L120,85.3C240,75,480,53,720,53C960,53,1200,75,1320,85.3L1440,96L1440,120L1320,120C1200,120,960,120,720,120C480,120,240,120,120,120L0,120Z"
            fill="url(#edu-bottom-grad-1)"
          />
        </svg>
        {/* Layer 2: Blue-Teal Gradient Wave (Middle Accent) */}
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="relative block w-full h-[50px] md:h-[80px] -mt-[45px] md:-mt-[70px] opacity-20 dark:opacity-25">
          <path
            d="M0,70L120,65C240,60,480,50,720,55C960,60,1200,80,1320,85L1440,90L1440,120L1320,120C1200,120,960,120,720,120C480,120,240,120,120,120L0,120Z"
            fill="url(#edu-bottom-grad-2)"
          />
        </svg>
        {/* Layer 3: Solid Wave blending into next (Contact) section */}
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="relative block w-full h-[40px] md:h-[70px] -mt-[35px] md:-mt-[60px] text-white dark:text-zinc-900 fill-current">
          <path d="M0,96L120,85.3C240,75,480,53,720,53C960,53,1200,75,1320,85.3L1440,96L1440,120L1320,120C1200,120,960,120,720,120C480,120,240,120,120,120L0,120Z"></path>
        </svg>

        {/* Linear Gradients definitions */}
        <svg width="0" height="0" className="absolute">
          <defs>
            <linearGradient id="edu-bottom-grad-1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F4A261" />
              <stop offset="50%" stopColor="#5BC0BE" />
              <stop offset="100%" stopColor="#3A506B" />
            </linearGradient>
            <linearGradient id="edu-bottom-grad-2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3A506B" />
              <stop offset="100%" stopColor="#5BC0BE" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  );
}
