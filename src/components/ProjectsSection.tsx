import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const projects = [
  {
    id: "PROJ_06",
    title: "Mr. Fixer",
    subtitle: "Service Marketplace Platform",
    role: "Scrum Master & Backend Developer",
    timeline: "Feb 2026 - Apr 2026",
    tech: ["React.js", "Node.js", "Express", "MySQL", "Jira"],
    description:
      "On-demand service marketplace connecting users with local service providers. Managed Agile workflow using Jira and developed backend APIs with Node.js and MySQL integration.",
    status: "COMPLETED",
    tag: "TEAM_EXEC",
    website: "https://mrfixer.chhitchhanut.site/",
    repository:
      "https://github.com/sokkeang168861-debug/VC1_Mr.Fixer.git",
    image: "/PROJ_06.png",
  },

  {
    id: "PROJ_05",
    title: "Task Management System",
    subtitle: "Project Efficiency Tool",
    role: "Project Manager & Frontend Developer",
    timeline: "Dec 2025 - Jan 2026",
    tech: ["HTML", "CSS", "JavaScript"],
    description:
      "Web-based task management system with CRUD features, filtering, and task tracking. Led team planning and contributed to frontend development.",
    status: "COMPLETED",
    tag: "TEAM_SYS",
    website: "https://b8taskmanagement.vercel.app/",
    repository: "https://github.com/Chhitchhanut/B8_task_management.git",
    image: "/PROJ_05.png",
  },

  {
    id: "PROJ_04",
    title: "Cleary Beauty Website",
    subtitle: "Responsive E-commerce UI",
    role: "Frontend Developer (Individual)",
    timeline: "Sep 2025 - Oct 2025",
    tech: ["HTML", "CSS", "SCSS"],
    description:
      "Responsive beauty product showcase website with clean UI design and SCSS architecture for maintainable styling.",
    status: "COMPLETED",
    tag: "INDIV_ENV",
    website:
      "https://create-website-project-by-chhanut.vercel.app/",
    repository:
      "https://github.com/Chhitchhanut/create-website-project.git",
    image: "/PROJ_04.png",
  },

  {
    id: "PROJ_03",
    title: "Internship Management System",
    subtitle: "Full-Stack CRUD Application",
    role: "Full-Stack Developer (Individual)",
    timeline: "Oct 2025 - Nov 2025",
    tech: ["Python", "SQLite", "HTML", "CSS"],
    description:
      "Full-stack system to manage interns and tasks using CRUD operations with database integration.",
    status: "COMPLETED",
    tag: "INDIV_ENV",
    repository:
      "https://github.com/Chhitchhanut/internship-management-system-project.git",
    image: "/PROJ_03.png",
  },

  {
    id: "PROJ_02",
    title: "Bakery Web Shop",
    subtitle: "E-commerce UI Project",
    role: "Frontend Developer (Team)",
    timeline: "10 days",
    tech: ["HTML", "CSS"],
    description:
      "Responsive bakery website focusing on product display and clean UI design in a team collaboration project.",
    status: "COMPLETED",
    tag: "TEAM_UI",
    website: "https://git-html-project.vercel.app/",
    repository:
      "https://github.com/HutSreypov/Git_HTML_Project.git",
    image: "/PROJ_02.png",
  },

  {
    id: "PROJ_01",
    title: "E-learning App UI",
    subtitle: "Mobile UI/UX Design",
    role: "UI/UX Designer (Team)",
    timeline: "May 2025 - Jun 2025",
    tech: ["Figma"],
    description:
      "Designed a modern and user-friendly mobile UI for an e-learning platform using Figma in a 3-member team.",
    status: "COMPLETED",
    tag: "TEAM_DESIGN",
    website:
      "https://www.figma.com/design/q015aK8WHMHrq0fw5oz1SJ/C2-Design-Project",
    image: "/PROJ_01.png",
  },
];

const ProjectCard = ({ project, index }: { project: any, index: number, key?: any }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[32px] overflow-hidden flex flex-col hover:shadow-2xl dark:hover:shadow-brand/5 transition-all duration-500"
    >
      <div className="p-4 bg-slate-50 dark:bg-slate-800 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-rose-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
        </div>
        <span className="font-mono text-[10px] text-text-muted font-bold uppercase tracking-widest">{project.tag}</span>
      </div>

      <div className="aspect-video bg-slate-900 relative overflow-hidden">
        {project.image ? (
          <img 
            src={project.image} 
            alt={project.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <>
            <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(circle_at_center,_white_1px,_transparent_1px)] bg-[size:16px_16px]" />
            <div className="absolute inset-0 flex items-center justify-center">
              <h3 className="text-white/10 font-bold text-6xl rotate-12 select-none">{project.id}</h3>
            </div>
          </>
        )}
      </div>

      <div className="p-8 flex-1 flex flex-col">
        <h4 className="text-2xl font-display font-bold text-text-main dark:text-slate-100 mb-1 group-hover:text-brand transition-colors">
          {project.title}
        </h4>
        <p className="text-sm font-medium text-text-muted/60 mb-4">{project.subtitle}</p>
        <p className="text-text-muted dark:text-slate-400 mb-6 text-sm flex-1">{project.description}</p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech.map((t: string) => (
            <span key={t} className="px-2 py-1 bg-slate-50 dark:bg-slate-800 text-[10px] font-mono text-text-muted rounded border border-slate-100 dark:border-slate-700 uppercase tracking-tighter">
              {t}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-2 gap-3">

          {/* Website Button */}
          <a href={project.website || "#"} target="_blank" rel="noopener noreferrer"
            className={`py-4 rounded-2xl flex items-center justify-center gap-2 font-bold text-sm transition-all border
              ${project.website
                ? "border-slate-200 dark:border-slate-800 text-text-main dark:text-slate-100 hover:bg-brand hover:border-brand hover:text-white"
                : "border-slate-100 dark:border-slate-800 bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed pointer-events-none"
              }
            `}
          > Website <ArrowRight size={16} />
          </a>

          {/* Repository Button */}
          <a
            href={project.repository || "#"} target="_blank" rel="noopener noreferrer"
            className={`py-4 rounded-2xl flex items-center justify-center gap-2 font-bold text-sm transition-all border
              ${project.repository
                ? "border-slate-200 dark:border-slate-800 text-text-main dark:text-slate-100 hover:bg-brand hover:border-brand hover:text-white"
                : "border-slate-100 dark:border-slate-800 bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed pointer-events-none"
              }
            `}
          > Repository <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </motion.div>
  );
};

const ProjectsSection = () => {
  return (
    <section id="projects" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-text-main dark:text-slate-100">Projects</h2>
          <p className="text-text-muted dark:text-slate-400 max-w-xl mx-auto">Deployed projects and active research.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
