"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    role: "Development Analyst",
    company: "Service Up",
    period: "Jan 2024 - Present",
    description: "Development and maintenance of systems using modern frontend and backend technologies. Working in the Araraquara, São Paulo region.",
    skills: ["Node.js", "React.js", "PHP", "MongoDB"],
  },
  {
    role: "Trainee Developer",
    company: "JN Moura Sistemas de Gestão",
    period: "Jan 2023 - Dec 2023",
    description: "Software development using agile practices. Fullstack development and relational database management.",
    skills: ["C#", "Angular", "Flutter", "Entity Framework", "Dapper", "SQL Server", "PostgreSQL", "GitLab", "Scrum"],
  },
  {
    role: "Development Intern",
    company: "JN Moura Sistemas de Gestão",
    period: "Sep 2022 - Jan 2023",
    description: "Supported the development of features and bug fixes. Learned and applied agile methodologies in a corporate environment.",
    skills: ["C#", "Angular", "Flutter", "Entity Framework", "Dapper", "SQL Server", "PostgreSQL", "GitLab", "Scrum"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Work Experience</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-2xl font-semibold mb-8 flex items-center gap-2 justify-center">
              <Briefcase className="text-primary" />
              Career Path
            </h3>
            
            <div className="space-y-12 border-l-2 border-gray-800 ml-4 pl-8 md:ml-0 md:pl-0 md:border-none md:space-y-16 relative">
              {/* Central timeline line for desktop */}
              <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gray-800 -translate-x-1/2"></div>
              
              {experiences.map((item, index) => (
                <div key={index} className="relative flex flex-col md:flex-row items-center justify-between group">
                  
                  {/* Timeline Dot */}
                  <div className="absolute -left-[41px] md:left-1/2 md:-translate-x-1/2 w-5 h-5 rounded-full bg-background border-4 border-primary z-10 shadow-[0_0_10px_rgba(var(--primary),0.5)] group-hover:scale-125 transition-transform duration-300"></div>
                  
                  {/* Content Left (Even index) or Right (Odd index) on Desktop */}
                  <div className={`w-full md:w-[45%] ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:order-2 md:pl-12'}`}>
                    <motion.div 
                      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                      className="glass p-6 rounded-2xl hover:border-primary/50 transition-colors"
                    >
                      <h4 className="text-xl font-bold text-white mb-1">{item.role}</h4>
                      <h5 className="text-primary font-medium mb-2">{item.company}</h5>
                      <span className="inline-block px-3 py-1 bg-white/5 rounded-full text-xs text-gray-400 mb-4 border border-white/10">
                        {item.period}
                      </span>
                      <p className="text-gray-400 text-sm leading-relaxed mb-6">
                        {item.description}
                      </p>
                      
                      {/* Skills Tags */}
                      <div className={`flex flex-wrap gap-2 ${index % 2 === 0 ? 'md:justify-end' : 'justify-start'}`}>
                        {item.skills.map((skill, i) => (
                          <span 
                            key={i} 
                            className="px-2.5 py-1 text-xs font-medium bg-primary/10 text-primary border border-primary/20 rounded-md"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </div>
                  
                  {/* Empty space for desktop layout balance */}
                  <div className={`hidden md:block w-[45%] ${index % 2 === 0 ? 'order-2' : ''}`}></div>
                  
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
