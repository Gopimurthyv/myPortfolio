"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { profile } from "@/data/profile";

export default function ExperiencePage() {
  const containerRef = useRef(null);

  // Track scroll progress within the container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Animate vertical line height based on scroll progress
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section className="max-w-5xl mx-auto py-12 px-4" ref={containerRef}>
      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-bold mb-16 text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400"
      >
        My Experience
      </motion.h1>

      {/* Timeline */}
      <div className="relative">
        {/* Central vertical line */}
        <motion.div
          initial={{ height: 0 }}
          whileInView={{ height: "100%" }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
          className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gray-300 dark:bg-gray-700 origin-top"
        />
        <motion.div
          style={{ height: lineHeight }}
          className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-blue-500 origin-top rounded"
        />

        {profile.experience.map((exp, idx) => {
          const isLeft = idx % 2 === 0;

          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="relative w-full flex justify-center mb-12"
            >
              {/* Animated Dot */}
              <motion.span
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 300, damping: 20, delay: idx * 0.2 }}
                className="absolute left-1/2 transform -translate-x-1/2 top-4 w-5 h-5 rounded-full bg-blue-500 border-2 border-white dark:border-gray-900 shadow-lg z-10"
              />
              {/* Card container */}
              <div
                className={`relative w-5/12 ${
                  isLeft ? "mr-auto text-right" : "ml-auto text-left"
                }`}
              >

                {/* Card with hover 3D effect */}
                <motion.div
                  whileHover={{ scale: 1.05, rotateY: isLeft ? -5 : 5, rotateX: 2 }}
                  className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-800 cursor-pointer"
                >
                  <div className="flex justify-between mb-2">
                    <h2 className="text-lg font-semibold text-blue-600">{exp.role}</h2>
                    <span className="text-sm text-gray-500">{exp.from} – {exp.to}</span>
                  </div>
                  <h3 className="text-md font-medium text-gray-800 dark:text-gray-200 mb-3">{exp.company}</h3>
                  <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300">
                    {exp.bullets.map((bullet, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: isLeft ? 50 : -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                      >
                        {bullet}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
