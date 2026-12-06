import React, { useEffect, useRef } from 'react';
import { Award, GraduationCap, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATIONS, EDUCATION } from '../data/portfolioData';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const Services: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.credential-card', { y: 28, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.65, stagger: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 78%', toggleActions: 'play none none reverse' },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="credentials" ref={sectionRef} className="relative w-full text-gray-100 py-24 px-5 md:px-12 lg:px-20 border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-14">
          <span className="text-[#ff5368] font-bold uppercase text-xs md:text-sm tracking-[0.24em]">Education · Certifications · Achievements</span>
          <h2 className="mt-3 text-4xl md:text-6xl font-black tracking-tight uppercase text-white">EDUCATION & AWARDS.</h2>
          <div className="w-16 h-1 bg-[#ff334b] rounded-full mx-auto mt-4" />
          <p className="mt-5 text-gray-400 max-w-2xl mx-auto">Academic qualifications, completed learning programmes and documented awards.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <article className="credential-card glass glass-panel-card rounded-3xl p-7 md:p-8">
            <div className="w-12 h-12 rounded-2xl glass-chip flex items-center justify-center text-red-300 mb-6"><GraduationCap size={25}/></div>
            <span className="text-xs uppercase tracking-[.18em] text-red-300 font-bold">Education</span>
            <h3 className="text-xl md:text-2xl font-black text-white mt-3 leading-snug">{EDUCATION.degree}</h3>
            <p className="text-gray-300 mt-4 font-semibold">{EDUCATION.institution}</p>
            <p className="text-gray-500 text-sm mt-1">{EDUCATION.location}</p>
          </article>
          {CERTIFICATIONS.map((item) => (
            <article key={item.id} className="credential-card glass glass-panel-card rounded-3xl p-7 md:p-8">
              <div className="w-12 h-12 rounded-2xl glass-chip flex items-center justify-center text-red-300 mb-6"><Award size={24}/></div>
              <span className="text-xs uppercase tracking-[.18em] text-red-300 font-bold">{item.type}</span>
              <h3 className="text-xl md:text-2xl font-black text-white mt-3 leading-snug">{item.title}</h3>
              <p className="text-gray-300 mt-4 font-semibold">{item.issuer}</p>
              <div className="mt-4 text-xs text-gray-500">{item.date}</div>
            </article>
          ))}
          {ACHIEVEMENTS.map((item) => (
            <article key={item.id} className="credential-card glass glass-panel-card rounded-3xl p-7 md:p-8">
              <div className="w-12 h-12 rounded-2xl glass-chip flex items-center justify-center text-red-300 mb-6"><Trophy size={24}/></div>
              <span className="text-xs uppercase tracking-[.18em] text-red-300 font-bold">Achievement</span>
              <h3 className="text-xl md:text-2xl font-black text-white mt-3 leading-snug">{item.title}</h3>
              <p className="text-gray-300 mt-4 font-semibold">{item.event}</p>
              <p className="text-gray-500 text-sm mt-2">{item.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
