import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Code2, Gamepad2, Dumbbell, Plane, Music, Camera } from 'lucide-react';
import { personal } from './Hero';

const interests = [
  { label: "Coding Projects", icon: Code2 },
  { label: "Strategy Games", icon: Gamepad2 },
  { label: "Healthy Lifestyle", icon: Dumbbell },
  { label: "Exploring Places", icon: Plane },
  { label: "Music & Podcasts", icon: Music },
  { label: "Photography", icon: Camera },
];

const infoItems = [
  { label: "Born", value: personal.infomation.dob },
  { label: "Nationality", value: personal.infomation.nationality },
  { label: "Languages", value: "Khmer (Native), English (B2)" },
  { label: "Status", value: personal.infomation.maritalStatus },
];

const AboutSection = () => {
  return (
    <section id="about" className="section-padding bg-slate-100/80 dark:bg-slate-900/20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-16 items-start">
          <div className="md:w-1/2">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-8 text-text-main dark:text-slate-100 relative">
              About Me
              <div className="absolute -left-8 top-1/2 -translate-y-1/2 w-4 h-1 px-1 bg-brand" />
            </h2>
            <div className="space-y-6 text-text-muted dark:text-slate-400 text-lg leading-relaxed">
              <p>
                {personal.about}
              </p>

              <div className="pt-6">
                <div className="bg-brand/5 dark:bg-brand/10 border border-brand/10 dark:border-brand/20 p-5 rounded-2xl flex items-center gap-4">
                  <div className="w-10 h-10 bg-brand rounded-full flex items-center justify-center text-white shrink-0">
                    <Sparkles size={20} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-text-main dark:text-slate-100 uppercase tracking-tight">Key Achievement</h4>
                    <p className="text-sm text-text-muted dark:text-slate-400">Scored 100/100 in MySQL Certification (PNC, 2026)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="md:w-1/2 grid grid-cols-2 gap-4">
            {interests.map((interest) => (
              <motion.div
                key={interest.label}
                whileHover={{ y: -5 }}
                className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col items-center justify-center text-center gap-3"
              >
                <div className="w-12 h-12 rounded-2xl bg-brand/5 dark:bg-brand/10 flex items-center justify-center text-brand">
                  <interest.icon size={24} />
                </div>
                <span className="text-xs font-bold text-text-muted dark:text-slate-400 uppercase tracking-wide">{interest.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
