"use client";

import React from "react";
import { Building2, Laptop, Award, ShieldAlert } from "lucide-react";
import { motion } from "framer-motion";

export default function Skills() {
  const skillCategories = [
    {
      title: "Hospitality & Property Operations",
      description: "Managing properties, guest comfort, and occupancy rates.",
      icon: <Building2 className="w-6 h-6 text-[#5BC0BE]" />,
      colorClass: "bg-[#5BC0BE]/5 border-t-4 border-t-[#5BC0BE]",
      skills: [
        "Property Operations",
        "Occupancy Management",
        "Guest Relations",
        "Property Inspection",
        "Tenant Acquisition",
        "Vendor Management"
      ]
    },
    {
      title: "Administration & Technology",
      description: "Administrative task tracking and software packages.",
      icon: <Laptop className="w-6 h-6 text-[#3A506B]" />,
      colorClass: "bg-[#3A506B]/5 border-t-4 border-t-[#3A506B]",
      skills: [
        "Property Management Systems (PMS)",
        "Microsoft Excel",
        "Microsoft Word",
        "Google Workspace",
        "Asset Administration",
        "Procurement & Inventory"
      ]
    },
    {
      title: "Professional Skills",
      description: "Interpersonal communication and execution efficiency.",
      icon: <Award className="w-6 h-6 text-[#F4A261]" />,
      colorClass: "bg-[#F4A261]/5 border-t-4 border-t-[#F4A261]",
      skills: [
        "Team Coordination",
        "Customer Service",
        "Problem Solving",
        "Communication",
        "Lead Management",
        "Leasing & Marketing"
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 bg-white dark:bg-zinc-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-bold tracking-wider text-[#5BC0BE] uppercase mb-3 block">
            Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1F2937] dark:text-zinc-50 tracking-tight">
            Core Skills & Competencies
          </h2>
          <p className="text-sm text-[#6B7280] dark:text-zinc-400 mt-2 max-w-xl mx-auto">
            A breakdown of my professional toolset, property operations management, and communication skills.
          </p>
        </div>

        {/* Skill Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillCategories.map((cat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`p-6 sm:p-8 rounded-2xl bg-white dark:bg-zinc-800/40 border border-gray-100 dark:border-zinc-800 shadow-md shadow-[#3A506B]/5 flex flex-col ${cat.colorClass} hover:-translate-y-1 transition-all duration-300`}
            >
              {/* Category Header */}
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-white dark:bg-zinc-800 flex items-center justify-center shadow-sm shrink-0">
                  {cat.icon}
                </div>
                <div>
                  <h3 className="font-bold text-[#3A506B] dark:text-zinc-150 leading-tight">
                    {cat.title}
                  </h3>
                </div>
              </div>

              <p className="text-xs text-[#6B7280] dark:text-zinc-400 mb-6 leading-relaxed">
                {cat.description}
              </p>

              {/* Skills Badges */}
              <div className="flex flex-wrap gap-2.5 mt-auto">
                {cat.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="inline-flex items-center text-xs font-semibold px-3 py-1.5 rounded-lg bg-gray-50 text-[#3A506B] border border-gray-100/60 dark:bg-zinc-900/60 dark:text-zinc-300 dark:border-zinc-800 hover:border-[#5BC0BE] hover:text-[#5BC0BE] dark:hover:text-[#5BC0BE] transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
