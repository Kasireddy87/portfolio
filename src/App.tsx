import React from "react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Smart E-Research Portal",
    desc: "Built a 2-stage RAG pipeline using Milvus + cross-encoder re-ranking, reducing retrieval latency to 42ms and improving answer accuracy by 35%.",
    tags: ["Python", "FastAPI", "Milvus", "RAG", "ML"],
    link: "https://github.com/Kasireddy87/Smart-Research-Portal",
  },
  {
    title: "Eye Tracking System",
    desc: "Real-time monitoring system running at 30 FPS using OpenCV. Implemented custom filters reducing false positives in behavior tracking.",
    tags: ["OpenCV", "Python", "Computer Vision", "Real-time"],
    link: "https://github.com/Kasireddy87/Real-time-eye-tracking-and-behaviour-tracking",
  },
  {
    title: "Smart Task Manager",
    desc: "Scalable full-stack task management system with REST APIs, secure authentication, and PostgreSQL backend optimization.",
    tags: ["React", "Node.js", "PostgreSQL", "REST API"],
    link: "https://github.com/Kasireddy87/", 
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
};

const App: React.FC = () => {
  return (
    <div className="bg-gradient-to-br from-black via-gray-900 to-black text-white min-h-screen selection:bg-blue-500/30">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-10 py-6 backdrop-blur-md bg-white/5 border-b border-white/10 sticky top-0 z-50">
        <motion.h1 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-xl font-bold tracking-tight"
        >
          Shirisha
        </motion.h1>
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-x-8 text-sm font-medium text-gray-400"
        >
          <a href="#projects" className="hover:text-white transition-colors">Projects</a>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </motion.div>
      </nav>

      {/* Hero */}
      <motion.section
        initial="hidden"
        animate="show"
        variants={fadeUp}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center py-32 px-6"
      >
        <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-gray-300 to-gray-500 bg-clip-text text-transparent">
          Shirisha Kasireddy
        </h1>
        <p className="text-xl md:text-2xl text-gray-400 font-medium">
          ML Engineer | Backend Developer
        </p>
        <p className="mt-8 max-w-2xl mx-auto text-gray-500 text-lg leading-relaxed">
          I specialize in building high-performance AI systems, real-time computer vision pipelines, 
          and scalable backend architectures using FastAPI and modern ML frameworks.
        </p>
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-10"
        >
          <a 
            href="/resume.pdf" 
            target="_blank"
            className="inline-block bg-blue-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-500 shadow-lg shadow-blue-500/20 transition-all"
          >
            Download Resume
          </a>
        </motion.div>
      </motion.section>

      {/* Projects */}
      <section id="projects" className="px-10 py-24 max-w-7xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-4xl font-bold mb-16 text-center"
        >
          Selected Work
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-10">
          {projects.map((p, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              transition={{ delay: i * 0.15, duration: 0.5 }}
              viewport={{ once: true }}
              className="group bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl hover:bg-white/10 hover:border-blue-500/50 transition-all duration-500"
            >
              <div className="flex flex-wrap gap-2 mb-6">
                {p.tags.map(tag => (
                  <span key={tag} className="text-[10px] uppercase tracking-widest font-bold bg-blue-500/10 text-blue-400 px-3 py-1 rounded-full border border-blue-500/20">
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="text-2xl font-bold mb-4 group-hover:text-blue-400 transition-colors">{p.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-8">{p.desc}</p>
              <a
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-white font-semibold text-sm group/link"
              >
                Explore Project 
                <span className="ml-2 transform group-hover/link:translate-x-1 transition-transform">→</span>
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 border-t border-white/5 bg-white/[0.02]">
        <div className="max-w-4xl mx-auto px-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-6">Let's Connect</h2>
            <p className="text-gray-400 mb-10 text-lg">
              Currently open to ML Engineering and Backend roles.
            </p>
            <a 
              href="mailto:kasireddyshirisha0807@gmail.com"
              className="text-2xl md:text-3xl font-medium hover:text-blue-400 transition-colors break-words"
            >
              kasireddyshirisha0807@gmail.com
            </a>
            <div className="mt-12 flex justify-center space-x-8">
              <a href="https://github.com/Kasireddy87/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors font-medium">GitHub</a>
              <a href="https://www.linkedin.com/in/shirisha-kasireddy-6032a9257/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors font-medium">LinkedIn</a>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="py-10 text-center text-gray-600 text-sm">
        © {new Date().getFullYear()} Shirisha Kasireddy. Built with React & Tailwind.
      </footer>

    </div>
  );
};

export default App;
