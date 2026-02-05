"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="h-screen flex flex-col justify-center items-center text-center bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900">
      <motion.h1
        className="text-6xl font-extrabold mb-4 text-white"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        Hi, I'm Aditya Raj
      </motion.h1>
      <motion.p
        className="text-2xl mb-8 text-gray-300"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        Full Stack Developer | Problem Solver
      </motion.p>
      <motion.a
        href="#projects"
        className="px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 transition-all shadow-lg text-white"
        whileHover={{ scale: 1.1 }}
      >
        View My Work
      </motion.a>
    </section>
  );
}
