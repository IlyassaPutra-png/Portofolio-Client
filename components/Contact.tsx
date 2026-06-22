"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

export default function Contact() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormState({ name: "", email: "", message: "" });
      
      // Hide success check after 3 seconds
      setTimeout(() => setIsSuccess(false), 4000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({ ...formState, [e.target.id]: e.target.value });
  };

  return (
    <section id="contact" className="py-24 bg-white dark:bg-zinc-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-bold tracking-wider text-[#5BC0BE] uppercase mb-3 block">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1F2937] dark:text-zinc-50 tracking-tight">
            Contact Details & Inquiry
          </h2>
          <p className="text-sm text-[#6B7280] dark:text-zinc-400 mt-2 max-w-xl mx-auto">
            Have an open opportunity, a project proposal, or simply want to connect? Drop a message below!
          </p>
        </div>

        {/* Form and info grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Info Column */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <h3 className="font-bold text-xl text-[#3A506B] dark:text-zinc-100">
              Let's build something great together
            </h3>
            <p className="text-sm text-[#6B7280] dark:text-zinc-400 leading-relaxed">
              If you are looking for an operations expert to streamline property workflows, drive occupancy performance, or supervise guest relations, I would love to hear from you.
            </p>

            <div className="flex flex-col gap-6 mt-4">
              
              {/* Email */}
              <a
                href="mailto:hendrikptrstya@gmail.com"
                className="flex items-center gap-4 p-4 rounded-2xl bg-[#FAFAFA] dark:bg-zinc-800/40 border border-gray-100/50 dark:border-zinc-850 hover:border-[#5BC0BE] hover:scale-[1.01] transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#5BC0BE]/10 flex items-center justify-center text-[#5BC0BE] shrink-0 group-hover:bg-[#5BC0BE] group-hover:text-white transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-[#9CA3AF] dark:text-zinc-500 font-semibold uppercase tracking-wider">
                    Email Address
                  </p>
                  <p className="text-sm sm:text-base font-bold text-[#3A506B] dark:text-zinc-200 mt-0.5">
                    hendrikptrstya@gmail.com
                  </p>
                </div>
              </a>

              {/* Phone */}
              <a
                href="tel:+6285723845907"
                className="flex items-center gap-4 p-4 rounded-2xl bg-[#FAFAFA] dark:bg-zinc-800/40 border border-gray-100/50 dark:border-zinc-850 hover:border-[#5BC0BE] hover:scale-[1.01] transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#5BC0BE]/10 flex items-center justify-center text-[#5BC0BE] shrink-0 group-hover:bg-[#5BC0BE] group-hover:text-white transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-[#9CA3AF] dark:text-zinc-500 font-semibold uppercase tracking-wider">
                    Phone Number
                  </p>
                  <p className="text-sm sm:text-base font-bold text-[#3A506B] dark:text-zinc-200 mt-0.5">
                    +62 857-2384-5907
                  </p>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#FAFAFA] dark:bg-zinc-800/40 border border-gray-100/50 dark:border-zinc-850">
                <div className="w-12 h-12 rounded-xl bg-[#5BC0BE]/10 flex items-center justify-center text-[#5BC0BE] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-[#9CA3AF] dark:text-zinc-500 font-semibold uppercase tracking-wider">
                    Current Location
                  </p>
                  <p className="text-sm sm:text-base font-bold text-[#3A506B] dark:text-zinc-200 mt-0.5">
                    Bogor, Indonesia
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7 bg-[#FAFAFA] dark:bg-zinc-800/20 border border-gray-100 dark:border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-sm">
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              
              <div>
                <label htmlFor="name" className="block text-xs font-bold text-[#3A506B] dark:text-zinc-400 uppercase tracking-wider mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={formState.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                  className="w-full bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl px-4 py-3.5 text-sm outline-none focus:border-[#5BC0BE] dark:focus:border-[#5BC0BE] transition-colors"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-bold text-[#3A506B] dark:text-zinc-400 uppercase tracking-wider mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  value={formState.email}
                  onChange={handleChange}
                  placeholder="johndoe@example.com"
                  required
                  className="w-full bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl px-4 py-3.5 text-sm outline-none focus:border-[#5BC0BE] dark:focus:border-[#5BC0BE] transition-colors"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-bold text-[#3A506B] dark:text-zinc-400 uppercase tracking-wider mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={formState.message}
                  onChange={handleChange}
                  placeholder="Hi Hendrik, we have an open vacancy for a Property Operations role..."
                  required
                  className="w-full bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl px-4 py-3.5 text-sm outline-none focus:border-[#5BC0BE] dark:focus:border-[#5BC0BE] transition-colors resize-none"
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
                      className="bg-emerald-500 text-white rounded-xl py-3.5 flex items-center justify-center gap-2 font-bold text-sm"
                    >
                      <Check className="w-5 h-5" />
                      Message Sent Successfully!
                    </motion.div>
                  ) : (
                    <motion.div key="submit">
                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-[#3A506B] hover:bg-[#2c3d52] text-white font-bold py-6 rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all disabled:opacity-50"
                      >
                        <Send className="w-4 h-4" />
                        {isSubmitting ? "Sending..." : "Send Message"}
                      </Button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
