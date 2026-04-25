"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, X, PlusCircle } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Image from "next/image";

const projects = [
  {
    title: "Tem na trilha",
    description: "Partner app with city halls for adding trails and walks, integrated with Google Maps and Apple Maps.",
    contribution: "Handled Apple App Store guidelines analysis, map integrations, layout changes, and application build/publishing.",
    type: "Mobile App",
    image: "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=800&q=80",
    link: "",
    github: "",
    tech: ["Flutter"],
    company: "JN Moura",
  },
  {
    title: "Shopmoura",
    description: "Whitelabel e-commerce system where each client has a personalized storefront link.",
    contribution: "Developed a verification system to validate active stores and automatically block defaulting clients.",
    type: "Web System",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80",
    link: "",
    github: "",
    tech: ["Angular", "C#", "SQL Server"],
    company: "JN Moura",
  },
  {
    title: "PDV Mobile",
    description: "Mobile point-of-sale application for managing customer POS across various systems.",
    contribution: "Implemented socket communication and integrated RFID readers to automatically add scanned products to the cart.",
    type: "Mobile App",
    image: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=800&q=80",
    link: "",
    github: "",
    tech: ["Flutter"],
    company: "JN Moura",
  },
  {
    title: "Flipeon",
    description: "POS application and online dashboard for sales and customer management.",
    contribution: "Integrated payment terminals (GPOS700, L400, N910, A8) for direct payments and receipt printing.",
    type: "Fullstack",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=800&q=80",
    link: "",
    github: "",
    tech: ["Flutter", "Angular", "C#", "PostgreSQL"],
    company: "JN Moura",
  },
  {
    title: "Flow4Bot & Flow4Chat",
    description: "Customer service chatbot integrated with WhatsApp and Znuny/OTRS.",
    contribution: "Customized client flows, integrated with ITSM Znuny/OTRS, and developed new platform features.",
    type: "Backend/Web",
    image: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?auto=format&fit=crop&w=800&q=80",
    link: "",
    github: "",
    tech: ["PHP", "React", "MySQL"],
    company: "ServiceUP",
  },
  {
    title: "ChatBot ServiceUP",
    description: "Advanced customer service system integrated with Chatwoot, Typebot, WhatsApp, and Znuny/OTRS.",
    contribution: "Handled complex flow customizations, integrated with ITSM Znuny/OTRS, and developed new platform features.",
    type: "Backend",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
    link: "",
    github: "",
    tech: ["Python (Uvicorn)", "MySQL", "PostgreSQL", "Redis", "MinIO"],
    company: "ServiceUP",
  },
  {
    title: "Whistleblowing Channel",
    description: "Internal reporting and whistleblowing system.",
    contribution: "Assisted in tech stack migration and implemented a feature for dynamic chart creation, display, and export of reports.",
    type: "Fullstack",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    link: "",
    github: "",
    tech: ["Perl", "Node.js", "Next.js", "MariaDB"],
    company: "ServiceUP",
  },
  {
    title: "Reputational Analysis",
    description: "Client due diligence and reputational analysis system.",
    contribution: "Integrated multiple research sources and background check data into the unified platform.",
    type: "Fullstack",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
    link: "",
    github: "",
    tech: ["Node.js", "Next.js", "MongoDB", "AWS S3"],
    company: "ServiceUP",
  },
  {
    title: "ServiceUP Atendimento",
    description: "Mobile application connected to OTRS/Znuny for managing customer service tickets.",
    contribution: "End-to-end development of the mobile application for customer service management.",
    type: "Mobile App",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80",
    link: "",
    github: "",
    tech: ["React Native", "Expo"],
    company: "ServiceUP",
  },
  {
    title: "Mentoria Frutifique",
    description: "Landing page for Raquel Bugarim's mentorship program for therapeutic clinics.",
    contribution: "Complete end-to-end frontend development of the landing page.",
    type: "Landing Page",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    link: "https://raquelbugarim.vzanfelici.com.br/",
    github: "",
    tech: ["Next.js", "Tailwind CSS"],
    company: "Personal",
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-pink-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              onClick={() => setSelectedProject(project)}
              className="group relative rounded-2xl overflow-hidden glass hover:-translate-y-2 transition-all duration-300 cursor-pointer"
            >
              <div className="relative h-48 w-full overflow-hidden">
                <div className="absolute inset-0 bg-black/50 z-10 group-hover:bg-black/20 transition-colors duration-300"></div>
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 z-20 px-3 py-1 bg-black/60 backdrop-blur-md rounded-full text-xs font-medium text-white border border-white/10">
                  {project.type}
                </span>
              </div>
              <div className="p-6 relative z-20 bg-background/80 backdrop-blur-sm h-[200px] flex flex-col">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-white">{project.title}</h3>
                  <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded whitespace-nowrap ml-2">
                    {project.company}
                  </span>
                </div>
                <p className="text-gray-400 text-sm mb-4 line-clamp-3 flex-grow">{project.description}</p>
                
                <div className="flex items-center text-primary text-sm font-medium mt-auto opacity-80 group-hover:opacity-100 transition-opacity">
                  <PlusCircle className="w-4 h-4 mr-2" />
                  Click to see details
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl bg-gray-900 border border-white/10 rounded-2xl overflow-hidden shadow-2xl"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-black/50 text-white rounded-full hover:bg-primary hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative h-64 w-full">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="px-3 py-1 bg-primary text-white text-xs font-bold rounded-full">
                      {selectedProject.type}
                    </span>
                    <span className="px-3 py-1 bg-white/10 text-white text-xs font-bold rounded-full border border-white/10">
                      {selectedProject.company}
                    </span>
                  </div>
                  <h3 className="text-3xl font-bold text-white">{selectedProject.title}</h3>
                </div>
              </div>

              <div className="p-6 md:p-8">
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-white mb-2">Description</h4>
                  <p className="text-gray-300 leading-relaxed">{selectedProject.description}</p>
                </div>

                <div className="mb-8">
                  <h4 className="text-lg font-semibold text-primary mb-2">Key Contributions</h4>
                  <div className="p-4 bg-primary/5 border border-primary/20 rounded-xl">
                    <p className="text-gray-300 leading-relaxed">{selectedProject.contribution}</p>
                  </div>
                </div>

                <div className="mb-8">
                  <h4 className="text-lg font-semibold text-white mb-3">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((t, i) => (
                      <span key={i} className="px-3 py-1.5 text-sm text-gray-300 bg-white/5 border border-white/10 rounded-lg">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-4 pt-6 border-t border-white/10">
                  {selectedProject.link && (
                    <a
                      href={selectedProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 flex-1 py-3 px-4 bg-primary text-white font-medium rounded-xl hover:bg-primary/90 transition-colors"
                    >
                      <ExternalLink className="w-5 h-5" />
                      Live Demo
                    </a>
                  )}
                  {selectedProject.github && (
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 flex-1 py-3 px-4 bg-white/10 text-white font-medium rounded-xl hover:bg-white/20 transition-colors border border-white/10"
                    >
                      <FaGithub className="w-5 h-5" />
                      Source Code
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}