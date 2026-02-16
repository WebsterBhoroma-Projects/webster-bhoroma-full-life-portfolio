
import React from 'react';
import { Project } from '../types';

const Projects: React.FC = () => {
  const projects: Project[] = [
    {
      id: '1',
      title: 'Syalima Mthatha',
      description: 'A multilingual social media application linking commercial farmers, subsistence farmers, and government. Solved the "information silo" problem in the Mthatha area.',
      image: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      tags: ['WordPress', 'PHP', 'Multilingual'],
      link: 'https://dev-syalimamthatha.pantheonsite.io/',
      status: 'Live'
    },
    {
      id: '2',
      title: 'GConnect Network',
      description: 'Developed the corporate web presence for a Network Solutions Provider. Focused on professional presentation and service cataloging.',
      image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
      tags: ['Web Dev', 'UI/UX', 'Cloud'],
      link: 'http://gconnectnetworksolutions.com',
      status: 'Live'
    },
    {
      id: '3',
      title: 'UMP & WRC Farmer Network',
      description: 'A research-based social platform funded by the Water Research Commission. This project secured my funding for Advanced Diploma studies.',
      image: 'https://images.unsplash.com/photo-1533241242979-994363290680?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
      tags: ['Research', 'Social', 'Agri'],
      status: 'Archive'
    }
  ];

  return (
    <section className="py-24 md:py-32 bg-[#0d1520] text-white">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-black mb-6">Featured Projects</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-xl font-medium">
            Bridging technology and community needs through functional engineering.
          </p>
          <div className="w-24 h-2 bg-accent mx-auto rounded-full mt-8"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project) => (
            <div key={project.id} className="group relative flex flex-col bg-white/5 rounded-[3rem] overflow-hidden border border-white/10 hover:border-accent/50 transition-all duration-500 hover:shadow-[0_0_50px_rgba(255,202,40,0.15)]">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d1520] via-transparent to-transparent"></div>
                <div className={`absolute top-6 left-6 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest shadow-xl ${
                  project.status === 'Live' ? 'bg-green-500 text-white' : 'bg-gray-600 text-white'
                }`}>
                  {project.status}
                </div>
              </div>
              
              <div className="p-8 md:p-10 flex-grow flex flex-col">
                <h3 className="text-3xl font-black mb-4 group-hover:text-accent transition-colors">{project.title}</h3>
                <p className="text-gray-400 mb-8 line-clamp-3 text-lg font-medium leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-white/10 text-white/70 text-xs rounded-lg font-bold uppercase tracking-wider">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="mt-auto">
                  {project.link ? (
                    <a 
                      href={project.link} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="inline-flex items-center bg-accent text-primary px-6 py-3 rounded-2xl font-black text-sm uppercase tracking-widest hover:shadow-xl hover:-translate-y-1 transition-all duration-300 active:scale-95"
                    >
                      View Live Project 
                      <i className="fas fa-external-link-alt ml-3"></i>
                    </a>
                  ) : (
                    <div className="flex items-center gap-3 text-gray-500 font-bold italic">
                      <i className="fas fa-archive"></i>
                      Research Archive
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
