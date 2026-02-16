
import React from 'react';

const Awards: React.FC = () => {
  return (
    <section className="py-24 md:py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black text-primary mb-6 tracking-tight">Awards & Recognition</h2>
          <div className="w-24 h-2 bg-accent mx-auto rounded-full"></div>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="relative bg-primary rounded-[3rem] p-8 md:p-20 text-white shadow-3xl overflow-hidden group">
            {/* Animated Background Orbs */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 animate-pulse"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/30 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2"></div>

            <div className="relative z-10 flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
              <div className="relative shrink-0">
                <div className="w-28 h-28 md:w-40 md:h-40 bg-accent rounded-[2rem] flex items-center justify-center text-primary text-5xl md:text-7xl shadow-2xl transform group-hover:scale-110 transition-transform duration-500 rotate-3 group-hover:rotate-0">
                  <i className="fas fa-medal"></i>
                </div>
                <div className="absolute -bottom-4 -right-4 w-12 h-12 md:w-16 md:h-16 bg-white rounded-2xl flex items-center justify-center text-primary text-xl md:text-2xl shadow-xl font-black">
                  #2
                </div>
              </div>
              
              <div className="text-center lg:text-left">
                <div className="mb-6">
                  <h3 className="text-3xl md:text-5xl font-black text-accent mb-2">ECSA Hackathon 2023</h3>
                  <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-white/70 font-bold tracking-widest text-sm uppercase">
                    <span>Engineering Council of South Africa</span>
                    <span className="hidden md:block opacity-30">|</span>
                    <span className="bg-white/10 px-3 py-1 rounded-lg">October 2023</span>
                  </div>
                </div>
                <p className="text-lg md:text-2xl text-white/90 leading-relaxed mb-10 font-medium italic">
                  "Rapid prototyping and engineering solution delivery under extreme constraints."
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                  <div className="bg-white/10 p-5 rounded-2xl border border-white/10">
                    <h4 className="text-accent font-black text-sm uppercase tracking-widest mb-2">Contribution</h4>
                    <p className="text-white/80">Translated problem statements into functional technical models.</p>
                  </div>
                  <div className="bg-white/10 p-5 rounded-2xl border border-white/10">
                    <h4 className="text-accent font-black text-sm uppercase tracking-widest mb-2">Team</h4>
                    <p className="text-white/80">Collaborated with Avile Batwin on rapid engineering logic.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Awards;
