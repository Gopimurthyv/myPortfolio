"use client";

import React from "react";
import Head from "next/head";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import Image from "next/image";

export default function About() {
  return (
    <>
      <Head>
        <title>Gopi — Portfolio</title>
        <meta
          name="description"
          content="Portfolio of Gopi Murthy — Fullstack Developer and Tech Enthusiast"
        />
      </Head>

      <section className="min-h-screen px-6 md:px-12 py-16 max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-extrabold text-center mb-16"
        >
          <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
            About Me
          </span>
        </motion.h2>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center gap-6 md:gap-8 mb-10"
        >
          {/* Avatar */}
          <div className="relative w-28 h-28 md:w-40 md:h-40 rounded-full overflow-hidden shadow-lg ring-2 ring-purple-300/30 bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-lg md:text-xl">
            GM
          </div>

          {/* Intro */}
          <div className="text-center md:text-left">
            <h1 className="text-2xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-1">
              Gopi Murthy
            </h1>
            <p className="text-base md:text-lg text-blue-600 dark:text-blue-400 font-medium mb-3">
              FullStack Developer • Tech Enthusiast
            </p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="flex gap-3 justify-center md:justify-start"
            >
              <a
                href="/resume.pdf"
                download
                className="px-4 py-1.5 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold shadow hover:scale-105 transition text-sm md:text-base"
              >
                Download Resume
              </a>
              <a
                href="#contact"
                className="px-4 py-1.5 rounded-lg border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-semibold hover:bg-gray-100 dark:hover:bg-gray-800 transition text-sm md:text-base"
              >
                Contact Me
              </a>
            </motion.div>
          </div>
        </motion.div>


        {/* About Me Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-gray-700 dark:text-gray-300 text-lg md:text-xl leading-relaxed space-y-6"
        >
          <p>
            {profile.intro ||
              `Hi! I'm Gopi, a passionate developer specializing in creating
              modern, dynamic, and interactive UIs. I enjoy blending clean
              design with cutting-edge technology to craft smooth and engaging
              experiences.`}
          </p>

          <p>
            I am steadily building expertise in{" "}
            <span className="font-semibold text-blue-500">
              HTML, CSS, JavaScript, React, and Next.js
            </span>
            , while also exploring backend frameworks like{" "}
            <span className="font-semibold text-purple-500">
              Laravel and Spring Boot
            </span>
            . With experience in{" "}
            <span className="font-semibold text-blue-500">MySQL</span> and{" "}
            <span className="font-semibold text-blue-500">Supabase</span>, I can
            manage databases efficiently.
          </p>

          <p>
            I also use tools like{" "}
            <span className="font-semibold text-blue-500">
              GitHub, Postman, Jira, and Figma
            </span>{" "}
            to streamline development and collaboration. My drive for learning
            keeps me expanding my skills and tackling new challenges.
          </p>
        </motion.div>
      </section>
    </>
  );
}
