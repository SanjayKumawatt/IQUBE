import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative w-full min-h-[90vh] bg-gray-50 overflow-hidden flex items-center font-sans border-b border-gray-200">
      
      {/* Purana Animated Background Canvas */}
      <div className="absolute inset-0 z-0 pointer-events-none">
         <motion.div
            animate={{ scale: [1, 1.1, 1], rotate: [0, 45, 0], borderRadius: ["10%", "30%", "10%"] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -top-20 -right-20 w-[600px] h-[600px] border-[1px] border-[#222B52] opacity-10"
         />
         <motion.div
            animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-gradient-to-tr from-[#222B52] to-transparent opacity-[0.04] rounded-full blur-3xl"
         />
         <motion.div
            animate={{ opacity: [0.1, 0.3, 0.1], scale: [1, 1.2, 1] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/3 right-1/4 w-40 h-40 bg-[#FA6A2E] opacity-20 rounded-full blur-[90px]"
         />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 w-full flex flex-col items-start justify-center py-20">
        
        {/* Startup Status Badge */}
        <div className="mb-8 inline-flex items-center space-x-3 border border-gray-200 bg-white px-4 py-2 rounded-md shadow-sm">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FA6A2E] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#FA6A2E]"></span>
          </span>
          <span className="text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-widest">
            Engineering Foundational Systems
          </span>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-4xl">
          <h1 className="text-5xl sm:text-6xl lg:text-[76px] font-extrabold text-[#222B52] leading-[1.05] tracking-tight mb-8">
            Architecture-First Engineering.
          </h1>
        </motion.div>
        
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="max-w-3xl">
          <p className="text-gray-600 text-lg lg:text-xl leading-relaxed mb-10 font-medium">
            IQUBE CONSULTING (OPC) PRIVATE LIMITED is a technology startup focused on designing structured, scalable, and resilient digital environments. We are actively constructing the deep backend frameworks that will form the operational backbone of modern consultancy.
          </p>
        </motion.div>
        
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }} className="flex flex-col sm:flex-row items-center gap-5 w-full sm:w-auto">
          <Link to="/reach-us" className="group relative inline-flex items-center justify-center w-full sm:w-auto px-10 py-4 font-bold text-white transition-all duration-300 bg-[#222B52] rounded-md hover:bg-[#151a30] shadow-md hover:shadow-xl">
            <span className="relative z-10 flex items-center gap-3">
              Request Platform Access
              <svg className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;