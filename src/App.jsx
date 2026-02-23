import React from 'react';
import Navbar from './component/Navbar';
import Hero from './component/Hero';
import Projects from './component/Projects';
import Thesis from './component/Thesis';
import myPhoto from './assets/profile.jpg'; 
import Contact from './component/Contact';

function App() {
  return (
    <div className="min-h-screen bg-[#0f172a] text-white">
      <Navbar />
      
      <main className="max-w-6xl mx-auto px-6">
        {/* HERO SECTION */}
        <Hero />

        {/* ABOUT SECTION */}
        <section id="about" className="py-20 border-t border-slate-800 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl font-bold mb-6 text-cyan-400">About Me</h3>
            <p className="text-gray-400 text-lg mb-6">
              I am <span className="text-white font-bold">Nahidul Islam Rony</span>, a final-year CSE student 
              at <span className="text-cyan-500 font-semibold">Metropolitan University</span>. As a passionate Web Developer, 
              I specialize in creating clean, responsive, and user-friendly web experiences.
            </p>
            <div className="flex flex-wrap gap-3">
              {['React.js', 'Tailwind CSS', 'JavaScript', 'Python', 'Web Development'].map(skill => (
                <span key={skill} className="px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 rounded-lg text-sm font-medium">
                  {skill}
                </span>
              ))}
            </div>
          </div>
          <div className="flex justify-center">
            <img 
              src={myPhoto} 
              alt="Nahidul Islam Rony" 
              className="w-80 h-80 object-cover rounded-full border-2 border-cyan-500 shadow-2xl shadow-cyan-500/20 transform hover:scale-105 transition-transform duration-300" 
            />
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <Projects />

        {/* THESIS SECTION */}
        <Thesis />

        <Contact></Contact>
      </main>

      <footer className="py-12 text-center text-gray-500 border-t border-slate-800 mt-20">
        <p className="font-medium text-gray-400">Nahidul Islam Rony</p>
        <p className="text-sm mt-2">CSE Department • Metropolitan University</p>
        <p className="text-xs mt-6 text-gray-600">© 2026 Personal Portfolio Assignment</p>
      </footer>
    </div>
  );
}

export default App;