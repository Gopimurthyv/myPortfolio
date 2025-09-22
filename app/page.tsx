"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import About from "../components/About";
import Contact from "../components/Contact";

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative flex items-center justify-center min-h-screen px-6 md:px-16 bg-white overflow-hidden">
        {/* Subtle gradient blobs */}
        <motion.div
          animate={{ x: [0, 20, -20, 0], y: [0, 10, -10, 0] }}
          transition={{ repeat: Infinity, duration: 10 }}
          className="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full blur-3xl opacity-30"
        />
        <motion.div
          animate={{ x: [0, -20, 20, 0], y: [0, -15, 15, 0] }}
          transition={{ repeat: Infinity, duration: 12 }}
          className="absolute bottom-20 right-10 w-96 h-96 bg-blue-300 rounded-full blur-3xl opacity-30"
        />

        {/* Content Grid */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 items-center gap-12 max-w-7xl w-full">
          {/* Left Content */}
          <div className="text-left">
            <motion.h1
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight text-gray-900"
            >
              Hi, I’m{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-blue-500">
                Gopi Murthy
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-lg md:text-xl text-gray-700 mb-10 max-w-lg"
            >
              A creative{" "}
              <span className="text-blue-600 font-semibold">
                Web Developer
              </span>{" "}
              {/* &{" "}
              <span className="text-purple-600 font-semibold">
                
              </span>{" "} */}
              passionate about crafting dynamic and engaging user experiences.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex gap-6"
            >
              <Link
                href="#about" // 👈 use an anchor for smooth scroll
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 hover:scale-105 transition text-white font-semibold shadow-md"
              >
                About Me
              </Link>
              <Link
                href="/resume"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 hover:scale-105 transition text-white font-semibold shadow-md"
              >
                View Resume
              </Link>
            </motion.div>
          </div>

          {/* Right Side Full Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1 }}
            className="flex justify-center relative"
          >
            {/* Glow effects behind image */}
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="absolute inset-0 w-80 h-80 rounded-full bg-gradient-to-r from-purple-500 via-pink-400 to-blue-500 blur-3xl opacity-40"
            />
            {/* Profile image */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 5 }}
              className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden shadow-2xl border-4 border-purple-400/50"
            >
              <Image
                src="/img1.jpeg"
                alt="Gopi Murthy"
                fill
                className="object-cover"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="min-h-screen flex items-center justify-center px-6 md:px-16 bg-gray-50"
      >
        <About />
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="min-h-screen flex items-center justify-center px-6 md:px-16 bg-gray-50"
      >
        <Contact />
      </section>
    </>
  );
}
