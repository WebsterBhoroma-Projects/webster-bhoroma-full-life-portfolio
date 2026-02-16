
import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#05080f] text-white pt-24 pb-12">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="lg:col-span-2 space-y-8">
            <div className="text-4xl font-black text-white tracking-tighter">WB<span className="text-accent">.</span></div>
            <p className="text-gray-400 max-w-md text-xl font-medium leading-relaxed">
              Bridging the gap between complex network infrastructure and user-friendly software solutions. 
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-xl hover:bg-accent hover:text-primary transition-all duration-300">
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a href="https://github.com/WebsterBhoroma-Projects" className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-xl hover:bg-accent hover:text-primary transition-all duration-300">
                <i className="fab fa-github"></i>
              </a>
              <a href="mailto:bhoromawebster@gmail.com" className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-xl hover:bg-accent hover:text-primary transition-all duration-300">
                <i className="fas fa-envelope"></i>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.3em] text-accent mb-8">Navigation</h4>
            <ul className="space-y-5 text-gray-400 font-bold">
              <li><a href="#about" className="hover:text-white transition-colors flex items-center gap-3">About <i className="fas fa-arrow-right text-[10px] opacity-0 group-hover:opacity-100"></i></a></li>
              <li><a href="#projects" className="hover:text-white transition-colors flex items-center gap-3">Projects</a></li>
              <li><a href="#awards" className="hover:text-white transition-colors flex items-center gap-3">Awards</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors flex items-center gap-3">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.3em] text-accent mb-8">Expertise</h4>
            <ul className="space-y-4 text-gray-400 font-bold">
              <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-accent rounded-full"></div> Solution Architect</li>
              <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-accent rounded-full"></div> Network Specialist</li>
              <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-accent rounded-full"></div> Full-Stack Developer</li>
              <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-accent rounded-full"></div> Gap Analyzer</li>
            </ul>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-sm text-gray-600 font-black uppercase tracking-widest">
          <p>&copy; {currentYear} Webster Bhoroma. Built for all platforms.</p>
          <div className="flex gap-10">
            <a href="#" className="hover:text-accent">Privacy</a>
            <a href="#" className="hover:text-accent">Terms</a>
            <button onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} className="text-accent hover:scale-110 transition-transform">
              <i className="fas fa-arrow-up"></i>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
