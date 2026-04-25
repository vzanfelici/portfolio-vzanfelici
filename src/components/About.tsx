"use client";

import { motion } from "framer-motion";
import { GraduationCap, Briefcase } from "lucide-react";

const education = [
  {
    title: "Systems Analysis and Development",
    institution: "IFSP Araraquara",
    period: "Feb 2020 - Dec 2022",
    description: "Bachelor's degree focusing on software engineering, system analysis, and modern development practices.",
  },
  {
    title: "Mechatronics Technician",
    institution: "Colégio EDUQ",
    period: "Jan 2016 - Dec 2018",
    description: "Technical degree in Mechatronics, blending mechanics, electronics, and computing.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">About Me</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <GraduationCap className="text-primary" />
              Education
            </h3>
            <div className="space-y-8 border-l border-gray-800 ml-3 pl-6">
              {education.map((item, index) => (
                <div key={index} className="relative">
                  <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-primary ring-4 ring-background"></div>
                  <h4 className="text-xl font-medium text-white">{item.title}</h4>
                  <p className="text-primary text-sm font-medium mb-2">{item.institution}</p>
                  <span className="text-xs text-gray-500 mb-3 block">{item.period}</span>
                  <p className="text-gray-400">{item.description}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="glass p-8 rounded-2xl flex flex-col justify-center"
          >
            <h3 className="text-2xl font-semibold mb-4 text-white">Who am I?</h3>
            <p className="text-gray-400 leading-relaxed mb-6">
              I am a Brazilian software developer with a strong foundation in both front-end and back-end technologies.
              Starting my journey in Mechatronics, I developed a passion for logic and problem-solving, which naturally
              led me to Software Engineering.
            </p>
            <p className="text-gray-400 leading-relaxed">
              I specialize in creating efficient, scalable, and visually appealing web applications. Always eager to learn
              new technologies and embrace challenges that push my boundaries.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}