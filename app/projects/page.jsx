"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import ProjectCard from "@/components/ProjectCard";

export default function ProjectsPage() {
  return (
    <section className="max-w-6xl mx-auto py-12">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-bold mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400"
      >
        My Projects
      </motion.h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {profile.projects.map((project, index) => (
          <ProjectCard key={project.slug || index} project={project} />
        ))}
      </div>
    </section>
  );
}
