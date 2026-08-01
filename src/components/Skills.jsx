import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Code, 
  Server, 
  Database, 
  Globe, 
  Layers, 
  Workflow, 
  Terminal, 
  Box, 
  Cpu, 
  FileCode2, 
  Flame, 
  GitBranch, 
  ShieldCheck, 
  Zap, 
  Send 
} from 'lucide-react';

const skillsList = [
  {
    name: 'Java',
    category: 'Backend',
    level: 'Advanced',
    icon: Cpu,
    color: '#007396',
    desc: 'Core Java, OOP, Collections, Multithreading & Stream API',
  },
  {
    name: 'HTML5',
    category: 'Frontend',
    level: 'Advanced',
    icon: Globe,
    color: '#E34F26',
    desc: 'Semantic HTML, Accessibility (a11y), SEO Best Practices',
  },
  {
    name: 'CSS3',
    category: 'Frontend',
    level: 'Advanced',
    icon: Layers,
    color: '#1572B6',
    desc: 'Flexbox, CSS Grid, Custom Animations & Responsive Layouts',
  },
  {
    name: 'JavaScript',
    category: 'Frontend',
    level: 'Advanced',
    icon: FileCode2,
    color: '#F7DF1E',
    desc: 'ES6+, Async/Await, DOM, Event Loop & Functional Programming',
  },
  {
    name: 'React',
    category: 'Frontend',
    level: 'Advanced',
    icon: Code,
    color: '#61DBFB',
    desc: 'Hooks, Context API, Redux Toolkit, Component Architecture',
  },
  {
    name: 'Spring Boot',
    category: 'Backend',
    level: 'Advanced',
    icon: Flame,
    color: '#6DB33F',
    desc: 'Microservices, REST Controllers, Spring Data JPA & Security',
  },
  {
    name: 'Node.js',
    category: 'Backend',
    level: 'Proficient',
    icon: Server,
    color: '#339933',
    desc: 'Event-driven Architecture, NPM Packages & File System I/O',
  },
  {
    name: 'Express.js',
    category: 'Backend',
    level: 'Proficient',
    icon: Workflow,
    color: '#FFFFFF',
    desc: 'Middleware Design, Routing & Backend API Services',
  },
  {
    name: 'MySQL',
    category: 'Database',
    level: 'Proficient',
    icon: Database,
    color: '#4479A1',
    desc: 'Relational Schema Design, Complex Queries, Indexing & Joins',
  },
  {
    name: 'MongoDB',
    category: 'Database',
    level: 'Proficient',
    icon: Box,
    color: '#47A248',
    desc: 'NoSQL Document Store, Aggregations & Mongoose ORM',
  },
  {
    name: 'Git',
    category: 'Tools',
    level: 'Proficient',
    icon: GitBranch,
    color: '#F05032',
    desc: 'Version Control, Branching Strategies & Merge Conflict Resolution',
  },
  {
    name: 'GitHub',
    category: 'Tools',
    level: 'Proficient',
    icon: Terminal,
    color: '#FFFFFF',
    desc: 'Repositories, Pull Requests, Code Reviews & Actions',
  },
  {
    name: 'Tailwind CSS',
    category: 'Frontend',
    level: 'Advanced',
    icon: Zap,
    color: '#06B6D4',
    desc: 'Utility-First Styling, Custom Themes & Responsive UI',
  },
  {
    name: 'REST API',
    category: 'Backend',
    level: 'Advanced',
    icon: ShieldCheck,
    color: '#3B82F6',
    desc: 'RESTful Architecture, JSON Specifications, Status Codes & Auth',
  },
  {
    name: 'Postman',
    category: 'Tools',
    level: 'Proficient',
    icon: Send,
    color: '#FF6C37',
    desc: 'API Testing, Automated Collections, Environment Variables',
  },
];

const categories = ['All', 'Backend', 'Frontend', 'Database', 'Tools'];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredSkills = activeCategory === 'All'
    ? skillsList
    : skillsList.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="relative py-24 bg-[#0B0F19]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <h2 className="text-[#06B6D4] font-mono text-sm font-semibold tracking-widest uppercase">
            // TECHNICAL SKILLS
          </h2>
          <h3 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            My <span className="bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] bg-clip-text text-transparent">Tech Stack</span> & Tools
          </h3>
          <p className="text-[#94A3B8] text-base sm:text-lg">
            A comprehensive overview of core programming languages, frameworks, databases, and development tooling I utilize to build modern software.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] text-white shadow-lg shadow-[#06B6D4]/25 scale-105'
                  : 'bg-white/[0.03] border border-white/10 text-[#94A3B8] hover:text-white hover:bg-white/[0.06]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {filteredSkills.map((skill, index) => {
            const IconComponent = skill.icon;
            return (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.03 }}
                className="glass-card rounded-2xl p-5 border border-white/10 hover:border-[#06B6D4]/50 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
              >
                {/* Subtle top glow highlight */}
                <div 
                  className="absolute -top-12 -right-12 w-24 h-24 rounded-full blur-2xl opacity-0 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none"
                  style={{ backgroundColor: skill.color }}
                />

                <div className="space-y-4">
                  {/* Skill Card Header */}
                  <div className="flex items-center justify-between">
                    <div 
                      className="w-12 h-12 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                      style={{ color: skill.color }}
                    >
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="px-2.5 py-1 text-[11px] font-mono font-semibold text-[#06B6D4] bg-[#06B6D4]/10 border border-[#06B6D4]/20 rounded-md">
                      {skill.level}
                    </span>
                  </div>

                  {/* Skill Title & Details */}
                  <div>
                    <h4 className="text-lg font-bold text-white group-hover:text-[#06B6D4] transition-colors">
                      {skill.name}
                    </h4>
                    <p className="text-xs text-[#94A3B8] leading-relaxed mt-1">
                      {skill.desc}
                    </p>
                  </div>
                </div>

                {/* Bottom Category Badge */}
                <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between">
                  <span className="text-[10px] font-mono text-[#94A3B8] uppercase tracking-wider">
                    {skill.category}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#06B6D4] group-hover:animate-ping" />
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
