import React, { useRef, useState } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export default function ResumePreview({ profile }) {
  const [open, setOpen] = useState(false);
  const resumeRef = useRef(null);

  const downloadPDF = async () => {
    if (!resumeRef.current) return;

    const el = resumeRef.current;
    const canvas = await html2canvas(el, { scale: 2, useCORS: true });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({ unit: 'px', format: [canvas.width, canvas.height] });
    pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
    pdf.save(`${profile.name.replace(/\s+/g, '_')}_Resume.pdf`);
  };

  const categories = Object.keys(profile.skills[0]);
  return (
    <div>
      <div className='inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl shadow-lg hover:scale-105 transition'>
        <button onClick={() => setOpen(true)} className="rounded-md">
          Preview Resume
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-6 modal-backdrop">
          <div className="bg-white rounded-lg shadow-lg max-w-3xl w-full overflow-auto p-6">
            <div ref={resumeRef} className="prose max-w-none">
              <header className="flex items-start gap-6">
                <div>
                  <h1 className="text-2xl font-bold">{profile.name}</h1>
                  <p className="text-sm text-gray-600">{profile.title}</p>
                  <p className="mt-2 text-sm">{profile.contact.email} • {profile.contact.location}</p>
                </div>
              </header>

              <section className="mt-4">
                <h3 className="font-semibold">Summary</h3>
                <p>{profile.summary}</p>
              </section>

              <section className="mt-4">
                <h3 className="font-semibold">Experience</h3>
                {profile.experience.map((e) => (
                  <div key={e.company} className="mt-2">
                    <strong>{e.role}</strong> — {e.company}
                    <div className="text-xs text-gray-500">{e.from} — {e.to}</div>
                    <ul className="list-disc ml-5 mt-1">
                      {e.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </section>

              <section className="mt-4">
                <h3 className="font-semibold">Education</h3>
                {profile.education.map((ed) => (
                  <div key={ed.school} className="mt-2">
                    <strong>{ed.degree}</strong> — {ed.school}
                    <div className="text-xs text-gray-500">{ed.from} — {ed.to}</div>
                    <div className="text-sm">{ed.details}</div>
                  </div>
                ))}
              </section>

              <section className="mt-4">
                <h3 className="font-semibold">Skills</h3>
                <div className="flex flex-wrap gap-2 mt-2">
                  {categories.map((category, idx) => (
                      <div key={idx}>
                        {/* Skills Grid */}
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
                          <span className='font-bold'>{category} : </span>
                          {profile.skills[0][category].map((skill, i) => (
                            <span>{skill.name}</span>
                          ))}
                        </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <div className="flex gap-2 mt-4">
              <button onClick={downloadPDF} className="px-4 py-2 bg-accent text-white rounded-md">
                Download PDF
              </button>
              <button onClick={() => setOpen(false)} className="px-4 py-2 border rounded-md">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}