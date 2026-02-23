import React from 'react';

const Hero = () => {
  return (
    <section className="flex flex-col items-center justify-center py-24 text-center min-h-[80vh]">
      <div className="w-32 h-32 rounded-full border-4 border-cyan-500 mb-8 p-1 shadow-xl shadow-cyan-500/20">
        <div className="bg-slate-800 w-full h-full rounded-full flex items-center justify-center text-5xl">
          👨‍💻
        </div>
      </div>
      <h2 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
        I'm <span className="text-cyan-400">Nahidul Islam Rony</span>
      </h2>
      <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
        A passionate Frontend Developer building sleek, responsive, and user-friendly web applications. 
        Turning ideas into interactive reality.
      </p>
      <div className="mt-10 flex gap-4">
        <button className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-10 rounded-full transition-all transform hover:scale-105 shadow-lg shadow-cyan-500/30">
          View Projects
        </button>
        <button className="border border-slate-700 hover:bg-slate-800 text-white font-bold py-3 px-10 rounded-full transition-all">
          Resume
        </button>
      </div>
    </section>
  );
};

export default Hero;