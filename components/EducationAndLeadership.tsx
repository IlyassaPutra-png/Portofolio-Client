"use client";

import React from "react";
import { GraduationCap, Users, Calendar, Award, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function EducationAndLeadership() {
  const education = [
    {
      institution: "Universitas Terbuka",
      degree: "Bachelor of Communication Studies",
      period: "2024 - Present",
      gpa: "GPA: 3.44/4.00",
      details: "Focusing on corporate communication, public relations, and public speaking. Applying communication theories to hospitality management and client relationship workflows."
    },
    {
      institution: "SMK Yasidik Parakansalak",
      degree: "Office Administration (OTKP)",
      period: "2020 – 2023",
      gpa: null,
      details: "Learned essential organizational workflows, database management, archiving, scheduling, and administrative office operations."
    }
  ];

  const leadership = [
    {
      role: "Vice Chairman",
      org: "Communication Studies Student Association – Universitas Terbuka",
      period: "March 2025 – Jan 2026",
      points: [
        "Supported planning and execution of student development programs and organizational initiatives.",
        "Coordinated communication between executive board members and event committees.",
        "Assisted in organizing academic and student engagement activities to foster collaboration."
      ]
    }
  ];

  return (
    <section id="education" className="py-24 bg-[#FAFAFA] dark:bg-zinc-950/60 border-y border-gray-100 dark:border-zinc-900/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          
          {/* Education Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-[#5BC0BE]/10 flex items-center justify-center text-[#5BC0BE]">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-extrabold text-[#1F2937] dark:text-zinc-50 tracking-tight">
                Education & Training
              </h2>
            </div>

            <div className="space-y-8 relative before:absolute before:top-2 before:bottom-2 before:left-[19px] before:w-[2px] before:bg-gray-100 dark:before:bg-zinc-800">
              {education.map((edu, idx) => (
                <div key={idx} className="relative pl-12">
                  {/* Timeline Dot */}
                  <div className="absolute left-[10px] top-1.5 w-5 h-5 rounded-full border-4 border-white dark:border-zinc-950 bg-[#5BC0BE] shadow-sm z-10" />
                  
                  <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 shadow-sm">
                    <div className="flex flex-wrap justify-between items-start gap-2 mb-2">
                      <h3 className="font-bold text-[#3A506B] dark:text-zinc-150 text-lg">
                        {edu.institution}
                      </h3>
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#6B7280] dark:text-zinc-400 bg-gray-50 dark:bg-zinc-800 px-2 py-0.5 rounded-md">
                        <Calendar className="w-3 h-3" />
                        {edu.period}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-[#5BC0BE] mb-2">{edu.degree}</p>
                    {edu.gpa && (
                      <span className="inline-block text-xs font-bold text-[#F4A261] bg-[#F4A261]/10 px-2 py-0.5 rounded mb-3">
                        {edu.gpa}
                      </span>
                    )}
                    <p className="text-xs sm:text-sm text-[#6B7280] dark:text-zinc-400 leading-relaxed">
                      {edu.details}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Leadership & Certifications Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-[#5BC0BE]/10 flex items-center justify-center text-[#5BC0BE]">
                  <Users className="w-5 h-5" />
                </div>
                <h2 className="text-2xl font-extrabold text-[#1F2937] dark:text-zinc-50 tracking-tight">
                  Leadership & Activities
                </h2>
              </div>

              {leadership.map((lead, idx) => (
                <div key={idx} className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 shadow-sm mb-8">
                  <div className="flex flex-wrap justify-between items-start gap-2 mb-2">
                    <h3 className="font-bold text-[#3A506B] dark:text-zinc-150 text-lg">
                      {lead.role}
                    </h3>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#6B7280] dark:text-zinc-400 bg-gray-50 dark:bg-zinc-800 px-2 py-0.5 rounded-md">
                      <Calendar className="w-3 h-3" />
                      {lead.period}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-[#5BC0BE] mb-4">{lead.org}</p>
                  <ul className="space-y-3">
                    {lead.points.map((pt, pIdx) => (
                      <li key={pIdx} className="flex gap-2.5 items-start text-xs sm:text-sm text-[#6B7280] dark:text-zinc-400 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-[#5BC0BE] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Certifications Block */}
            <div className="mt-auto">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#F4A261]/10 flex items-center justify-center text-[#F4A261]">
                  <Award className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-bold text-[#1F2937] dark:text-zinc-100 tracking-tight">
                  Certifications
                </h2>
              </div>

              <div className="p-4 rounded-xl bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 flex gap-4 items-center">
                <div className="w-10 h-10 rounded-lg bg-[#F4A261]/10 flex items-center justify-center text-[#F4A261] shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-[#3A506B] dark:text-zinc-200 text-sm">
                    Staff FO & HK Training
                  </h4>
                  <p className="text-xs text-[#6B7280] dark:text-zinc-400 mt-0.5">
                    PT Behomy Solusi Property • August 2025
                  </p>
                </div>
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
