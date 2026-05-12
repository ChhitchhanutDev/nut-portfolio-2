import React from 'react';
import { motion } from 'motion/react';

const education = [
  {
    period: "2025 - PRESENT",
    institution: "Passerelles Numériques Cambodia (PNC)",
    degree: "Associate Degree in Web Development",
    description: "Focused on modern full-stack development and industry standard practices."
  },
  {
    period: "2022 - 2024",
    institution: "Anlong Vil High School",
    degree: "Baccalaureate II (BACII), Grade 12",
    description: "High school graduation with a focus on core academic subjects."
  }
];

const EducationTimeline = () => {
  return (
    <section id="education" className="section-padding">
      <div className="max-w-5xl mx-auto relative">
        <div className="mb-20 text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-text-main dark:text-slate-100">Education</h2>
          <p className="text-text-muted dark:text-slate-400 max-w-xl mx-auto">Lifelong learner passionate about personal and professional growth.</p>
        </div>

        {/* Timeline Line */}
        <div className="absolute left-1/2 top-48 bottom-0 w-px bg-slate-100 dark:bg-slate-800 hidden md:block" />

        <div className="space-y-16">
          {education.map((item) => (
            <motion.div
              key={item.institution}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex flex-col md:flex-row items-center gap-12"
            >
              {/* Left Content */}
              <div className="flex-1 text-center md:text-right">
                <div className="flex flex-col items-center md:items-end">
                  <span className="text-brand font-mono font-bold mb-2 tracking-tighter text-sm">
                    {item.period}
                  </span>

                  <h3 className="text-2xl font-display font-bold text-text-main dark:text-slate-100 mb-2">
                    {item.degree}
                  </h3>

                  <p className="text-text-muted dark:text-slate-400 font-medium">
                    {item.institution}
                  </p>
                </div>
              </div>

              {/* Timeline Dot */}
              <div className="relative z-10">
                <div className="w-6 h-6 rounded-full bg-brand-light dark:bg-brand/30 flex items-center justify-center p-1.5 shadow-lg shadow-brand/10 border-4 border-white dark:border-slate-950">
                  <div className="w-full h-full rounded-full bg-brand" />
                </div>
              </div>

              {/* Right Content */}
              <div className="flex-1">
                <div className="md:px-8 py-10 bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 rounded-[32px] text-center md:text-left">
                  <p className="text-text-muted dark:text-slate-400 text-sm">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationTimeline;
