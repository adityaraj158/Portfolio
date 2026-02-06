"use client";

import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center">

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-6xl md:text-7xl font-bold text-green-400"
      >
        Aditya Raj Choudhary
      </motion.h1>

      {/* Typing Text */}
      <p className="mt-4 text-xl text-gray-400">
        <Typewriter
          words={["Full Stack Developer", "Problem Solver", "Tech Enthusiast"]}
          loop
          cursor
          cursorStyle="_"
          typeSpeed={80}
          deleteSpeed={50}
          delaySpeed={1500}
        />
      </p>

      {/* Resume */}
      <motion.a
        whileHover={{ scale: 1.1 }}
        href="/Resume.pdf"
        className="mt-8 px-8 py-3 border border-green-400 text-green-400 rounded hover:bg-green-400 hover:text-black transition"
      >
        Download Resume
      </motion.a>

    </section>
  );
}
