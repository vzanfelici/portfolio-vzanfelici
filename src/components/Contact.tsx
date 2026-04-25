"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Get In Touch</h2>
          <div className="w-20 h-1 bg-green-500 mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-6">
            Looking for new opportunities, collaborations, or just want to say hi? My inbox is always open.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 text-center">
          <motion.a
            href="mailto:viniciuszanfelici@hotmail.com"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass p-8 rounded-2xl flex flex-col items-center hover:-translate-y-2 transition-transform duration-300"
          >
            <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mb-4 text-primary">
              <Mail className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Email</h3>
            <p className="text-gray-400 text-sm">viniciuszanfelici@hotmail.com</p>
          </motion.a>

          <motion.a
            href="tel:+5519998318513"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass p-8 rounded-2xl flex flex-col items-center hover:-translate-y-2 transition-transform duration-300"
          >
            <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mb-4 text-accent">
              <Phone className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Phone</h3>
            <p className="text-gray-400 text-sm">+55 (19) 99831-8513</p>
          </motion.a>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="glass p-8 rounded-2xl flex flex-col items-center hover:-translate-y-2 transition-transform duration-300"
          >
            <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mb-4 text-pink-500">
              <MapPin className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Location</h3>
            <p className="text-gray-400 text-sm">Brazil</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}