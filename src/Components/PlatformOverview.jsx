import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Shield, Zap } from 'lucide-react';

const PlatformPillars = () => {
  const pillars = [
    {
      icon: <Layers size={32} strokeWidth={1.5} />,
      title: "Structured",
      subtitle: "before it is scaled",
      desc: "Building a solid architectural foundation is crucial before adding operational weight to your workflows."
    },
    {
      icon: <Shield size={32} strokeWidth={1.5} />,
      title: "Secure",
      subtitle: "before it is deployed",
      desc: "Security is an architectural requirement. We are building it directly into the core framework."
    },
    {
      icon: <Zap size={32} strokeWidth={1.5} />,
      title: "Efficient",
      subtitle: "before it is expanded",
      desc: "Optimization ensures resources and computational time are used effectively at any scale."
    }
  ];

  return (
    <section className="py-24 px-6 lg:px-12 bg-white font-sans border-t border-gray-100 relative overflow-hidden">
      
      {/* Floating background element */}
      <motion.div animate={{ rotate: 360 }} transition={{ duration: 50, repeat: Infinity, ease: "linear" }} className="absolute -top-[20%] -right-[10%] w-[800px] h-[800px] border-[1px] border-gray-100 rounded-full opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-[#222B52] font-bold tracking-[0.2em] uppercase text-xs mb-4 block">Our Engineering Philosophy</span>
          <h2 className="text-3xl lg:text-5xl font-extrabold text-[#222B52] tracking-tight mb-6">
            System Technology Must Be...
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {pillars.map((item, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="group relative bg-white p-10 rounded-xl border border-gray-200 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden cursor-default"
            >
              {/* Premium Top Highlight */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#222B52] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="text-[#222B52] mb-8 bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center group-hover:scale-110 group-hover:bg-[#222B52] group-hover:text-white transition-all duration-500">
                {item.icon}
              </div>
              <h3 className="text-2xl font-bold text-[#222B52] mb-1 relative z-10">{item.title}</h3>
              <p className="text-[#FA6A2E] font-bold text-xs uppercase tracking-wider mb-4 relative z-10">{item.subtitle}</p>
              <p className="text-gray-600 text-sm leading-relaxed relative z-10">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PlatformPillars;