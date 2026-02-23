import React from 'react';

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center p-6 max-w-6xl mx-auto sticky top-0 bg-[#0f172a]/90 backdrop-blur-md z-50">
      <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent italic">
        NI Rony
      </h1>
      <ul className="hidden md:flex gap-8 items-center text-gray-300 font-medium">
        <li className="hover:text-cyan-400 transition"><a href="#about">About</a></li>
        <li className="hover:text-cyan-400 transition"><a href="#projects">Projects</a></li>
        <li className="hover:text-cyan-400 transition"><a href="#thesis">Thesis</a></li>
        <li>
          <a 
            href="#contact" 
            className="bg-cyan-500 hover:bg-white hover:text-cyan-600 text-white px-6 py-2 rounded-full transition-all duration-300 font-bold shadow-lg shadow-cyan-500/20"
          >
            Contact
          </a>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;