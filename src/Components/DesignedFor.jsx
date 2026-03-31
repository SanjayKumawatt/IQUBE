import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Building2, LineChart, ArrowRight } from 'lucide-react';

const DesignedFor = () => {
  const audiences = [
    {
      icon: <Briefcase size={24} className="text-[#222B52]" />,
      title: "Solo Consultants",
      desc: "People who want to stop using simple spreadsheets and manage everything easily from one dashboard."
    },
    {
      icon: <Building2 size={24} className="text-[#222B52]" />,
      title: "Small Teams",
      desc: "Growing teams that will need a proper system to handle many projects at the same time without making mistakes."
    },
    {
      icon: <LineChart size={24} className="text-[#222B52]" />,
      title: "Business Advisors",
      desc: "Experts who will use our future tools to turn basic data into clear, useful reports for their clients."
    }
  ];

  return (
    <section className="py-24 px-6 lg:px-12 bg-white font-sans border-t border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
        
        <div className="w-full lg:w-1/2">
          <div className="mb-10">
            <span className="text-[#222B52] font-bold tracking-widest uppercase text-xs mb-4 block">Who Is It For?</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#222B52] tracking-tight mb-6 leading-[1.15]">
              Who Are We Building This For?
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed font-medium">
              IQUBE CONSULTING (OPC) PRIVATE LIMITED is a startup making this software for people who deal with a lot of data. Here is who will benefit from it when we are ready.
            </p>
          </div>

          <div className="space-y-8 mb-10">
            {audiences.map((item, index) => (
              <div key={index} className="flex gap-5 group">
                <div className="mt-1 bg-gray-50 w-12 h-12 rounded-lg flex items-center justify-center shrink-0 border border-gray-100 group-hover:bg-[#222B52] group-hover:text-white transition-colors">
                  <div className="group-hover:invert transition-all">{item.icon}</div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#222B52] mb-2">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>

        <div className="w-full lg:w-1/2 relative">
          <div className="absolute top-10 -left-10 w-full h-full bg-gray-100 rounded-2xl -z-10"></div>
          <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-square lg:aspect-[4/5] bg-gray-200">
            <img src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=1200" alt="Office" className="w-full h-full object-cover"/>
          </div>
        </div>

      </div>
    </section>
  );
};

export default DesignedFor;