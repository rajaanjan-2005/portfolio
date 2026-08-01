import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, Award, BookOpen, CheckCircle2, Building2 } from 'lucide-react';

const educationData = [
  {
    degree: 'Bachelor of Engineering – Computer Science and Engineering',
    institution: 'R P Sarathy Institute of Technology',
    location: 'Salem, Tamil Nadu',
    period: '2022 – 2026',
    status: 'In Progress (Final Year)',
    featured: true,
    highlights: [
      'Data Structures & Algorithms (DSA)',
      'Object-Oriented Programming (OOP)',
      'Database Management Systems (MySQL & MongoDB)',
      'Computer Networks & Web Engineering',
      'Software Engineering & Agile SDLC',
      'Spring Boot & React Full Stack Architecture',
    ],
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Government Boys Higher Secondary School',
    location: 'Cuddalore, Tamil Nadu',
    period: '2021 – 2022',
    status: 'Completed',
    featured: false,
    highlights: [
      'Higher Secondary Mathematics & Computer Science Track',
      'Strong Analytical & Foundation Skills',
    ],
  },
  {
    degree: 'Secondary School Leaving Certificate (SSLC)',
    institution: 'Government Boys Higher Secondary School',
    location: 'Cuddalore, Tamil Nadu',
    period: '2019 – 2020',
    status: 'Completed',
    featured: false,
    highlights: [
      'Secondary General Academic Curriculum',
      'Core Mathematics & Science Foundations',
    ],
  },
];

export default function Education() {
  return (
    <section id="education" className="relative py-24 bg-[#0B0F19]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <h2 className="text-[#06B6D4] font-mono text-sm font-semibold tracking-widest uppercase">
            // ACADEMIC BACKGROUND
          </h2>
          <h3 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Education & <span className="bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] bg-clip-text text-transparent">Qualifications</span>
          </h3>
          <p className="text-[#94A3B8] text-base sm:text-lg">
            Formal Computer Science engineering background backed by strong theoretical fundamentals and hands-on software development.
          </p>
        </div>

        {/* Education Cards List */}
        <div className="max-w-4xl mx-auto space-y-8">
          {educationData.map((edu, idx) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`glass-card rounded-3xl p-6 sm:p-8 border border-white/10 hover:border-[#06B6D4]/50 transition-all duration-300 relative overflow-hidden group ${
                edu.featured ? 'bg-white/[0.04]' : 'bg-white/[0.02]'
              }`}
            >
              {edu.featured && (
                <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-bl from-[#3B82F6]/10 to-[#06B6D4]/10 rounded-full blur-3xl -z-10" />
              )}

              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-white/10 mb-6">
                <div className="flex items-start sm:items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#3B82F6] to-[#06B6D4] p-0.5 shadow-lg shadow-[#06B6D4]/20 group-hover:scale-105 transition-transform duration-300 shrink-0">
                    <div className="w-full h-full bg-[#0B0F19] rounded-[14px] flex items-center justify-center">
                      <GraduationCap className="w-7 h-7 text-[#06B6D4]" />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xl sm:text-2xl font-bold text-white group-hover:text-[#06B6D4] transition-colors">
                      {edu.degree}
                    </h4>
                    <h5 className="text-sm font-medium text-[#3B82F6] flex items-center gap-1.5 mt-1">
                      <Building2 className="w-4 h-4 text-[#06B6D4]" />
                      {edu.institution} • {edu.location}
                    </h5>
                  </div>
                </div>

                <div className="flex flex-col items-start md:items-end gap-2 shrink-0">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono font-semibold text-white">
                    <Calendar className="w-3.5 h-3.5 text-[#06B6D4]" />
                    {edu.period}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-mono font-semibold ${
                    edu.featured
                      ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400'
                      : 'bg-white/[0.04] border border-white/10 text-[#94A3B8]'
                  }`}>
                    {edu.status}
                  </span>
                </div>
              </div>

              {/* Highlights */}
              <div className="space-y-3">
                <h5 className="text-xs font-mono text-[#06B6D4] uppercase tracking-wider flex items-center gap-2">
                  <BookOpen className="w-3.5 h-3.5" />
                  Academic Focus & Coursework
                </h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {edu.highlights.map((item) => (
                    <div key={item} className="flex items-center gap-2 text-xs sm:text-sm text-[#94A3B8]">
                      <CheckCircle2 className="w-4 h-4 text-[#06B6D4] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
