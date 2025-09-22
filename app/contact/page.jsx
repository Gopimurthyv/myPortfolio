'use client';

import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import ContactForm from "../../components/Contact";

export default function ContactPage() {
  return (
    <section className="max-w-3xl mx-auto py-12">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-bold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400"
      >
        Contact Me
      </motion.h1>

      <ContactForm />

      {/* Social Links */}
      <div className="mt-8 text-center">
        <p className="text-gray-400 mb-4">Or connect with me on</p>
        <div className="flex justify-center gap-6">
          <a
            href="https://github.com/gopimurthyv"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition"
          >
            <Github className="w-6 h-6" />
          </a>
          <a
            href="https://linkedin.com/in/gopimurthyv"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition"
          >
            <Linkedin className="w-6 h-6" />
          </a>
          <a
            href="mailto:gopimurthy3002@email.com"
            className="text-gray-400 hover:text-white transition"
          >
            <Mail className="w-6 h-6" />
          </a>
        </div>
      </div>
    </section>
  );
}
