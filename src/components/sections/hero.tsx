"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowDown, MessageCircle } from "lucide-react";

export function HeroSection({ data }: { data: any }) {
  if (!data) return null;

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#0A0118] px-4 pt-32 pb-32 text-center">

      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        {/* Deep Purple/Blue Gradient Base */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/40 via-[#0A0118] to-[#0A0118]" />

        {/* Animated Digital Lines (CSS simulated) */}
        <div className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: "linear-gradient(#4f46e5 1px, transparent 1px), linear-gradient(90deg, #4f46e5 1px, transparent 1px)",
            backgroundSize: "50px 50px",
            maskImage: "radial-gradient(circle at center, black 40%, transparent 100%)"
          }}
        />
        <div className="absolute top-1/4 left-1/4 h-64 w-64 rounded-full bg-purple-600 blur-[100px] opacity-40 animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 h-64 w-64 rounded-full bg-blue-600 blur-[100px] opacity-40 animate-pulse" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center">

        {/* Title Group */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="mb-2 text-3xl font-bold text-white md:text-5xl lg:text-6xl">
            Welcome to the
          </h1>
          <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-4xl font-extrabold text-transparent md:text-6xl lg:text-7xl">
            Digital World
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="my-6 max-w-2xl text-base text-gray-300 md:text-lg"
        >
          {data.subtitle}
        </motion.p>

        {/* Profile Image (Centered with Interaction) */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative my-8 group"
        >
          {/* Rotating Glow Ring */}
          <motion.div
            className="absolute -inset-1 rounded-full opacity-60 blur-lg bg-gradient-to-tr from-blue-600 via-purple-600 to-blue-600"
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          />

          {/* Pulsing Ring on Hover */}
          <div className="absolute -inset-4 rounded-full border border-blue-500/20 opacity-0 transition-all duration-500 group-hover:scale-110 group-hover:opacity-100" />

          {/* Main Image Container */}
          <motion.div
            className="relative h-40 w-40 overflow-hidden rounded-full border-[3px] border-white/20 bg-black/50 shadow-2xl backdrop-blur-sm md:h-56 md:w-56"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <Image
              src={data.image || "/assets/profile.jpg"}
              alt="Mohammed Hamoudi"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              priority
              unoptimized
            />

            {/* Shine Effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </motion.div>
        </motion.div>

        {/* Name & Role */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <h2 className="text-2xl font-bold text-white">Mohammed Hamoudi</h2>
          <p className="mt-2 text-base font-medium text-blue-400">Professional Developer & Designer</p>
        </motion.div>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-20 flex flex-wrap justify-center gap-4"
        >
          <a href="#portfolio" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-bold shadow-lg shadow-blue-600/20 transition-all hover:scale-105 text-sm">
            View My Work
          </a>
          <a href="#contact" className="border border-blue-500/50 text-blue-300 hover:bg-blue-900/20 px-6 py-2.5 rounded-lg font-bold transition-all hover:border-blue-400 text-sm">
            Get In Touch
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2">
          <div className="h-10 w-6 rounded-full border-2 border-gray-500 p-1">
            <div className="h-2 w-full animate-bounce rounded-full bg-blue-500" />
          </div>
        </div>
      </motion.div>

      {/* Floating Chat Button */}
      <motion.button
        initial={{ x: 100 }}
        animate={{ x: 0 }}
        transition={{ delay: 1, type: "spring" }}
        className="fixed bottom-8 right-8 z-50 flex items-center gap-2 rounded-full bg-black px-5 py-3 text-white shadow-lg border border-gray-800 hover:bg-gray-900 transition-colors"
      >
        <div className="relative">
          <MessageCircle className="h-5 w-5 text-green-400" />
          <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-green-500 animate-pulse" />
        </div>
        <span className="font-semibold text-sm">Talk with Us</span>
      </motion.button>
    </section>
  );
}


