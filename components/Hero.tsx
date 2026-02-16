
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative min-h-[100svh] flex items-center justify-center text-center px-6 pt-20">
      {/* Background with optimized contrast */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat" 
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80")',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-primary/90 via-primary/85 to-primary/95"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="animate-fade-in-up">
          <span className="inline-block bg-accent text-primary px-5 py-2 rounded-full font-black text-xs md:text-sm mb-6 uppercase tracking-[0.2em] shadow-2xl border-2 border-white/10">
            Gap Analyzer & Solutions Architect
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black text-white mb-8 leading-[1.1] tracking-tight">
            Webster <span className="text-accent italic">Bhoroma</span>
          </h1>
          <p className="text-lg md:text-2xl font-light text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed px-4">
            IT Specialist in Communication Networks & Full Stack Developer. <br className="hidden md:block" />
            I bridge the gap between complex network infrastructure and user-friendly software solutions.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 px-4">
            <a 
              href="#projects" 
              className="w-full sm:w-auto bg-white text-primary hover:bg-accent hover:text-primary px-10 py-4 rounded-2xl font-black transition-all duration-300 flex items-center justify-center shadow-xl active:scale-95 text-lg"
            >
              View My Work
              <i className="fas fa-rocket ml-3"></i>
            </a>
            <a 
              href="#contact" 
              className="w-full sm:w-auto border-2 border-white/50 hover:border-white hover:bg-white/10 text-white px-10 py-4 rounded-2xl font-bold transition-all duration-300 flex items-center justify-center backdrop-blur-sm text-lg"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Down Hint */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-3 text-white/40 group">
        <span className="text-[10px] uppercase tracking-widest font-bold group-hover:text-white transition-colors">Discover</span>
        <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-1 group-hover:border-white/50 transition-colors">
          <div className="w-1 h-2 bg-white rounded-full animate-bounce"></div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
