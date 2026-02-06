"use client";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-black/70 backdrop-blur border-b border-green-500/20">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo + Name */}
        <div className="flex items-center gap-3 text-green-400 font-bold text-xl">
          <div className="w-8 h-8 bg-green-400 rounded-full" />
          Aditya Raj
        </div>

        {/* Menu */}
        <div className="flex gap-8 text-gray-300">
          {["projects", "skills", "contact"].map((item) => (
            <a
              key={item}
              href={`#${item}`}
              className="hover:text-green-400 transition"
            >
              {item.toUpperCase()}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
