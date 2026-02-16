
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section className="py-24 md:py-32 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-5xl md:text-7xl font-black text-primary mb-8 tracking-tight">
            Let's <span className="text-accent">Connect</span>
          </h2>
          <p className="text-gray-500 text-xl md:text-2xl font-medium leading-relaxed">
            I am currently open to opportunities in Network Engineering, Software Development, and Solution Architecture. Reach out through any of the channels below.
          </p>
          <div className="w-24 h-2 bg-accent mx-auto mt-10 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Email Card */}
          <a 
            href="mailto:bhoromawebster@gmail.com" 
            className="group flex flex-col items-center text-center gap-6 bg-white p-12 rounded-[3.5rem] shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
              <i className="fas fa-envelope text-8xl"></i>
            </div>
            <div className="w-20 h-20 bg-primary text-accent rounded-3xl flex items-center justify-center text-3xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-xl">
              <i className="fas fa-envelope"></i>
            </div>
            <div>
              <p className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] mb-2">Direct Email</p>
              <p className="text-2xl font-black text-primary break-all">bhoromawebster@gmail.com</p>
            </div>
            <div className="mt-4 text-accent font-bold flex items-center gap-2 group-hover:gap-4 transition-all">
              Send Message <i className="fas fa-arrow-right"></i>
            </div>
          </a>

          {/* GitHub Card */}
          <a 
            href="https://github.com/WebsterBhoroma-Projects" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="group flex flex-col items-center text-center gap-6 bg-white p-12 rounded-[3.5rem] shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
              <i className="fab fa-github text-8xl"></i>
            </div>
            <div className="w-20 h-20 bg-gray-900 text-white rounded-3xl flex items-center justify-center text-3xl group-hover:scale-110 group-hover:-rotate-6 transition-all duration-500 shadow-xl">
              <i className="fab fa-github"></i>
            </div>
            <div>
              <p className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] mb-2">Code Portfolio</p>
              <p className="text-2xl font-black text-primary">GitHub Profile</p>
            </div>
            <div className="mt-4 text-accent font-bold flex items-center gap-2 group-hover:gap-4 transition-all">
              View Repositories <i className="fas fa-arrow-right"></i>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
