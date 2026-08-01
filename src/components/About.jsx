import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Cpu, Database, Server, Smartphone, CheckCircle2, Award, GraduationCap, Briefcase, Rocket } from 'lucide-react';

const highlights = [
  {
    title: 'Problem Solving',
    desc: 'Strong algorithmic mindset focused on optimizing data processing and architectural bottlenecks.',
    icon: Cpu,
  },
  {
    title: 'Clean Code',
    desc: 'Writing modular, self-documenting, and maintainable software following SOLID principles.',
    icon: Code2,
  },
  {
    title: 'REST APIs',
    desc: 'Designing robust, secure, and well-documented microservice endpoints using Spring Boot & Node.',
    icon: Server,
  },
  {
    title: 'Responsive Design',
    desc: 'Crafting pixel-perfect, accessible, and high-performance user interfaces across all screen sizes.',
    icon: Smartphone,
  },
  {
    title: 'Backend Development',
    desc: 'Building reliable backend services with SQL and NoSQL persistence layers (MySQL, MongoDB).',
    icon: Database,
  },
];

const stats = [
  { label: 'Featured Projects', value: '6+', icon: Rocket, color: 'from-[#3B82F6] to-blue-600' },
  { label: 'Core Technologies', value: '8+', icon: Award, color: 'from-[#06B6D4] to-teal-500' },
  { label: 'Computer Science B.E.', value: '2026', icon: GraduationCap, color: 'from-purple-500 to-indigo-600' },
  { label: 'Career Status', value: 'Open to Work', icon: Briefcase, color: 'from-emerald-400 to-teal-600' },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 bg-[#0B0F19]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <h2 className="text-[#06B6D4] font-mono text-sm font-semibold uppercase">
            // ABOUT ME
          </h2>
          <h3 className="text-3xl sm:text-5xl font-extrabold text-white">
            Engineered for <span className="bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] bg-clip-text text-transparent">Performance & Scale</span>
          </h3>
          <p className="text-[#94A3B8] text-base sm:text-lg leading-relaxed">
            Passionate full-stack developer committed to crafting elegant software solutions that bridge complex backend logic with seamless user interfaces.
          </p>
        </div>

        {/* Narrative & Overview Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 items-stretch">
          
          {/* Main Story Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 glass-card rounded-lg p-8 sm:p-10 border border-white/10 flex flex-col justify-between space-y-6 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#3B82F6]/10 rounded-full blur-3xl -z-10" />

            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[#3B82F6]/10 border border-[#3B82F6]/30 text-[#3B82F6] text-xs font-mono font-semibold">
                Software Engineering Philosophy
              </div>
              <h4 className="text-2xl font-bold text-white">
                Building robust applications with modern technology stacks.
              </h4>
              <p className="text-[#94A3B8] leading-relaxed text-base">
                I am a Computer Science Engineering candidate (Graduating 2026) with deep practical experience in building full-stack applications. My core expertise lies in <strong className="text-white">Java, Spring Boot, React, JavaScript, Node.js, and relational/NoSQL databases</strong>.
              </p>
              <p className="text-[#94A3B8] leading-relaxed text-base">
                Whether implementing RESTful APIs, engineering real-time data visualizers, or designing clean component-driven UIs, I focus on system reliability, clean code standards, and delivering intuitive digital products.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 border-t border-white/10">
              {['Object-Oriented Design', 'Microservices', 'REST Architectures', 'UI/UX Design', 'Database Modeling', 'State Management'].map((item) => (
                <div key={item} className="flex items-center gap-2 text-xs font-medium text-white/90">
                  <CheckCircle2 className="w-4 h-4 text-[#06B6D4] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Quick Stats Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {stats.map((stat, idx) => {
              const IconComp = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="glass-card rounded-lg p-6 border border-white/10 flex flex-col justify-between hover:border-[#06B6D4]/40 transition-all duration-300 group"
                >
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-tr ${stat.color} p-0.5 shadow-lg mb-4`}>
                    <div className="w-full h-full bg-[#0B0F19] rounded-lg flex items-center justify-center">
                      <IconComp className="w-6 h-6 text-white group-hover:scale-110 transition-transform duration-300" />
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-extrabold text-white mb-1">
                      {stat.value}
                    </div>
                    <div className="text-xs text-[#94A3B8] font-medium font-sans">
                      {stat.label}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

        {/* Technical Competencies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {highlights.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="glass-card rounded-lg p-5 border border-white/10 hover:border-[#06B6D4]/50 transition-all duration-300 flex flex-col justify-between group"
              >
                <div className="w-10 h-10 rounded-lg bg-white/[0.05] border border-white/10 flex items-center justify-center text-[#06B6D4] group-hover:bg-[#06B6D4]/20 group-hover:scale-110 transition-all duration-300 mb-4">
                  <IconComponent className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="text-base font-bold text-white mb-1.5 group-hover:text-[#06B6D4] transition-colors">
                    {item.title}
                  </h5>
                  <p className="text-xs text-[#94A3B8] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
