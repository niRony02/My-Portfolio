import React from 'react';

const Thesis = () => {
  const researchWork = [
    {
      title: "Predictive Analytics in Modern Healthcare",
      tag: "Major Research",
      desc: "Utilizing Machine Learning algorithms like SVM and Random Forest to detect early-stage chronic illnesses."
    },
    {
      title: "IoT Network Vulnerability Assessment",
      tag: "Case Study",
      desc: "Analyzing security protocols in smart home devices and proposing enhanced encryption frameworks."
    }
  ];

  return (
    <section id="thesis" className="py-20 border-t border-slate-800">
      <h3 className="text-3xl font-bold mb-10 text-cyan-400">Thesis & Research</h3>
      <div className="grid gap-6">
        {researchWork.map((t, i) => (
          <div key={i} className="p-8 bg-gradient-to-br from-slate-800/40 to-slate-900/40 border-l-4 border-cyan-500 rounded-r-2xl">
            <span className="text-xs font-bold text-slate-500 uppercase">{t.tag}</span>
            <h4 className="text-2xl font-bold mt-2 text-white">{t.title}</h4>
            <p className="text-gray-400 mt-4 leading-relaxed italic">"{t.desc}"</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Thesis;