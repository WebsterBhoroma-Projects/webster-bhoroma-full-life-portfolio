
import React from 'react';
import { ApproachCard } from '../types';

const About: React.FC = () => {
  const approaches: ApproachCard[] = [
    {
      title: 'The Technical Gap',
      content: 'I specialize in identifying the disconnect between technical changes and user needs. I don\'t just write code; I create prototypes that explain solutions visually and functionally.',
      icon: 'fa-bullseye'
    },
    {
      title: 'Network & Soft Skills',
      content: 'With an Advanced Diploma in Communication Networks (WSU), I understand the backbone of connectivity. Combined with my dev skills, I build applications that are network-efficient and scalable.',
      icon: 'fa-network-wired'
    },
    {
      title: 'Proven Impact',
      content: 'My academic projects weren\'t just for grades. My WRC-funded agri-tech platform was so successful it funded my postgraduate studies. I build things that work in the real world.',
      icon: 'fa-award'
    }
  ];

  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16 md:mb-24">
          <h2 className="text-4xl md:text-6xl font-black text-primary mb-6">My Approach</h2>
          <div className="w-24 h-2 bg-accent mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {approaches.map((item, index) => (
            <div 
              key={index} 
              className="bg-gray-50 p-8 md:p-12 rounded-[2.5rem] border-2 border-transparent hover:border-accent transition-all duration-500 shadow-sm hover:shadow-2xl group flex flex-col items-center text-center"
            >
              <div className="w-20 h-20 bg-primary text-accent rounded-3xl flex items-center justify-center text-3xl mb-8 transform group-hover:rotate-12 transition-transform duration-500 shadow-lg">
                <i className={`fas ${item.icon}`}></i>
              </div>
              <h3 className="text-2xl font-black text-gray-900 mb-6">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed text-lg font-medium">
                {item.content}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
