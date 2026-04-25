"use client";

import { motion } from "framer-motion";
import { Code2, Database, Layout, Wrench } from "lucide-react";

const skillCategories = [
  {
    title: "Frontend",
    icon: <Layout className="w-6 h-6 text-primary" />,
    skills: ["React", "React Native", "Next.js", "Angular", "Flutter", "Tailwind CSS"],
  },
  {
    title: "Backend",
    icon: <Database className="w-6 h-6 text-accent" />,
    skills: ["Node.js", "C#", "PHP", "Python (Uvicorn)", "Perl", "Entity Framework", "Dapper"],
  },
  {
    title: "Databases & Tools",
    icon: <Wrench className="w-6 h-6 text-pink-500" />,
    skills: ["SQL Server", "PostgreSQL", "MySQL", "MariaDB", "MongoDB", "Redis", "MinIO", "AWS S3", "GitLab", "Expo"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative bg-white/5">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Skills</h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass p-8 rounded-2xl hover:bg-white/10 transition-colors duration-300"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-white/5 rounded-xl">
                  {category.icon}
                </div>
                <h3 className="text-xl font-semibold text-white">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIdx) => (
                  <span
                    key={skillIdx}
                    className="px-3 py-1 text-sm bg-white/5 border border-white/10 rounded-full text-gray-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}