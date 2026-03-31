import React from 'react';
import { motion } from 'framer-motion';
import { X, Check } from 'lucide-react';

const IndustryGap = () => {
  const currentChallenges = [
    "Fragmented systems causing operational delays.",
    "Manual reporting processes lacking structure.",
    "Siloed communication environments.",
    "No standardized deployment assets."
  ];

  const plannedSolutions = [
    "A structured, proprietary infrastructure platform.",
    "Intelligent workflow automation tools.",
    "Secure environments with synchronized accessibility.",
    "A resilient backend framework."
  ];

  return (
    <section className="py-24 px-6 lg:px-12 bg-gray-50 font-sans relative">
      <div className="max-w-7xl mx-auto">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-[#222B52] font-bold tracking-[0.2em] uppercase text-xs mb-4 block">The Strategic Shift</span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#222B52] tracking-tight mb-6">
            Stop Patching. Start Engineering.
          </h2>
        </div>

        <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          
          {/* Central Glowing Divider (Desktop Only) */}
          <div className="hidden lg:block absolute top-0 bottom-0 left-1/2 w-[1px] bg-gray-200 -translate-x-1/2">
            <motion.div 
              initial={{ height: 0 }}
              whileInView={{ height: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="w-full bg-gradient-to-b from-transparent via-[#222B52] to-transparent shadow-[0_0_15px_rgba(34,43,82,0.5)]"
            />
          </div>

          {/* Left Side: The Problem */}
          <motion.div 
            initial={{ opacity: 0, x: -50, rotateY: -10 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            style={{ perspective: 1000 }}
            className="bg-white rounded-2xl p-8 sm:p-12 border border-gray-200 shadow-md"
          >
            <div className="mb-8 border-b border-gray-100 pb-6">
              <h3 className="text-2xl font-bold text-[#222B52] mb-2">The Surface-Level Approach</h3>
              <p className="text-gray-500 text-sm">The current state of consulting infrastructure.</p>
            </div>
            <div className="space-y-6">
              {currentChallenges.map((text, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="mt-1 bg-red-50 p-1.5 rounded-full text-red-500 shrink-0"><X size={14} strokeWidth={3} /></div>
                  <p className="text-gray-600 font-medium">{text}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Side: The Solution */}
          <motion.div 
            initial={{ opacity: 0, x: 50, rotateY: 10 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ perspective: 1000 }}
            className="bg-[#222B52] rounded-2xl p-8 sm:p-12 shadow-[0_20px_50px_rgba(34,43,82,0.25)] relative overflow-hidden"
          >
            {/* Abstract Glow in corner */}
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#FA6A2E] opacity-10 rounded-full blur-[80px]"></div>

            <div className="mb-8 border-b border-white/10 pb-6 relative z-10">
              <h3 className="text-2xl font-bold text-white mb-2">The Architecture-First Approach</h3>
              <p className="text-gray-400 text-sm">The foundational systems we will deploy.</p>
            </div>
            <div className="space-y-6 relative z-10">
              {plannedSolutions.map((text, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="mt-1 bg-[#FA6A2E]/20 p-1.5 rounded-full text-[#FA6A2E] shrink-0"><Check size={14} strokeWidth={3} /></div>
                  <p className="text-gray-200 font-medium">{text}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default IndustryGap;