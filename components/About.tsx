"use client";
import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.section
      id="about"
      className="min-h-screen flex flex-col justify-center items-center p-8 text-center"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
    >
      <h2 className="text-4xl font-bold mb-4 text-white">About Me</h2>
      <p className="max-w-xl text-lg text-gray-300">
        I'm a passionate Full Stack Developer skilled in C++, JavaScript, React, Node.js, and MongoDB. I love building dynamic, modern, and interactive web applications.
      </p>
    </motion.section>
  );
}
