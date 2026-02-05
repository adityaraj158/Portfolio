"use client";
import { motion } from "framer-motion";

const projects = [
  {
    name: "Portfolio Website",
    description: "My personal portfolio built with Next.js & Tailwind CSS",
    link: "https://github.com/adityaraj158/webnew",
  },
  {
    name: "Calculator App",
    description: "A JavaScript calculator with dynamic UI",
    link: "#",
  },
  {
    name: "Login System",
    description: "MERN stack login system with authentication",
    link: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="min-h-screen flex flex-col items-center p-8">
      <h2 className="text-4xl font-bold mb-8 text-white">Projects</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {projects.map((project, i) => (
          <motion.div
            key={i}
            className="bg-white/10 backdrop-blur-md rounded-xl p-6 hover:scale-105 transition-all shadow-xl cursor-pointer"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.2 }}
          >
            <h3 className="text-2xl font-semibold mb-2 text-white">{project.name}</h3>
            <p className="mb-4 text-gray-300">{project.description}</p>
            <a
              href={project.link}
              target="_blank"
              className="text-blue-400 hover:underline"
              rel="noopener noreferrer"
            >
              View Project
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
