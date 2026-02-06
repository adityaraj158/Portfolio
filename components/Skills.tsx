"use client";

import { SiReact, SiNodedotjs, SiMongodb, SiJavascript } from "react-icons/si";


const skills = [
  { name: "React", icon: <SiReact /> },
  { name: "Node.js", icon: <SiNodedotjs />
 },
  { name: "MongoDB", icon: <SiMongodb /> },
  { name: "JavaScript", icon: <SiJavascript /> },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="min-h-screen px-10 py-20 bg-zinc-950"
    >
      <h2 className="text-4xl text-green-400 text-center mb-12">
        About & Skills
      </h2>

      <div className="flex flex-col md:flex-row gap-12 items-center max-w-6xl mx-auto">

        {/* Image */}
        <img
          src="/me.jpg"
          className="w-64 rounded-xl grayscale hover:grayscale-0 transition"
        />

        {/* Skills */}
        <div className="grid grid-cols-2 gap-8 text-4xl">

          {skills.map((s, i) => (
            <div
              key={i}
              className="group flex flex-col items-center gap-2"
            >
              <div className="text-green-400 group-hover:scale-125 transition">
                {s.icon}
              </div>

              <span className="text-sm opacity-0 group-hover:opacity-100 text-gray-300 transition">
                {s.name}
              </span>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
