"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, Check, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

export default function Contact() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setIsSubmitting(true);
    setIsSuccess(false);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });

      if (!res.ok) {
        throw new Error("Failed to send message");
      }

      setIsSuccess(true);
      setFormState({ name: "", email: "", message: "" });

      setTimeout(() => setIsSuccess(false), 4000);
    } catch {
      // keep it simple: just stop loading; you can add UI error state later
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({ ...formState, [e.target.id]: e.target.value });
  };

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
      id="contact" 
      className="relative py-28 pb-40 bg-gradient-to-b from-white via-[#F8FAFC] to-[#E0F2FE]/40 dark:from-zinc-900 dark:via-zinc-950 dark:to-[#08111c] overflow-hidden"
    >
      {/* Decorative Gradient Glows (Lebih Hidup & Modern) */}
      <div className="absolute top-[40%] right-[-10%] w-[400px] h-[400px] rounded-full bg-gradient-to-tr from-[#5BC0BE]/15 to-[#3A506B]/15 blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-5 left-[-10%] w-[350px] h-[350px] rounded-full bg-gradient-to-br from-[#3A506B]/15 to-[#F4A261]/15 blur-3xl -z-10 pointer-events-none" />

      {/* Modern Edge Shape - Left Margin (Tilted Dashed Square) */}
      <motion.div
        animate={{ rotate: 360, y: [0, 8, 0] }}
        transition={{ rotate: { duration: 24, repeat: Infinity, ease: "linear" }, y: { duration: 6, repeat: Infinity, ease: "easeInOut" } }}
        className="absolute left-6 top-1/3 text-[#3A506B]/20 dark:text-[#3A506B]/10 w-20 h-20 pointer-events-none -z-10 hidden lg:block"
      >
        <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
          <rect x="20" y="20" width="60" height="60" rx="10" stroke="currentColor" strokeWidth="2.5" strokeDasharray="5 5" />
        </svg>
      </motion.div>

      {/* Modern Edge Shape - Right Margin (Floating Concentric Circles) */}
      <motion.div
        animate={{ scale: [0.95, 1.05, 0.95], y: [0, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-6 top-1/2 text-[#5BC0BE]/25 dark:text-[#5BC0BE]/10 w-24 h-24 pointer-events-none -z-10 hidden lg:block"
      >
        <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
          <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="2" />
          <circle cx="50" cy="50" r="22" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
        </svg>
      </motion.div>

      {/* Decorative grid lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808005_1px,transparent_1px),linear-gradient(to_bottom,#80808005_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_80%,transparent_100%)] -z-10" />

      {/* Dotted Patterns */}
      <div className="absolute top-1/4 left-10 opacity-30 dark:opacity-15 pointer-events-none -z-10">
        <svg width="80" height="80" fill="currentColor" className="text-[#3A506B]">
          <pattern id="contact-dot-pattern" x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="1.5" />
          </pattern>
          <rect width="80" height="80" fill="url(#contact-dot-pattern)" />
        </svg>
      </div>

      {/* Floating Outline Shape - Message Square */}
      <motion.div
        animate={{ y: [0, -12, 0], scale: [1, 1.05, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 left-[12%] text-[#5BC0BE]/20 dark:text-[#5BC0BE]/10 w-16 h-16 pointer-events-none -z-10 hidden md:block"
      >
        <MessageSquare strokeWidth={1} className="w-full h-full" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-black tracking-widest text-[#5BC0BE] uppercase mb-3 block">
            Hubungi Saya
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1F2937] dark:text-zinc-50 tracking-tight leading-none">
            Informasi Kontak
          </h2>
          <div className="h-1 w-12 bg-gradient-to-r from-[#5BC0BE] to-[#3A506B] rounded-full mt-4 mx-auto" />
          <p className="text-sm text-[#6B7280] dark:text-zinc-400 mt-5 max-w-xl mx-auto font-medium leading-relaxed">
            Memiliki peluang kerja, tawaran kolaborasi, atau sekadar ingin bertanya? Silakan kirimkan pesan Anda melalui formulir di bawah ini!
          </p>
        </div>

        {/* Form and info grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start"
        >
          
          {/* Info Column */}
          <motion.div variants={itemVariants} className="lg:col-span-5 flex flex-col gap-8">
            <h3 className="font-extrabold text-xl text-[#3A506B] dark:text-zinc-100">
              Mari membangun kolaborasi yang hebat
            </h3>
            <p className="text-sm text-[#6B7280] dark:text-zinc-400 leading-relaxed font-medium">
              Jika Anda sedang mencari seorang profesional yang cakap di bidang administrasi, operasional pelayanan pelanggan, atau koordinasi program kerja tim, saya akan sangat senang untuk berdiskusi dengan Anda.
            </p>

            <div className="flex flex-col gap-6 mt-4">
              
              {/* Email */}
              <a
                href="mailto:hendrikptrstya@gmail.com"
                className="flex items-center gap-4 p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-gray-150 dark:border-zinc-850 hover:border-[#5BC0BE]/30 hover:shadow-md hover:shadow-[#5BC0BE]/5 hover:scale-[1.01] transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#5BC0BE]/10 flex items-center justify-center text-[#5BC0BE] shrink-0 group-hover:bg-[#5BC0BE] group-hover:text-white transition-colors duration-300">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] text-[#9CA3AF] dark:text-zinc-500 font-bold uppercase tracking-wider">
                    Alamat Email
                  </p>
                  <p className="text-sm sm:text-base font-extrabold text-[#3A506B] dark:text-zinc-200 mt-1">
                    hendrikptrstya@gmail.com
                  </p>
                </div>
              </a>

              {/* Phone */}
              <a
                href="tel:+6285723845907"
                className="flex items-center gap-4 p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-gray-150 dark:border-zinc-850 hover:border-[#5BC0BE]/30 hover:shadow-md hover:shadow-[#5BC0BE]/5 hover:scale-[1.01] transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#5BC0BE]/10 flex items-center justify-center text-[#5BC0BE] shrink-0 group-hover:bg-[#5BC0BE] group-hover:text-white transition-colors duration-300">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] text-[#9CA3AF] dark:text-zinc-500 font-bold uppercase tracking-wider">
                    Nomor Telepon
                  </p>
                  <p className="text-sm sm:text-base font-extrabold text-[#3A506B] dark:text-zinc-200 mt-1">
                    +62 857-2384-5907
                  </p>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-center gap-4 p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-gray-150 dark:border-zinc-850">
                <div className="w-12 h-12 rounded-xl bg-[#5BC0BE]/10 flex items-center justify-center text-[#5BC0BE] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] text-[#9CA3AF] dark:text-zinc-500 font-bold uppercase tracking-wider">
                    Lokasi Saat Ini
                  </p>
                  <p className="text-sm sm:text-base font-extrabold text-[#3A506B] dark:text-zinc-200 mt-1">
                    Bogor, Indonesia
                  </p>
                </div>
              </div>

            </div>
          </motion.div>

          {/* Form Column */}
          <motion.div 
            variants={itemVariants} 
            className="lg:col-span-7 bg-[#FAFAFA] dark:bg-zinc-900/40 backdrop-blur-sm border border-gray-150 dark:border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-sm hover:shadow-md hover:border-gray-200 dark:hover:border-zinc-800/80 transition-all duration-300"
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              
              <div>
                <label htmlFor="name" className="block text-[10px] font-bold text-[#3A506B] dark:text-zinc-400 uppercase tracking-wider mb-2">
                  Nama Anda
                </label>
                <input
                  type="text"
                  id="name"
                  value={formState.name}
                  onChange={handleChange}
                  placeholder="Nama Lengkap Anda"
                  required
                  className="w-full bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-xl px-4 py-3.5 text-sm outline-none focus:border-[#5BC0BE] dark:focus:border-[#5BC0BE] focus:ring-4 focus:ring-[#5BC0BE]/15 focus:shadow-[0_0_15px_rgba(91,192,190,0.15)] transition-all font-medium"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-[10px] font-bold text-[#3A506B] dark:text-zinc-400 uppercase tracking-wider mb-2">
                  Alamat Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={formState.email}
                  onChange={handleChange}
                  placeholder="johndoe@example.com"
                  required
                  className="w-full bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-xl px-4 py-3.5 text-sm outline-none focus:border-[#5BC0BE] dark:focus:border-[#5BC0BE] focus:ring-4 focus:ring-[#5BC0BE]/15 focus:shadow-[0_0_15px_rgba(91,192,190,0.15)] transition-all font-medium"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-[10px] font-bold text-[#3A506B] dark:text-zinc-400 uppercase tracking-wider mb-2">
                  Pesan
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={formState.message}
                  onChange={handleChange}
                  placeholder="Halo Hendrik, saya tertarik dengan profil Anda untuk berkolaborasi..."
                  required
                  className="w-full bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-xl px-4 py-3.5 text-sm outline-none focus:border-[#5BC0BE] dark:focus:border-[#5BC0BE] focus:ring-4 focus:ring-[#5BC0BE]/15 focus:shadow-[0_0_15px_rgba(91,192,190,0.15)] transition-all resize-none font-medium"
                />
              </div>

              <div className="relative">
                <AnimatePresence mode="wait">
                  {isSuccess ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="bg-emerald-500 text-white rounded-xl py-4 flex items-center justify-center gap-2 font-bold text-sm shadow-lg shadow-emerald-500/25"
                    >
                      <Check className="w-5 h-5 animate-bounce-horizontal" />
                      Pesan Berhasil Dikirim!
                    </motion.div>
                  ) : (
                    <motion.div key="submit">
                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-[#3A506B] hover:bg-[#2c3d52] text-white font-bold py-6 rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all disabled:opacity-50 shadow-md shadow-[#3A506B]/15"
                      >
                        <Send className="w-4 h-4" />
                        {isSubmitting ? "Mengirim..." : "Kirim Pesan"}
                      </Button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
