import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, Sparkles } from 'lucide-react';

export const personal = {
  fullName: "Chhitchhanut NANG",
  role: "Web Developer",
  welcome: "Welcome to my portfolio! I'm Chhitchhanut, a passionate web development student exploring modern full-stack technologies and building real-world projects.",
  about: "I'm a Web Development student at Passerelles Numériques Cambodia with hands-on experience in Node.js, React, and MySQL. I enjoy building responsive web applications and RESTful APIs, and I'm currently seeking a full-stack development internship to grow my skills in a real-world environment.",
  contact: {
    phone: "068254696",
    telegram: "068254696",
    email: "chhitchhanut.nang@student.passerellesnumeriques.org",
    linkedin: "https://linkedin.com/in/chhitchhanut-nang",
    github: "https://github.com/ChhitchhanutDev",
    location: "St. 371 Phum Tropeang Chhuk, Phnom Penh, CAMBODIA",
  },
  avatar: "/profile.png",
  infomation: {
    sex: "Female",
    nationality: "Khmer",
    dob: "February 21, 2005",
    maritalStatus: "Single"
  }
};

const Hero = () => {
  return (
    <section id="home" className="section-padding">
      <div className="mt-16 max-w-7xl mx-auto px-6  flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="flex-1 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-3 py-1 bg-brand-light dark:bg-brand/20 text-brand text-[10px] uppercase font-bold tracking-widest rounded-md mb-6">
              {personal.role}
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-text-main dark:text-slate-100 leading-[1.1] mb-6">
              Clean Code. <br />
              <span className="text-brand italic font-normal">Strong Systems.</span>
            </h1>
            <p className="text-lg text-text-muted dark:text-slate-400 mb-8 max-w-lg leading-relaxed">
              {personal.welcome}
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#projects"
                className="bg-brand text-white px-8 py-4 rounded-full font-bold shadow-xl shadow-brand/20 hover:bg-brand/90 hover:scale-105 transition-all flex items-center gap-2"
              >
                View Projects <ChevronRight size={18} />
              </a>
            </div>
          </motion.div>
        </div>

        <div className="flex-1 relative flex justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Avatar frame */}
            <div className="w-[300px] h-[400px] md:w-[400px] md:h-[500px] rounded-[100px] overflow-hidden border-4 border-white dark:border-slate-800 shadow-2xl relative z-10 bg-slate-100 dark:bg-slate-900">
              <img
                src={personal.avatar}
                alt={personal.fullName}
                className="w-full h-full"
              />
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 border-2 border-dashed border-brand/30 rounded-full animate-spin-slow" />
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-10 -left-10 glass-morphism p-6 rounded-2xl shadow-xl z-20 max-w-[180px]"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-brand/10 rounded-lg flex items-center justify-center">
                  <Sparkles className="text-brand" size={18} />
                </div>
                <span className="text-[10px] font-bold text-text-main dark:text-slate-100 leading-tight">Creativity driven by logic.</span>
              </div>
              <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-brand w-3/4 rounded-full" />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
