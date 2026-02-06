"use client";

import { motion } from "framer-motion";

const projects = [
  {
    title: "Portfolio Website",
    desc: "Next.js + Tailwind Portfolio",
    link: "#",
  },
  {
    title: "Auth System",
    desc: "Secure Login App",
    link: "#",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen px-10 py-20 bg-gradient-to-b from-black to-zinc-900"
    >
      <h2 className="text-4xl text-green-400 text-center mb-12">
        Projects
      </h2>

      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">

        {projects.map((p, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="border border-green-400/30 p-6 rounded-xl bg-black/50"
          >
            <h3 className="text-xl text-green-400">{p.title}</h3>
            <p className="text-gray-400 mt-2">{p.desc}</p>

            <a
              href={p.link}
              className="inline-block mt-4 text-green-400 underline"
            >
              View Project
            </a>
          </motion.div>
        ))}

      </div>
    </section>
  );
}
