"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import { FileDown } from "lucide-react";
import ResumePreview from "../../components/ResumePreview";
import { div, li } from "framer-motion/client";

export default function ResumePage() {
  const categories = Object.keys(profile.skills[0]);
  return (
    <>
    <section className="max-w-4xl mx-auto py-2">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-bold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400"
      >
        My Resume
      </motion.h1>

      {/* Resume Preview */}
      <div className="bg-white shadow-xl rounded-2xl p-8 space-y-6">
        {/* Name & Role */}
        <div className="text-left">
          <h2 className="text-3xl font-bold text-gray-800">{profile.name}</h2>
          <p className="text-sm text-gray-600">{profile.title}</p>
          <p className="mt-2 text-sm text-gray-800">Address : {profile.contact.location} | Phone : {profile.contact.phone}</p>
          <p className="mt-2 text-sm text-gray-800">Email : <a href={profile.contact.email}>{profile.contact.email}</a> | Github : <a href={profile.contact.github}>{profile.contact.github}</a> | LinkedIn : <a href={profile.contact.linkedin}>{profile.contact.linkedin}</a></p>
        </div>

        {/* Summary */}
        <div>
          <h2 className="font-bold text-xl text-gray-800">Summary</h2>
        </div>
          {/* Education */}
          <div>
            <h3 className="text-xl font-semibold mb-2 text-gray-800">
              Education
            </h3>
            <ul className="space-y-2">
              {profile.education.map((edu, index) => (
                <li key={index} className="px-6">
                  <p className="flex justify-between text-gray-800"><span className="font-semibold">{edu.degree}</span> <span className="">({edu.from} - {edu.to})</span></p>
                  <p className="px-3"><span className="text-gray-600">{edu.school}</span></p>
                  <p className="px-3"><span className="text-gray-600">{edu.details}</span></p>
                </li>
              ))}
            </ul>
          </div>

          {/* Skill */}
          <div>
            <h3 className="text-xl font-semibold mb-2 text-gray-800">Skills</h3>
            <ul className="space-y-2">
              {categories.map((category, index) => (
                <li key={index} className="px-6 text-gray-700">
                  <div>
                    <strong className="capitalize">{category} - </strong>
                    {profile.skills[0][category].map( (skill, index) => (
                      <span key={index} className="ml-2">{skill.name} ,</span>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Experience */}
          <div>
            <h3 className="text-xl font-semibold mb-2 text-gray-800">Experience</h3>
            <ul className="space-y-2">
              {profile.experience.map((exp, index) => (
                <li key={index} className="px-6 text-gray-700">
                  <p className="flex justify-between"><span><strong>{exp.role}</strong> at{" "}
                  {exp.company} {' '}<em className="text-gray-600">({exp.location})</em></span> <span>({exp.from} - {exp.to})</span></p>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Projects */}
          <div>
            <h3 className="text-xl font-semibold mb-2 text-gray-800">Projects</h3>
            <ul className="space-y-2 ">
              {profile.projects.map((project, index) => (
                <li key={index} className="px-6 text-gray-700">
                  <p className=""><span><strong>{project.title}</strong> - </span> <span>{project.summary}</span></p>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Achievements */}
          <div>
            <h3 className="text-xl font-semibold mb-2 text-gray-800">Achievements</h3>
            <p className="px-6 text-gray-600">Finalist of <strong>Smart India Hackathon,2022</strong></p>
          </div>

        </div>

      {/* Download Button */}
      <div className="text-center mt-6">
        <a
          href="/Gopi-Resume-2025-WebDeveloper-Fresher.pdf"
          download
          className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl shadow-lg hover:scale-105 transition"
        >
          <FileDown className="w-5 h-5" />
          Download Resume
        </a>
      </div>

    </section>
    </>
  );
}