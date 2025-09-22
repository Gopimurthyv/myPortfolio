"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function SkillCard({ name, level, icon }) {
  return (
    <motion.div
      whileHover={{ rotateY: 10, rotateX: -10, scale: 1.05 }}
      transition={{ type: "spring", stiffness: 200, damping: 10 }}
      className="p-5 rounded-xl shadow-lg bg-white dark:bg-gray-900 transition flex flex-col items-center text-center"
    >
      {/* Skill Icon */}
      <motion.div
        whileHover={{ rotate: [0, 10, -10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="w-16 h-16 mb-4 relative"
      >
        <Image
          src={icon} // Pass an image path like "/icons/react.png"
          alt={name}
          fill
          className="object-contain drop-shadow-lg"
        />
      </motion.div>

      {/* Skill Name */}
      <h4 className="font-semibold text-gray-800 dark:text-gray-100 mb-2">
        {name}
      </h4>

      {/* Progress Bar */}
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${level}%` }}
          transition={{ duration: 0.8 }}
          className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500"
        />
      </div>

      {/* Percentage */}
      <p className="text-sm text-gray-500 mt-2">{level}%</p>
    </motion.div>
  );
}
