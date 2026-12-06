import React from 'react';
import { TECH_GROUPS } from '../data/portfolioData';

/** A compact, grouped view of the technologies documented in the profile README and project repositories. */
export const SoftwareStrip: React.FC = () => (
  <div className="relative w-full max-w-7xl mt-20 z-10 flex flex-col items-center">
    <span className="relative text-[#a31515] font-bold uppercase text-sm md:text-base tracking-[0.2em] mb-3">
      Core Technology Areas
    </span>
    <h3 className="relative text-4xl md:text-6xl font-black tracking-tight uppercase text-white mb-10">
      MY TECH STACK.
    </h3>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full">
      {TECH_GROUPS.map((group) => (
        <article key={group.title} className="glass glass-grid-card rounded-2xl p-5 md:p-6">
          <h4 className="text-sm md:text-base font-bold uppercase tracking-wider text-red-300 mb-3">{group.title}</h4>
          <p className="text-sm md:text-base leading-relaxed text-gray-300">{group.items.join(' · ')}</p>
        </article>
      ))}
    </div>
  </div>
);
