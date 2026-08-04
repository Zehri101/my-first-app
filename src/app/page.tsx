"use client";

import React, { useState } from 'react';

export default function Home() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('Sending...');

    // Replace 'YOUR_FORMSPREE_ID' with your actual Formspree ID
    const response = await fetch('https://formspree.io', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, message }),
    });

    if (response.ok) {
      setStatus('Message sent successfully! 🚀');
      setEmail('');
      setMessage('');
    } else {
      setStatus('Something went wrong. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-emerald-500 selection:text-slate-900">
      
      {/* Hero Section */}
      <header className="max-w-5xl mx-auto px-6 pt-24 pb-16 md:pt-32 md:pb-24 flex flex-col items-start gap-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          Available for Freelance Projects
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
          Hi, I'm <span className="text-emerald-400">BABAR ASLAM</span>
        </h1>
        <p className="text-xl md:text-2xl text-slate-400 max-w-2xl font-light leading-relaxed">
          A Full-Stack Developer specializing in building high-performance web applications using <span className="text-slate-200 font-normal">React</span>, <span className="text-slate-200 font-normal">Next.js</span>, and <span className="text-slate-200 font-normal">Tailwind CSS</span>.
        </p>
        <div className="flex gap-4 mt-4">
          <a href="#contact" className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-semibold shadow-lg shadow-emerald-500/20 transition-all duration-200">
            Hire Me
          </a>
          <a href="#projects" className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-850 text-slate-300 font-medium border border-slate-800 transition-all duration-200">
            View My Work
          </a>
        </div>
      </header>

      {/* Skills Section */}
      <section className="max-w-5xl mx-auto px-6 py-12 border-t border-slate-900">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-6">Core Tech Stack</h2>
        <div className="flex flex-wrap gap-3">
          {['Next.js', 'React.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'REST APIs'].map((skill) => (
            <span key={skill} className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800/60 text-slate-300 font-medium text-sm">
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Projects Grid Section */}
      <section id="projects" className="max-w-5xl mx-auto px-6 py-16 border-t border-slate-900">
        <h2 className="text-2xl font-bold mb-8">Featured Projects</h2>
        <div className="grid md:grid-cols-2 gap-6">
          
          {/* Project 1 */}
          <div className="group p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-500/30 transition-all duration-300">
            <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">E-Commerce Platform</h3>
            <p className="text-slate-400 mt-2 mb-4 text-sm leading-relaxed">A full-featured digital storefront built with Next.js, featuring global state management and high-speed image optimization.</p>
            <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md">Next.js & Tailwind</span>
          </div>

          {/* Project 2 */}
          <div className="group p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-500/30 transition-all duration-300">
            <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">SaaS Analytics Dashboard</h3>
            <p className="text-slate-400 mt-2 mb-4 text-sm leading-relaxed">A sleek data-tracking application utilizing real-time API feeds, smooth animations, and reactive metrics visualizers.</p>
            <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md">React & TypeScript</span>
          </div>

        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="max-w-xl mx-auto px-6 py-16 border-t border-slate-900">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-2">Let's Work Together</h2>
          <p className="text-slate-400 text-sm">Have a project in mind? Drop a message and I'll get back to you shortly.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4 p-6 rounded-2xl bg-slate-900 border border-slate-800">
          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-slate-400 mb-2">babaraslambuitems@gmail.com</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
              placeholder="name@example.com"
              className="w-full px-4 py-3 rounded-xl bg-slate-950 text-white border border-slate-800 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-sm transition-all"
            />
          </div>
          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-slate-400 mb-2">Message</label>
            <textarea 
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required 
              rows={4}
              placeholder="Describe your web design project..."
              className="w-full px-4 py-3 rounded-xl bg-slate-950 text-white border border-slate-800 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-sm transition-all resize-none"
            />
          </div>
          <button type="submit" className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold py-3 px-4 rounded-xl shadow-lg shadow-emerald-500/10 transition duration-200">
            Send Message
          </button>
          {status && <p className="mt-4 text-center text-sm text-emerald-400 font-medium">{status}</p>}
        </form>
      </section>

      {/* Footer */}
      <footer className="text-center py-8 text-xs text-slate-600 border-t border-slate-900/60 max-w-5xl mx-auto">
        © {new Date().getFullYear()} Dell. All rights reserved.
      </footer>
    </div>
  );
}
