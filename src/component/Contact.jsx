import React from 'react';

const Contact = () => {
  const socials = [
    { 
      name: "LinkedIn", 
      url: "https://www.linkedin.com/in/nahidul-islam-rony-363792266/", 
      color: "hover:bg-[#0077b5]", 
      icon: "🔗" 
    },
    { 
      name: "Facebook", 
      url: "https://www.facebook.com/nahidul.islam.rony.159241", 
      color: "hover:bg-[#1877f2]", 
      icon: "👥" 
    },
    { 
      name: "Twitter", 
      url: "https://twitter.com", 
      color: "hover:bg-[#1da1f2]", 
      icon: "" 
    }
  ];

  return (
    <section id="contact" className="py-20 border-t border-slate-800 text-center">
      <h3 className="text-3xl font-bold mb-6 text-cyan-400">Get In Touch</h3>
      <p className="text-gray-400 mb-10 max-w-lg mx-auto">
        I'm currently looking for new opportunities. My inbox is always open!
      </p>
      
      <div className="flex flex-wrap justify-center gap-6">
        {socials.map((social) => (
          <a
            key={social.name}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center gap-3 px-8 py-4 bg-slate-800 border border-slate-700 rounded-2xl text-white font-bold transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl ${social.color}`}
          >
            <span>{social.icon}</span>
            {social.name}
          </a>
        ))}
      </div>
      
      <div className="mt-12 text-gray-500">
        <p>Or email me at:</p>
        <a href="mailto:rony@metropolitan.edu" className="text-cyan-400 hover:underline">nahidul.rony.cse@gmail.com</a>
      </div>
    </section>
  );
};

export default Contact;