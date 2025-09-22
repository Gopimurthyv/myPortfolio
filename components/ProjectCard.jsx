"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Github, ExternalLink } from "lucide-react";

export default function ProjectCard({ project }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -5 }}
      className="p-6 rounded-xl shadow-lg bg-gray-800 border border-red-800 flex flex-col gap-4"
    >
      {/* Cover Image */}
      <div className="relative w-full h-40 rounded-lg overflow-hidden">
        <Image
          src={project.cover}
          alt={project.title}
          fill
          className="object-cover"
        />
      </div>

      {/* Title + Summary */}
      <div>
        <h2 className="text-xl font-bold text-white">{project.title}</h2>
        <p className="text-gray-400 text-sm mt-2">{project.summary}</p>
      </div>

      {/* Tech Stack */}
      <div className="flex flex-wrap gap-2 mt-2">
        {project.tech.map((t, index) => (
          <span
            key={index}
            className="px-2 py-1 text-xs border bg-green-300 rounded-lg text-gray-800 font-bold"
          >
            {t.name}
          </span>
        ))}
      </div>

      {/* Links */}
      <div className="flex justify-end gap-4 mt-auto">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white"
          >
            <Github className="w-5 h-5" />
          </a>
        )}
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white"
          >
            <ExternalLink className="w-5 h-5" />
          </a>
        )}
      </div>
    </motion.div>
  );
}
