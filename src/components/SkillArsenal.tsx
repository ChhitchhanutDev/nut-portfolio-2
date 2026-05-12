import React from 'react';
import { motion } from 'motion/react';
import { Globe, Terminal, Database, Github, Layout, Cpu } from 'lucide-react';

const skills = {
  backend: [
    { name: "Node.js", level: 85 },
    { name: "OOP Typescript", level: 80 },
    { name: "Python", level: 75 },
    { name: "PHP", level: 65 },
    { name: "Laravel", level: 65 },
  ],
  frontend: [
    { name: "JavaScript", level: 85 },
    { name: "React.js", level: 75 },
    { name: "Tailwind", level: 80 },
    { name: "SASS", level: 60 },
    { name: "HTML/CSS", level: 95 },
  ],
  database: [
    { name: "MySQL", level: 90 },
    { name: "MongoDB", level: 70 },
    { name: "Firebase", level: 70 },
    { name: "SQLite", level: 90 },
  ],
  tools: [
    { name: "Github", icon: Github },
    { name: "Jira", icon: Layout },
    { name: "Postman", icon: Terminal },
    { name: "Vercel", icon: Globe },
    { name: "AWS", icon: Cpu },
  ],
};

const SkillCategory = ({ title, skillsInfo, icon: Icon }: { title: string, skillsInfo: any[], icon: any, key?: any }) => (
  <div className="bg-white dark:bg-slate-900 p-10 rounded-[48px] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-500">
    <div className="flex items-center gap-4 mb-8">
      <div className="w-12 h-12 bg-brand/10 rounded-2xl flex items-center justify-center text-brand">
        <Icon size={24} />
      </div>
      <h3 className="text-xl font-display font-bold text-text-main dark:text-slate-100">{title}</h3>
    </div>
    <div className="space-y-6">
      {skillsInfo.map((skill) => (
        <div key={skill.name}>
          <div className="flex justify-between text-sm mb-2">
            <span className="font-bold text-text-main dark:text-slate-300">{skill.name}</span>
            <span className="font-mono text-brand font-bold">{skill.level}%</span>
          </div>
          <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${skill.level}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="h-full bg-brand rounded-full"
            />
          </div>
        </div>
      ))}
    </div>
  </div>
);

const Toolbar = () => (
  <div className="bg-white dark:bg-slate-900 p-10 rounded-[48px] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-500 mt-12 grid grid-cols-2 md:grid-cols-5 gap-8">
    {skills.tools.map((tool) => (
      <div key={tool.name} className="flex flex-col items-center gap-3 group">
        <div className="w-16 h-16 rounded-3xl bg-white dark:bg-slate-800 shadow-sm flex items-center justify-center text-text-muted dark:text-slate-600 group-hover:text-brand transition-all duration-300 group-hover:shadow-md">
          <tool.icon size={28} />
        </div>
        <span className="text-[10px] font-bold uppercase tracking-widest text-text-muted group-hover:text-text-main dark:group-hover:text-slate-100 transition-colors">{tool.name}</span>
      </div>
    ))}
  </div>
);

const skillCategories = [
  { title: "Frontend", data: skills.frontend, icon: Globe },
  { title: "Backend", data: skills.backend, icon: Terminal },
  { title: "Database", data: skills.database, icon: Database },
];

const SkillArsenal = () => {
  return (
    <section id="skills" className="section-padding bg-slate-100/80 dark:bg-slate-900/20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-text-main dark:text-slate-100">Technical Skills</h2>
          <p className="text-text-muted dark:text-slate-400 max-w-xl mx-auto">The tools and languages I use to build the web. Constantly evolving and learning new technologies to stay at the cutting edge.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillCategories.map((category) => (
            <SkillCategory 
              key={category.title}
              title={category.title} 
              skillsInfo={category.data} 
              icon={category.icon} 
            />
          ))}
        </div>

        <Toolbar />
      </div>
    </section>
  );
};

export default SkillArsenal;
