"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import SkillCard from "@/components/SkillCard";

export default function SkillsPage() {
  const categories = Object.keys(profile.skills[0]);
  return (
    <section className="max-w-4xl mx-auto py-12">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-bold mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400"
      >
        My Skills
      </motion.h1>

      {categories.map((category, idx) => (
        <div key={idx} className="mb-10 shadow border border-gray-800 p-4">
          {/* Category Title */}
          <h2 className="text-2xl font-semibold text-blue-500 mb-6 capitalize">
            {category}
          </h2>

          {/* Skills Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {profile.skills[0][category].map((skill, i) => (
              <SkillCard key={i} name={skill.name} level={skill.level} icon={skill.icon} />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
