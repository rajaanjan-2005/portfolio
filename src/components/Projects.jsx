import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Sparkles, FolderCode, ArrowUpRight, CheckCircle2 } from 'lucide-react';

const projects = [
  {
    id: 'course-enrolment',
    title: 'Course Enrolment System',
    desc: 'Developed a Course Enrolment System using Java, Spring Boot, and MySQL to manage student registrations, course enrolments, and instructor management.',
    bullets: [
      'Designed and implemented RESTful APIs for student, instructor, and course management.',
      'Performed CRUD operations using Spring Data JPA and MySQL database.',
      'Applied Object-Oriented Programming (OOP) principles to build a modular backend.',
      'Tested and verified API endpoints using Postman.',
    ],
    tech: ['Java', 'Spring Boot', 'MySQL', 'Spring Data JPA', 'REST API', 'Postman'],
    github: 'https://github.com/rajaanjan46/Course-Registration-System',
    live: null,
    featured: true,
    category: 'Full Stack',
    gradient: 'from-emerald-500/20 via-teal-500/10 to-green-600/20',
    accentColor: '#10B981',
  },
  {
    id: 'whatsapp-clone',
    title: 'WhatsApp Clone',
    desc: 'Real-time messaging application built with the MERN Stack and Socket.IO, supporting instant messaging, user authentication, and responsive chat rooms.',
    bullets: [
      'Developed real-time messaging using React.js, Node.js, Express.js, and MongoDB.',
      'Implemented JWT Authentication and Authorization for user security.',
      'Designed RESTful APIs for user management and chat services.',
      'Integrated Socket.IO for instant real-time message transmission.',
    ],
    tech: ['MERN Stack', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'JWT'],
    github: 'https://github.com/rajaanjan46/Whatsapp-Clone.git',
    live: null,
    featured: true,
    category: 'Full Stack',
    gradient: 'from-emerald-600/20 via-green-500/10 to-emerald-800/20',
    accentColor: '#22C55E',
  },
  {
    id: 'amazon-clone',
    title: 'Amazon Clone',
    desc: 'Full-stack e-commerce web application inspired by Amazon with product catalog browsing, cart management, checkout UI, and secure JWT authentication.',
    bullets: [
      'Built a full-stack e-commerce application using React.js, Node.js, Express.js, and MongoDB.',
      'Developed REST APIs for product catalog, shopping cart, and order processing.',
      'Implemented JWT Authentication and secure MongoDB data storage.',
      'Designed a responsive React user interface.',
    ],
    tech: ['MERN Stack', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
    github: 'https://github.com/rajaanjan46/Amazon-Clone',
    live: 'https://amazon-clone-gamma-gold.vercel.app/',
    featured: true,
    category: 'Full Stack',
    gradient: 'from-amber-500/20 via-orange-500/10 to-amber-700/20',
    accentColor: '#F59E0B',
  },
  {
    id: 'crypto-pulse',
    title: 'Real-Time Crypto Market Pulse',
    desc: 'Cryptocurrency tracking dashboard integrating live market REST APIs to display real-time pricing data, sparklines, and market analytics.',
    bullets: [
      'Developed a cryptocurrency tracking application using React.js.',
      'Integrated external market REST APIs for live pricing data.',
      'Displayed live cryptocurrency prices and analytical charts.',
      'Designed a responsive dashboard interface.',
    ],
    tech: ['React.js', 'REST APIs', 'Vite', 'Chart Analytics', 'Tailwind CSS'],
    github: 'https://github.com/rajaanjan46/Real-Time-Crypto-Market-Pulse.git',
    live: 'https://real-time-crypto-market-pulse-awmm.vercel.app/',
    featured: true,
    category: 'Frontend',
    gradient: 'from-[#06B6D4]/20 via-cyan-500/10 to-blue-600/20',
    accentColor: '#06B6D4',
  },
  {
    id: 'wealthtrack',
    title: 'WealthTrack (Personal Finance Tracker)',
    desc: 'Personal finance analytics web application for tracking income, expenses, and transaction logs with interactive visual dashboards.',
    bullets: [
      'Developed a personal finance management application in React.js.',
      'Implemented CRUD operations for income and expense transactions.',
      'Designed responsive analytical dashboards with Chart.js and local storage persistence.',
    ],
    tech: ['React.js', 'Chart.js', 'LocalStorage', 'CSS3'],
    github: 'https://github.com/rajaanjan46/WealthTrack',
    live: 'https://wealth-track-sage.vercel.app',
    featured: true,
    category: 'Frontend',
    gradient: 'from-[#3B82F6]/20 via-indigo-500/10 to-blue-700/20',
    accentColor: '#3B82F6',
  },
  {
    id: 'food-frenzy',
    title: 'Food Frenzy',
    desc: 'Full-stack food ordering application with smooth menu browsing, cart calculations, responsive layouts, and order processing logic.',
    bullets: [
      'Developed modern food ordering app with item customization and responsive UI.',
      'Built modular backend & front-end communication flow.',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Full Stack Architecture'],
    github: 'https://github.com/rajaanjan46/food_Frenzy',
    live: null,
    featured: false,
    category: 'Full Stack',
    gradient: 'from-rose-500/20 via-red-500/10 to-pink-600/20',
    accentColor: '#F43F5E',
  },
  {
    id: 'fake-news-detection',
    title: 'Fake & Real News Detection',
    desc: 'Machine learning intelligence system for analyzing news articles and predicting authenticity using NLP preprocessing and classification models.',
    bullets: [
      'Applied NLP preprocessing, TF-IDF vectorization, and machine learning classification.',
      'Evaluated news article text to detect suspicious and fake content.',
    ],
    tech: ['Python', 'Machine Learning', 'NLP', 'Scikit-Learn', 'Pandas'],
    github: 'https://github.com/rajaanjan46/fake-and-real-news-detection.git',
    live: null,
    featured: false,
    category: 'Machine Learning',
    gradient: 'from-purple-500/20 via-violet-500/10 to-indigo-600/20',
    accentColor: '#8B5CF6',
  },
];

const categories = ['All', 'Full Stack', 'Frontend', 'Machine Learning'];

export default function Projects() {
  const [activeTab, setActiveTab] = useState('All');

  const filteredProjects = activeTab === 'All'
    ? projects
    : projects.filter((p) => p.category === activeTab);

  return (
    <section id="projects" className="relative py-24 bg-[#0B0F19]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <h2 className="text-[#06B6D4] font-mono text-sm font-semibold tracking-widest uppercase">
            // FEATURED PROJECTS
          </h2>
          <h3 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Crafted Software <span className="bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] bg-clip-text text-transparent">Projects</span>
          </h3>
          <p className="text-[#94A3B8] text-base sm:text-lg">
            A showcase of full-stack web applications, RESTful microservices, real-time socket messaging, and frontend analytics tools.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-12">
          {categories.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeTab === tab
                  ? 'bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] text-white shadow-lg shadow-[#06B6D4]/25 scale-105'
                  : 'bg-white/[0.03] border border-white/10 text-[#94A3B8] hover:text-white hover:bg-white/[0.06]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="glass-card rounded-3xl overflow-hidden border border-white/10 hover:border-[#06B6D4]/50 transition-all duration-500 flex flex-col justify-between group"
            >
              {/* Project Card Header Graphic Banner */}
              <div className={`relative h-48 bg-gradient-to-br ${project.gradient} p-6 flex flex-col justify-between overflow-hidden border-b border-white/10`}>
                {/* Background Ambient Radial Glow */}
                <div 
                  className="absolute -top-12 -right-12 w-40 h-40 rounded-full blur-2xl opacity-40 group-hover:opacity-80 transition-opacity duration-500"
                  style={{ backgroundColor: project.accentColor }}
                />

                {/* Top Badges */}
                <div className="flex items-center justify-between z-10">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 text-[11px] font-mono font-semibold rounded-lg bg-black/40 border border-white/15 text-white backdrop-blur-md">
                      {project.category}
                    </span>
                    {project.featured && (
                      <span className="flex items-center gap-1 px-2.5 py-1 text-[11px] font-mono font-semibold rounded-lg bg-[#06B6D4]/20 border border-[#06B6D4]/40 text-[#06B6D4] backdrop-blur-md">
                        <Sparkles className="w-3 h-3" />
                        Featured
                      </span>
                    )}
                  </div>
                  <div className="w-9 h-9 rounded-xl bg-black/40 border border-white/15 flex items-center justify-center text-white/80 group-hover:scale-110 transition-transform">
                    <FolderCode className="w-4 h-4 text-white" />
                  </div>
                </div>

                {/* Project Title Banner Display */}
                <div className="z-10 mt-auto">
                  <h4 className="text-2xl font-bold text-white group-hover:text-[#06B6D4] transition-colors drop-shadow-md">
                    {project.title}
                  </h4>
                </div>
              </div>

              {/* Project Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <p className="text-sm text-[#94A3B8] leading-relaxed">
                    {project.desc}
                  </p>

                  {/* Bullet Highlights */}
                  {project.bullets && (
                    <ul className="space-y-1.5 text-xs text-[#94A3B8]">
                      {project.bullets.map((b, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#06B6D4] shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="space-y-4">
                  {/* Tech Stack Badges */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 text-[11px] font-mono text-[#94A3B8] bg-white/[0.04] border border-white/10 rounded-md"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Links & CTA Buttons */}
                  <div className="pt-4 border-t border-white/10 flex items-center gap-3">
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] text-white text-xs font-semibold shadow-md hover:shadow-[#06B6D4]/30 hover:scale-[1.02] active:scale-[0.98] transition-all"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 hover:border-[#06B6D4]/50 text-white text-xs font-semibold hover:bg-white/[0.08] hover:scale-[1.02] active:scale-[0.98] transition-all ${
                        !project.live ? 'w-full' : ''
                      }`}
                    >
                      <Github className="w-4 h-4 text-[#06B6D4]" />
                      <span>View Code</span>
                    </a>
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
