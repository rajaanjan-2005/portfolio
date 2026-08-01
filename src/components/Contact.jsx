import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Github, Linkedin, Instagram, Send, CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const [status, setStatus] = useState({
    submitting: false,
    toast: null,
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setStatus({ submitting: true, toast: null });

    const formPayload = new FormData();
    formPayload.append('_subject', 'New Portfolio Contact Message from ' + formData.name);
    formPayload.append('_template', 'table');
    formPayload.append('_captcha', 'false');
    formPayload.append('name', formData.name);
    formPayload.append('email', formData.email);
    formPayload.append('phone', formData.phone);
    formPayload.append('message', formData.message);

    try {
      const response = await fetch('https://formsubmit.co/ajax/rajaanjan1234@gmail.com', {
        method: 'POST',
        body: formPayload,
        headers: {
          Accept: 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      // Success
      setStatus({
        submitting: false,
        toast: { type: 'success', message: 'Message sent successfully! I will get back to you soon.' },
      });

      // Confetti celebration
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });

      handleReset();
    } catch (error) {
      setStatus({
        submitting: false,
        toast: { type: 'error', message: 'Failed to send mail. Please contact directly via email or LinkedIn.' },
      });
    }
  };

  return (
    <section id="contact" className="relative py-24 bg-[#0B0F19]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <h2 className="text-[#06B6D4] font-mono text-sm font-semibold tracking-widest uppercase">
            // GET IN TOUCH
          </h2>
          <h3 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Let's Build <span className="bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] bg-clip-text text-transparent">Something Great</span>
          </h3>
          <p className="text-[#94A3B8] text-base sm:text-lg">
            I am actively looking for software engineering roles, full-time opportunities, and technical projects. Feel free to reach out directly!
          </p>
        </div>

        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Contact Cards */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 glass-card rounded-3xl p-8 sm:p-10 border border-white/10 flex flex-col justify-between space-y-8"
          >
            <div className="space-y-6">
              <div>
                <h4 className="text-2xl font-bold text-white mb-2">Contact Information</h4>
                <p className="text-sm text-[#94A3B8] leading-relaxed">
                  Open for full-time Software Engineer, Java Full Stack, Spring Boot, and React Developer positions.
                </p>
              </div>

              {/* Contact List */}
              <div className="space-y-4 pt-2">
                
                {/* Email */}
                <a
                  href="mailto:rajaanjan1234@gmail.com"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-[#06B6D4]/50 hover:bg-white/[0.06] transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#06B6D4]/10 border border-[#06B6D4]/30 flex items-center justify-center text-[#06B6D4] group-hover:scale-110 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-[#94A3B8] uppercase">Email</div>
                    <div className="text-sm font-semibold text-white group-hover:text-[#06B6D4] transition-colors">
                      rajaanjan1234@gmail.com
                    </div>
                  </div>
                </a>

                {/* Phone */}
                <a
                  href="tel:+919677528100"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-[#3B82F6]/50 hover:bg-white/[0.06] transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#3B82F6]/10 border border-[#3B82F6]/30 flex items-center justify-center text-[#3B82F6] group-hover:scale-110 transition-transform">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-[#94A3B8] uppercase">Phone</div>
                    <div className="text-sm font-semibold text-white group-hover:text-[#3B82F6] transition-colors">
                      +91 96775 28100
                    </div>
                  </div>
                </a>

                {/* Location */}
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-[#94A3B8] uppercase">Location</div>
                    <div className="text-sm font-semibold text-white">
                      Cuddalore, Tamil Nadu, India
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Social Links Grid */}
            <div className="pt-6 border-t border-white/10 space-y-3">
              <div className="text-xs font-mono text-[#94A3B8] uppercase">Social Networks</div>
              <div className="flex items-center gap-3">
                <a
                  href="https://github.com/rajaanjan46"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white hover:border-[#06B6D4]/50 hover:bg-[#06B6D4]/10 text-xs font-semibold transition-all"
                >
                  <Github className="w-4 h-4 text-[#06B6D4]" />
                  <span>GitHub</span>
                </a>
                <a
                  href="https://linkedin.com/in/raja-anjan-r-e"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white hover:border-[#3B82F6]/50 hover:bg-[#3B82F6]/10 text-xs font-semibold transition-all"
                >
                  <Linkedin className="w-4 h-4 text-[#3B82F6]" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://www.instagram.com/__rajan__46__?igsh=MWlodzB1ZjF3MmFkcw=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-white/[0.04] border border-white/10 text-white hover:border-pink-500/50 hover:bg-pink-500/10 text-xs font-semibold transition-all"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4 text-pink-400" />
                </a>
              </div>
            </div>

          </motion.div>

          {/* Right Column: Interactive Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 glass-card rounded-3xl p-8 sm:p-10 border border-white/10 relative overflow-hidden"
          >
            <h4 className="text-2xl font-bold text-white mb-6">Send Me a Message</h4>

            {/* Toast Notification Alert */}
            {status.toast && (
              <div
                className={`p-4 rounded-2xl mb-6 flex items-start gap-3 border text-sm font-medium ${
                  status.toast.type === 'success'
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                    : 'bg-rose-500/10 border-rose-500/30 text-rose-400'
                }`}
              >
                {status.toast.type === 'success' ? (
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                )}
                <span>{status.toast.message}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Name Field */}
                <div className="space-y-2">
                  <label className="text-xs font-mono text-[#94A3B8] uppercase">
                    Your Name <span className="text-[#06B6D4]">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                    className="w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-[#94A3B8]/50 focus:outline-none focus:border-[#06B6D4] focus:ring-1 focus:ring-[#06B6D4] transition-all text-sm"
                  />
                </div>

                {/* Email Field */}
                <div className="space-y-2">
                  <label className="text-xs font-mono text-[#94A3B8] uppercase">
                    Your Email <span className="text-[#06B6D4]">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@example.com"
                    className="w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-[#94A3B8]/50 focus:outline-none focus:border-[#06B6D4] focus:ring-1 focus:ring-[#06B6D4] transition-all text-sm"
                  />
                </div>
              </div>

              {/* Phone Field */}
              <div className="space-y-2">
                <label className="text-xs font-mono text-[#94A3B8] uppercase">
                  Contact Number <span className="text-[#06B6D4]">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  placeholder="+91 96775 28100"
                  className="w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-[#94A3B8]/50 focus:outline-none focus:border-[#06B6D4] focus:ring-1 focus:ring-[#06B6D4] transition-all text-sm"
                />
              </div>

              {/* Message Field */}
              <div className="space-y-2">
                <label className="text-xs font-mono text-[#94A3B8] uppercase">
                  Message <span className="text-[#06B6D4]">*</span>
                </label>
                <textarea
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Hi Raja, I would like to discuss a Software Engineer opportunity..."
                  className="w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-[#94A3B8]/50 focus:outline-none focus:border-[#06B6D4] focus:ring-1 focus:ring-[#06B6D4] transition-all text-sm resize-none"
                />
              </div>

              {/* Form Action Buttons */}
              <div className="flex items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={handleReset}
                  disabled={status.submitting}
                  className="px-5 py-3.5 rounded-xl bg-white/[0.04] border border-white/10 text-[#94A3B8] hover:text-white hover:bg-white/[0.08] text-xs font-semibold uppercase tracking-wider transition-all"
                >
                  Reset
                </button>

                <button
                  type="submit"
                  disabled={status.submitting}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] text-white text-sm font-semibold shadow-lg shadow-[#06B6D4]/25 hover:shadow-[#06B6D4]/40 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 transition-all"
                >
                  {status.submitting ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>

            </form>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
