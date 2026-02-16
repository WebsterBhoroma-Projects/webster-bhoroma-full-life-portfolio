
import React from 'react';
import { Experience as ExperienceType } from '../types';

const Experience: React.FC = () => {
  const experiences: ExperienceType[] = [
    {
      company: "Khulani Office Solutions t/a NetK",
      role: "ISP Network Technician",
      period: "Late 2021 – Early 2023",
      description: "Operated as a core technician for an Internet Service Provider (ISP), specializing in high-performance wireless infrastructure and spectrum management.",
      achievements: [
        "Mastered Cambium devices and portals for advanced spectrum analysis and network troubleshooting.",
        "Managed device onboarding and complex network configurations to maintain high uptime.",
        "Executed precision installations at residential homes and critical base station nodes.",
        "Left voluntarily to upgrade educational qualifications, seeking deeper specialized IT knowledge."
      ],
      icon: "fa-satellite-dish"
    },
    {
      company: "Royal Connection",
      role: "System Admin & Technical Specialist",
      period: "2014 – 2018",
      description: "Spearheaded technical solutions for educational institutions, specializing in secure database integration and hardware maintenance.",
      achievements: [
        "Integrated Schools SA Saams network databases, enabling secure independent mark entry for teachers.",
        "Engineered security measures to prevent unauthorized access to financial and leave records.",
        "Maintained system integrity through regular patch updates, bug fixes, and infrastructure monitoring.",
        "Developed foundational skills in computer repairs and hardware maintenance.",
        "This role served as the primary motivation to formally study IT and pursue a career as a Solutions Architect."
      ],
      icon: "fa-server"
    }
  ];

  return (
    <section className="py-24 md:py-32 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col lg:flex-row items-center justify-between mb-20 gap-8">
          <div className="text-center lg:text-left">
            <h2 className="text-4xl md:text-6xl font-black text-primary mb-6">Professional Journey</h2>
            <p className="text-gray-500 text-xl font-medium max-w-2xl">
              From hardware repairs to ISP field engineering and solution architecture.
            </p>
          </div>
          <div className="w-24 h-2 bg-accent rounded-full hidden lg:block"></div>
        </div>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <div 
              key={index} 
              className="group bg-white rounded-[3rem] p-8 md:p-12 shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full translate-x-10 -translate-y-10 group-hover:scale-150 transition-transform duration-700"></div>
              
              <div className="flex flex-col lg:flex-row gap-10 relative z-10">
                <div className="shrink-0">
                  <div className="w-20 h-20 md:w-24 md:h-24 bg-primary text-accent rounded-3xl flex items-center justify-center text-3xl md:text-4xl shadow-xl transform group-hover:-rotate-6 transition-transform">
                    <i className={`fas ${exp.icon}`}></i>
                  </div>
                </div>
                
                <div className="flex-grow">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                    <div>
                      <h3 className="text-2xl md:text-3xl font-black text-gray-900 group-hover:text-primary transition-colors">{exp.company}</h3>
                      <p className="text-accent font-black uppercase tracking-widest text-sm mt-1">{exp.role}</p>
                    </div>
                    <div className="bg-secondary/10 text-secondary px-6 py-2 rounded-full font-black text-sm whitespace-nowrap self-start md:self-center">
                      {exp.period}
                    </div>
                  </div>
                  
                  <p className="text-gray-600 text-lg mb-8 leading-relaxed font-medium">
                    {exp.description}
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {exp.achievements.map((achievement, i) => (
                      <div key={i} className="flex items-start gap-4 bg-gray-50 p-4 rounded-2xl border border-transparent group-hover:border-accent/10 transition-colors">
                        <div className="w-6 h-6 bg-accent rounded-full shrink-0 flex items-center justify-center text-[10px] text-primary mt-1">
                          <i className="fas fa-check"></i>
                        </div>
                        <p className="text-gray-700 font-medium text-sm leading-snug">{achievement}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
