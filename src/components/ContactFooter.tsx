import React from "react";
import { motion } from "framer-motion";
import { Mail, Linkedin, Github, Phone, Send } from "lucide-react";
import { personal } from "./Hero";

const socialLinks = [
  {
    label: "LinkedIn",
    href: personal.contact.linkedin,
    icon: Linkedin,
  },
  {
    label: "GitHub",
    href: personal.contact.github,
    icon: Github,
  },
];

const ContactFooter: React.FC = () => {
  return (
    <footer
      id="contact"
      className="bg-slate-900 text-white pt-28 pb-12 rounded-t-[60px] mt-28"
    >
      <div className="max-w-6xl mx-auto px-6">

        {/* CTA Section */}
        <div className="text-center mb-20">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-sm uppercase tracking-widest text-slate-400 mb-4"
          >
            Let’s connect
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold leading-tight"
          >
            Got a project?{" "}
            <span className="text-brand-light italic">Let’s talk.</span>
          </motion.h2>

          <p className="text-slate-400 max-w-xl mx-auto mt-6 text-base md:text-lg">
            I’m open to internship opportunities and real-world projects where I
            can contribute and grow.
          </p>

          <a
            href={`mailto:${personal.contact.email}`}
            className="inline-flex items-center gap-3 mt-10 bg-brand px-8 py-4 rounded-full font-semibold hover:scale-105 transition shadow-lg shadow-brand/20"
          >
            <Mail size={20} /> Email Me
          </a>

          {/* CONTACT INFO (TEXT ONLY) */}
          <div className="mt-8 text-slate-400 text-sm flex justify-center gap-20">
            <p className="flex items-center justify-center gap-2">
              <Phone size={16} />
              {personal.contact.phone}
            </p>

            <p className="flex items-center justify-center gap-2">
              <Send size={16} />
              Telegram: {personal.contact.telegram}
            </p>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-slate-800 pt-10 flex flex-col md:flex-row items-center justify-between gap-6">

          <p className="text-xs text-slate-500 tracking-widest uppercase">
            © {new Date().getFullYear()} {personal.fullName}
          </p>

          <div className="flex items-center gap-6">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-400 hover:text-white transition text-sm"
              >
                <link.icon size={18} />
                {link.label}
              </a>
            ))}
          </div>

        </div>
      </div>
    </footer>
  );
};

export default ContactFooter;