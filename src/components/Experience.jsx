import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Code2, Award, Rocket, CheckCircle2, Calendar } from 'lucide-react';

const experiences = [
  {
    period: '2024 - Present',
    role: 'Full Stack Java & Web Developer',
    organization: 'Self-Directed & Project Engineering',
    type: 'Core Competency',
    icon: Code2,
    color: '#06B6D4',
    bullets: [
      'Built practical depth in Java development, Spring Boot services, REST API design, and JPA ORM database integrations.',
      'Engineered modern front-end SPAs using React.js, JavaScript (ES6+), Tailwind CSS, and Framer Motion.',
      'Designed and deployed full-stack clones and financial analytical platforms including Amazon Clone, WealthTrack, and Crypto Pulse.',
    ],
  },
  {
    period: '2024 - 2025',
    role: 'Full Stack Project Development',
    organization: 'Academic & Personal Portfolio Projects',
    type: 'Hands-on Projects',
    icon: Briefcase,
    color: '#3B82F6',
    bullets: [
      'Architected Course Registration System enabling secure student login, enrollment validation, and admin management.',
      'Developed Real-Time Crypto Market Pulse with Vite and React for live analytics visualization.',
      'Built machine learning fake news detector utilizing NLP text tokenization and classification models in Python.',
    ],
  },
  {
    period: '2023 - Present',
    role: 'Hackathons & Technical Challenges',
    organization: 'Competitive Programming & Events',
    type: 'Problem Solving',
    icon: Award,
    color: '#8B5CF6',
    bullets: [
      'Participated in software engineering hackathons and algorithmic coding challenges to solve real-world problems.',
      'Collaborated on rapid prototyping, team Git workflows, and front-end interface engineering under tight deadlines.',
      'Engineered clean REST APIs and database schema designs for full-stack hackathon prototypes.',
    ],
  },
  {
    period: 'Starting 2026',
    role: 'Software Engineer / Full Stack Developer',
    organization: 'Open to Work',
    type: 'Future Goal',
    icon: Rocket,
    color: '#10B981',
    bullets: [
      'Seeking full-time Software Engineer, Java Full Stack, Spring Boot, or React Developer positions.',
      'Ready to bring solid technical skills, problem-solving mindset, and software craftsmanship to top technology companies.',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 bg-[#0B0F19]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <h2 className="text-[#06B6D4] font-mono text-sm font-semibold uppercase">
            // CAREER ROADMAP
          </h2>
          <h3 className="text-3xl sm:text-5xl font-extrabold text-white">
            Professional <span className="bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] bg-clip-text text-transparent">Experience</span> & Journey
          </h3>
          <p className="text-[#94A3B8] text-base sm:text-lg">
            A timeline of continuous learning, real-world project engineering, competitive coding, and professional readiness.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Glowing Connector Line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#3B82F6] via-[#06B6D4] to-emerald-500 opacity-30 transform -translate-x-1/2" />

          <div className="space-y-12">
            {experiences.map((exp, idx) => {
              const IconComponent = exp.icon;
              const isEven = idx % 2 === 0;

              return (
                <motion.div
                  key={exp.role}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Center Node Icon */}
                  <div className="absolute left-4 sm:left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
                    <div 
                      className="w-10 h-10 rounded-lg bg-[#0B0F19] border-2 flex items-center justify-center shadow-lg"
                      style={{ borderColor: exp.color, color: exp.color }}
                    >
                      <IconComponent className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Card Content Wrapper */}
                  <div className={`w-full sm:w-[calc(50%-2.5rem)] pl-12 sm:pl-0 ${isEven ? 'sm:text-right' : 'sm:text-left'}`}>
                    <div className="glass-card rounded-lg p-6 sm:p-8 border border-white/10 hover:border-[#06B6D4]/50 transition-all duration-300 group">
                      
                      {/* Top Header info */}
                      <div className={`flex flex-wrap items-center gap-2 mb-3 ${isEven ? 'sm:justify-end' : 'sm:justify-start'}`}>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono font-semibold text-[#06B6D4]">
                          <Calendar className="w-3.5 h-3.5" />
                          {exp.period}
                        </span>
                        <span className="px-2.5 py-1 rounded-full bg-[#3B82F6]/10 border border-[#3B82F6]/30 text-xs font-mono text-[#3B82F6]">
                          {exp.type}
                        </span>
                      </div>

                      <h4 className="text-xl font-bold text-white group-hover:text-[#06B6D4] transition-colors">
                        {exp.role}
                      </h4>
                      <h5 className="text-sm font-medium text-[#94A3B8] mb-4">
                        {exp.organization}
                      </h5>

                      <ul className="space-y-2 text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                        {exp.bullets.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#06B6D4] shrink-0 mt-0.5" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
