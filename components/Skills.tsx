"use client";
import { motion } from "framer-motion";
import { SiJavascript, SiReact, SiNodedotjs, SiMongodb, SiCplusplus } from "react-icons/si";


const skills = [
  { name: "JavaScript", icon: <SiJavascript size={40} /> },
  { name: "React", icon: <SiReact size={40} /> },
  { name: "Node.js", icon: <SiNodedotjs size={40} /> }, // <-- fixed
  { name: "MongoDB", icon: <SiMongodb size={40} /> },
  { name: "C++", icon: <SiCplusplus size={40} /> },
];


export default function Skills() {
  return (
    <section id="skills" className="min-h-screen flex flex-col items-center p-8">
      <h2 className="text-4xl font-bold mb-8 text-white">Skills</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
        {skills.map((skill, i) => (
          <motion.div
            key={i}
            className="bg-white/10 backdrop-blur-md rounded-xl p-6 flex flex-col items-center hover:scale-110 transition-all cursor-pointer"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.2 }}
          >
            {skill.icon}
            <p className="mt-2 text-white">{skill.name}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
