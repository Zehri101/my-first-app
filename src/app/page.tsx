"use client";

import React, { useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("Sending...");

    // Replace 'YOUR_FORMSPREE_ID' with your actual Formspree endpoint (e.g., https://formspree.io/f/xbjnqvze)
    const response = await fetch("https://formspree.io/f/YOUR_FORMSPREE_ID", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, message }),
    });

    if (response.ok) {
      setStatus("Message sent successfully!");
      setEmail("");
      setMessage("");
    } else {
      setStatus("Something went wrong. Please try again.");
    }
  };

  return (
    <main className="bg-slate-950 text-slate-100 min-h-screen flex flex-col justify-between selection:bg-cyan-500 selection:text-black">
      {/* Hero Section */}
      <section className="flex min-h-[90vh] items-center justify-center px-6">
        <div className="text-center max-w-3xl">
          <p className="text-cyan-400 font-medium uppercase tracking-widest text-sm">
            Full Stack React Developer
          </p>

          <h1 className="mt-4 text-5xl md:text-7xl font-extrabold tracking-tight">
            Building Modern{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              Web Experiences
            </span>
          </h1>

          <p className="mt-6 text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            I create fast, scalable, and beautiful web applications using React,
            Next.js, Node.js, and Tailwind CSS.
          </p>

          <div className="mt-10 flex justify-center gap-4">
            <button className="rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-slate-950 hover:bg-cyan-400 transition-colors">
              Hire Me
            </button>

            <button className="rounded-xl border border-slate-700 hover:border-cyan-500/50 hover:bg-slate-900 px-6 py-3 font-medium text-slate-300 transition-colors">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 max-w-5xl mx-auto border-t border-slate-900">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">About Me</h2>
        <p className="text-slate-400 leading-8 text-lg">
          I'm a passionate Full Stack React Developer focused on building
          beautiful, responsive, and high-performance web applications. I turn
          complex problems into elegant digital products.
        </p>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 bg-slate-900/50 border-y border-slate-900 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Skills & Tech Stack
          </h2>

          <div className="flex flex-wrap justify-center gap-3">
            {[
              "React",
              "Next.js",
              "Tailwind CSS",
              "TypeScript",
              "Node.js",
              "Express",
              "MongoDB",
              "PostgreSQL",
              "REST APIs",
              "GraphQL",
            ].map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-slate-800 bg-slate-950/80 px-5 py-2 text-sm text-slate-300 hover:border-cyan-500/50 hover:text-cyan-400 transition-all cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 max-w-2xl mx-auto w-full">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-3">
          Get In Touch
        </h2>
        <p className="text-slate-400 text-center mb-10">
          Have a project in mind or want to talk tech? Drop me a message.
        </p>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl bg-slate-900/80 border border-slate-800 p-4 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
            placeholder="Email Address"
          />

          <textarea
            rows={5}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full rounded-xl bg-slate-900/80 border border-slate-800 p-4 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors resize-none"
            placeholder="Your Message..."
          />

          <button
            type="submit"
            className="w-full rounded-xl bg-cyan-500 py-4 font-semibold text-slate-950 hover:bg-cyan-400 transition-colors shadow-lg shadow-cyan-500/10"
          >
            Send Message
          </button>

          {status && (
            <p className="mt-4 text-center text-cyan-400 font-medium">{status}</p>
          )}
        </form>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 text-slate-400 text-sm py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <p className="font-bold text-slate-200 text-base">
              Dev<span className="text-cyan-400">Portfolio</span>
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Building modern web applications with speed and precision.
            </p>
          </div>

          <div className="flex gap-6 text-sm">
            <a href="#about" className="hover:text-cyan-400 transition-colors">
              About
            </a>
            <a href="#skills" className="hover:text-cyan-400 transition-colors">
              Skills
            </a>
            <a href="#contact" className="hover:text-cyan-400 transition-colors">
              Contact
            </a>
          </div>

          <div className="flex flex-col items-center md:items-end gap-2">
            <div className="flex gap-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-cyan-400 transition-colors"
              >
                GitHub
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-cyan-400 transition-colors"
              >
                LinkedIn
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-cyan-400 transition-colors"
              >
                Twitter
              </a>
            </div>
            <p className="text-xs text-slate-600">
              © {new Date().getFullYear()} All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}