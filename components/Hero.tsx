"use client";

import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Download, Mail, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-28 pb-16 flex items-center bg-gradient-to-b from-[#FAFAFA] via-[#FAFAFA] to-white dark:from-zinc-950 dark:to-zinc-900 overflow-hidden">
      {/* Background Decorative Circles */}
      <div className="absolute top-20 right-[-10%] w-[500px] h-[500px] rounded-full bg-[#5BC0BE]/5 blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-10 left-[-10%] w-[400px] h-[400px] rounded-full bg-[#3A506B]/5 blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Text Area */}
        <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#5BC0BE]/10 text-[#5BC0BE] mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5BC0BE] animate-ping" />
              Available for New Opportunities
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#1F2937] dark:text-zinc-50 leading-[1.1] mb-6"
          >
            Hi, I am <span className="text-[#3A506B] dark:text-[#5BC0BE]">Hendrik</span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl sm:text-2xl font-semibold text-[#3A506B] dark:text-zinc-300 mb-6"
          >
            Hospitality & Property Operations Professional
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="max-w-xl text-base sm:text-lg text-[#6B7280] dark:text-zinc-400 leading-relaxed mb-8 mx-auto lg:mx-0"
          >
            Hospitality and Property Operations professional with experience managing multi-property hospitality operations, occupancy performance, leasing activities, guest services, and property administration.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12"
          >
            <Button
              asChild
              className="bg-[#3A506B] hover:bg-[#2c3d52] text-white font-semibold px-6 py-6 rounded-full shadow-lg shadow-[#3A506B]/20 flex items-center justify-center gap-2 cursor-pointer transition-transform hover:-translate-y-0.5"
            >
              <a href="/Hendrik_Resume.pdf" download="Hendrik_Resume.pdf">
                <Download className="w-5 h-5" />
                Download Resume
              </a>
            </Button>

            <Button
              asChild
              variant="outline"
              className="border-gray-200 dark:border-zinc-800 text-[#3A506B] dark:text-zinc-300 hover:bg-gray-50 dark:hover:bg-zinc-900 font-semibold px-6 py-6 rounded-full flex items-center justify-center gap-2 cursor-pointer transition-transform hover:-translate-y-0.5"
            >
              <a href="#contact">
                <Mail className="w-5 h-5 text-[#5BC0BE]" />
                Contact Me
              </a>
            </Button>
          </motion.div>

          {/* Stats Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-100 dark:border-zinc-800 max-w-lg mx-auto lg:mx-0"
          >
            <div>
              <p className="text-3xl font-bold text-[#3A506B] dark:text-[#5BC0BE]">5+</p>
              <p className="text-xs text-[#6B7280] dark:text-zinc-500 font-medium mt-1">Properties Managed</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-[#3A506B] dark:text-[#5BC0BE]">85%+</p>
              <p className="text-xs text-[#6B7280] dark:text-zinc-500 font-medium mt-1">Occupancy Rate</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-[#3A506B] dark:text-[#5BC0BE]">17+</p>
              <p className="text-xs text-[#6B7280] dark:text-zinc-500 font-medium mt-1">Operational Staff</p>
            </div>
          </motion.div>
        </div>

        {/* Image Area */}
        <div className="lg:col-span-5 flex justify-center items-center order-1 lg:order-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative w-full max-w-[380px] aspect-[380/480] rounded-[28px] overflow-hidden shadow-2xl bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800"
          >
            <Image
              src="/hendrik-1.svg"
              alt="Hendrik Prasetya Profile Photo 1"
              fill
              priority
              className="object-cover transition-transform duration-500 hover:scale-102"
              sizes="(max-w-[380px]) 100vw, 380px"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
