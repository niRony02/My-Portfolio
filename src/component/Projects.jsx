import React from 'react';

const Projects = () => {
  const myProjects = [
    {
      title: "E-Commerce Platform",
      tech: "React & Tailwind",
      desc: "Developed a modern shopping interface with dynamic product rendering and a responsive cart system."
    },
    {
      title: "University Portal",
      tech: "React & Node",
      desc: "A specialized dashboard for Metropolitan University students to manage academic records."
    },
    {
      title: "Weather Dashboard",
      tech: "JavaScript & API",
      desc: "A real-time weather application using OpenWeather API with automated location detection."
    }
  ];

  return (
    <section id="projects" className="py-20 border-t border-slate-800">
      <h3 className="text-3xl font-bold mb-10 text-cyan-400">Portfolio Projects</h3>
      <div className="grid md:grid-cols-3 gap-6">
        {myProjects.map((p, i) => (
          <div key={i} className="p-8 bg-slate-800/30 border border-slate-700/50 rounded-2xl hover:bg-slate-800/50 hover:border-cyan-500/50 transition-all duration-300 group">
            <div className="text-[10px] uppercase tracking-widest text-cyan-500 font-bold mb-3">{p.tech}</div>
            <h4 className="text-xl font-bold mb-3 group-hover:text-cyan-400 transition-colors">{p.title}</h4>
            <p className="text-gray-400 text-sm leading-relaxed">{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;