"use client";

import React from "react";
import Image from "next/image";
import { GraduationCap, Award, MapPin, Briefcase } from "lucide-react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="py-24 bg-white dark:bg-zinc-900 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header - Renders at the top */}
        <div className="mb-12 text-center lg:text-left">
          <span className="text-sm font-bold tracking-wider text-[#5BC0BE] uppercase mb-3 block">
            Career Journey
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1F2937] dark:text-zinc-50 tracking-tight">
            Professional Experience
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Image Column - First on mobile (under header), Left side on desktop */}
          <div className="lg:col-span-5 flex justify-center order-1 lg:order-first">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="relative w-full max-w-[380px] aspect-[380/480] rounded-[28px] overflow-hidden shadow-xl bg-white dark:bg-zinc-800 border border-gray-100 dark:border-zinc-800"
            >
              <Image
                src="/hendrik-2.svg"
                alt="Hendrik Prasetya About Photo 2"
                fill
                className="object-cover transition-transform duration-500 hover:scale-102"
                sizes="(max-w-[380px]) 100vw, 380px"
              />
            </motion.div>
          </div>

          {/* Text Content Column - Second on mobile, Right side on desktop */}
          <div className="lg:col-span-7 flex flex-col justify-center order-2">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-[#6B7280] dark:text-zinc-400 leading-relaxed mb-8 text-base sm:text-lg">
                I am a highly motivated professional blending expertise in Hospitality & Property Operations with a background in Communication Studies. Currently managing 5 key properties overseeing 110+ residential and commercial units, I coordinate operations across multiple teams, supervise front desk and housekeeping workflows, optimize leasing pipelines, and deliver premium client experiences.
              </p>

              {/* Education and details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                {/* UT */}
                <div className="flex gap-4 p-4 rounded-2xl bg-[#FAFAFA] dark:bg-zinc-800/50 border border-gray-100/50 dark:border-zinc-800">
                  <div className="w-10 h-10 rounded-xl bg-[#5BC0BE]/10 flex items-center justify-center text-[#5BC0BE] shrink-0">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#3A506B] dark:text-zinc-200 text-sm">
                      Universitas Terbuka
                    </h3>
                    <p className="text-xs text-[#6B7280] dark:text-zinc-400 mt-0.5">
                      B.S. Communication Studies
                    </p>
                    <p className="text-[11px] text-[#9CA3AF] mt-1 font-semibold">
                      2024 - Present | GPA 3.44
                    </p>
                  </div>
                </div>

                {/* SMK */}
                <div className="flex gap-4 p-4 rounded-2xl bg-[#FAFAFA] dark:bg-zinc-800/50 border border-gray-100/50 dark:border-zinc-800">
                  <div className="w-10 h-10 rounded-xl bg-[#5BC0BE]/10 flex items-center justify-center text-[#5BC0BE] shrink-0">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#3A506B] dark:text-zinc-200 text-sm">
                      SMK Yasidik Parakansalak
                    </h3>
                    <p className="text-xs text-[#6B7280] dark:text-zinc-400 mt-0.5">
                      Office Administration (OTKP)
                    </p>
                    <p className="text-[11px] text-[#9CA3AF] mt-1 font-semibold">
                      2020 - 2023
                    </p>
                  </div>
                </div>

                {/* Certification */}
                <div className="flex gap-4 p-4 rounded-2xl bg-[#FAFAFA] dark:bg-zinc-800/50 border border-gray-100/50 dark:border-zinc-800 sm:col-span-2">
                  <div className="w-10 h-10 rounded-xl bg-[#F4A261]/10 flex items-center justify-center text-[#F4A261] shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#3A506B] dark:text-zinc-200 text-sm">
                      FO & HK Staff Certification
                    </h3>
                    <p className="text-xs text-[#6B7280] dark:text-zinc-400 mt-0.5">
                      PT Behomy Solusi Property • August 2025
                    </p>
                  </div>
                </div>
              </div>

              {/* Extra Meta Cards */}
              <div className="flex flex-wrap gap-x-8 gap-y-3">
                <div className="flex items-center gap-2 text-sm text-[#6B7280] dark:text-zinc-400 font-medium">
                  <MapPin className="w-4 h-4 text-[#5BC0BE]" />
                  Bogor, Indonesia
                </div>
                <div className="flex items-center gap-2 text-sm text-[#6B7280] dark:text-zinc-400 font-medium">
                  <Briefcase className="w-4 h-4 text-[#5BC0BE]" />
                  PT Behomy Solusi Property
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
