import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FileDown, ArrowRight, Github, Linkedin, Mail, Sparkles, Terminal, Code } from 'lucide-react';

const titles = [
  'Software Developer',
  'Java Full Stack Developer',
  'Spring Boot Developer',
  'React Developer',
];

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentTitle = titles[titleIndex];
    const typingSpeed = isDeleting ? 40 : 80;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentTitle.substring(0, displayText.length + 1));
        if (displayText.length + 1 === currentTitle.length) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setDisplayText(currentTitle.substring(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setTitleIndex((prev) => (prev + 1) % titles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, titleIndex]);

  const handleScrollToProjects = (e) => {
    e.preventDefault();
    const elem = document.getElementById('projects');
    if (elem) {
      const offset = 80;
      const elementPosition = elem.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-44 md:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column - Copy & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            {/* Availability Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md shadow-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-semibold tracking-wide text-emerald-400 uppercase">
                Available for Full-time Roles
              </span>
            </div>

            {/* Main Greeting & Heading */}
            <div className="space-y-3">
              <h2 className="text-[#94A3B8] font-mono text-sm sm:text-base tracking-wider uppercase flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#06B6D4]" />
                Hello World, I'm
              </h2>
              <h1 className="text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-white">
                Raja <span className="bg-gradient-to-r from-[#3B82F6] via-[#06B6D4] to-cyan-300 bg-clip-text text-transparent">Anjan R.E</span>
              </h1>
              
              {/* Typing Animation */}
              <div className="flex items-center gap-2 h-10 sm:h-12 text-xl sm:text-3xl font-bold font-mono text-[#06B6D4]">
                <Terminal className="w-6 h-6 sm:w-8 sm:h-8 text-[#3B82F6]" />
                <span>{displayText}</span>
                <span className="w-0.5 h-7 sm:h-9 bg-[#06B6D4] cursor-blink" />
              </div>
            </div>

            {/* Professional Executive Summary */}
            <p className="text-base sm:text-lg text-[#94A3B8] max-w-2xl leading-relaxed font-normal">
              Software Developer with strong knowledge of Java, Object-Oriented Programming (OOP), Data Structures & Algorithms (DSA), and Full Stack Development. Experienced in building scalable web applications using <strong className="text-white font-medium">Spring Boot, React.js, Node.js, Express.js, MongoDB, and MySQL</strong>.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                onClick={handleScrollToProjects}
                className="group relative inline-flex items-center gap-3 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] text-white font-semibold shadow-lg shadow-[#06B6D4]/25 hover:shadow-[#06B6D4]/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
              >
                <span>View Featured Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </a>

              <a
                href="RAJAANJAN-SOFTWARE_DEVELOPER.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-white/[0.04] border border-white/10 hover:border-[#06B6D4]/40 text-white font-semibold hover:bg-white/[0.08] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 backdrop-blur-md"
              >
                <FileDown className="w-4 h-4 text-[#06B6D4]" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Social Icons & Quick Badges */}
            <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-[#94A3B8] uppercase tracking-wider">Connect:</span>
                <div className="flex items-center gap-2">
                  <a
                    href="https://github.com/rajaanjan46"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-lg bg-white/[0.03] border border-white/10 text-[#94A3B8] hover:text-white hover:border-[#06B6D4]/50 hover:bg-[#06B6D4]/10 transition-all duration-200"
                    aria-label="GitHub Profile"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <a
                    href="https://linkedin.com/in/raja-anjan-r-e"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-lg bg-white/[0.03] border border-white/10 text-[#94A3B8] hover:text-white hover:border-[#3B82F6]/50 hover:bg-[#3B82F6]/10 transition-all duration-200"
                    aria-label="LinkedIn Profile"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href="mailto:rajaanjan1234@gmail.com"
                    className="p-2.5 rounded-lg bg-white/[0.03] border border-white/10 text-[#94A3B8] hover:text-white hover:border-emerald-500/50 hover:bg-emerald-500/10 transition-all duration-200"
                    aria-label="Send Email"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Tech Stack Pills */}
              <div className="flex items-center gap-2">
                {['Java', 'Spring Boot', 'React', 'Node.js', 'MySQL'].map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 text-xs font-medium font-mono text-[#94A3B8] bg-white/[0.02] border border-white/5 rounded-md"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column - Image & Graphic Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
            className="lg:col-span-5 flex justify-center relative"
          >
            {/* Background glowing orb */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#3B82F6]/30 via-[#06B6D4]/30 to-purple-600/20 blur-[90px] rounded-full transform scale-90" />

            {/* Glass Container Card */}
            <div className="relative group w-full max-w-md">
              {/* Animated Glowing Gradient Frame */}
              <div className="absolute -inset-1 bg-gradient-to-r from-[#3B82F6] via-[#06B6D4] to-cyan-400 rounded-3xl blur opacity-40 group-hover:opacity-80 transition duration-1000 group-hover:duration-200 animate-tilt" />

              <div className="relative rounded-2xl bg-[#0B0F19] p-3 border border-white/10 shadow-2xl backdrop-blur-xl">
                {/* Visual Header bar */}
                <div className="flex items-center justify-between px-3 py-2 border-b border-white/10 mb-3 bg-white/[0.02] rounded-xl">
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                  </div>
                  <span className="text-[11px] font-mono text-[#94A3B8] flex items-center gap-1">
                    <Code className="w-3 h-3 text-[#06B6D4]" />
                    raja_anjan.dev
                  </span>
                </div>

                {/* Profile Image */}
                <div className="relative overflow-hidden rounded-xl aspect-[4/5] group-hover:scale-[1.01] transition-transform duration-500">
                  <img
                    src="rajan_2.jpg"
                    alt="Raja Anjan R.E - Software Engineer"
                    className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700"
                    loading="eager"
                  />
                  {/* Subtle overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-transparent to-transparent opacity-60" />

                  {/* Float Badge 1 */}
                  <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-[#0B0F19]/90 border border-white/15 backdrop-blur-md flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-white">Full-Stack Developer</h4>
                      <p className="text-xs text-[#06B6D4]">Java, Spring Boot & React</p>
                    </div>
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#3B82F6] to-[#06B6D4] flex items-center justify-center font-bold text-white text-xs shadow-md">
                      2026
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
