import React from 'react';
import { Mail } from 'lucide-react';

const references = [
  { name: "Rady Y", title: "PNC WEP Coordinator", email: "rady.y@passerellesnumeriques.org" },
  { name: "Mengheang Pho", title: "PNC IT Trainer", email: "mengheang.pho@passerellesnumeriques.org" },
  { name: "Sokhom Hean", title: "PNC English & PL Coordinator", email: "sokhom.hean@passerellesnumeriques.org" }
];

const References = () => {
  return (
    <section className="section-padding bg-slate-50/50 dark:bg-slate-900/20">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-display font-bold mb-12 text-text-main dark:text-slate-100 border-l-4 border-brand pl-6">References</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {references.map((ref) => (
            <div key={ref.name} className="bg-white dark:bg-slate-900 p-8 rounded-[32px] border border-slate-100 dark:border-slate-800 shadow-sm">
              <h4 className="text-lg font-display font-bold text-text-main dark:text-slate-100 mb-1">{ref.name}</h4>
              <p className="text-xs font-bold text-brand uppercase tracking-tighter mb-4">{ref.title}</p>
              <a href={`mailto:${ref.email}`} className="text-sm text-text-muted dark:text-slate-400 hover:text-brand transition-colors flex items-center gap-2">
                <Mail size={14} /> {ref.email}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default References;
