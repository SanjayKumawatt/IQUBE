import React from 'react';
import { motion } from 'framer-motion';

const OurStory = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, x: -30, rotateX: 10 },
    visible: { 
      opacity: 1, 
      x: 0, 
      rotateX: 0, 
      transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } 
    }
  };

  return (
    <div className="w-full font-sans bg-white overflow-hidden relative">

      {/* Background Line (mobile safe) */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-[0.03] hidden md:block">
        <svg className="w-full h-full" preserveAspectRatio="none">
          <motion.path 
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2.5, ease: "easeInOut" }}
            d="M -100,200 Q 400,600 800,200 T 1800,400"
            stroke="#222B52" strokeWidth="4" fill="none"
          />
        </svg>
      </div>

      {/* SECTION 1 */}
      <section className="py-16 md:py-24 px-4 md:px-12 bg-white relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-10 md:gap-16">
          
          {/* TEXT */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }} 
            transition={{ duration: 0.8 }} 
            className="w-full lg:w-1/2"
          >
            <span className="text-[#222B52] font-bold tracking-widest uppercase text-xs mb-6 block">
              About The Startup
            </span>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#222B52] leading-[1.1] tracking-tight mb-6 md:mb-8">
              Corporate Overview.
            </h1>

            <p className="text-gray-600 text-base md:text-lg leading-relaxed font-medium mb-4 md:mb-6">
              IQUBE CONSULTING (OPC) PRIVATE LIMITED operates in the domain of digital infrastructure engineering, system design, and intelligent technology platform development.
            </p>

            <p className="text-gray-600 text-base md:text-lg leading-relaxed">
              The startup was founded with a singular objective: to contribute to the digital transformation of businesses by engineering dependable and scalable computing environments. We specialize in architecture-first engineering.
            </p>
          </motion.div>

          {/* IMAGE */}
          <div className="w-full lg:w-1/2 relative">
            
            <motion.div 
              initial={{ clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)" }}
              whileInView={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.77, 0, 0.175, 1] }}
              className="relative rounded-xl md:rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]"
            >
              <img 
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000" 
                alt="Architectural structure representing engineering" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#222B52] mix-blend-multiply opacity-20"></div>
            </motion.div>

            {/* QUOTE CARD FIX */}
            <motion.div 
              initial={{ opacity: 0, y: 50, x: -20 }}
              whileInView={{ opacity: 1, y: 0, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-6 lg:absolute lg:-bottom-10 lg:-left-10 w-full lg:w-[110%] bg-white/90 backdrop-blur-md p-6 md:p-10 rounded-xl border border-gray-100 shadow-[0_20px_50px_rgba(34,43,82,0.1)] z-20"
            >
              <div className="w-10 h-1 bg-[#FA6A2E] mb-6"></div>

              <p className="text-base md:text-lg text-[#222B52] font-medium leading-relaxed mb-6">
                "IQUBE CONSULTING was conceptualized to address the structural weaknesses often seen in rapidly built digital systems. The vision behind the startup is to promote disciplined engineering practices and sustainable digital infrastructure development."
              </p>

              <div>
                <h4 className="text-[#222B52] font-extrabold text-sm md:text-base uppercase tracking-wide">
                  Engineering Leadership
                </h4>
                <p className="text-gray-500 text-xs tracking-widest font-semibold mt-1">
                  IQUBE CONSULTING
                </p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* SECTION 2 */}
      <section className="mt-10 md:mt-20 py-20 md:py-32 px-4 md:px-12 relative overflow-hidden">

        {/* Background */}
        <div className="absolute inset-0 bg-[#222B52] z-0">
          <img 
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2000" 
            alt="Data network" 
            className="w-full h-full object-cover opacity-10"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#222B52] via-[#222B52]/90 to-[#222B52]"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">

          {/* Heading */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 md:mb-20 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-white/10 pb-6 md:pb-10"
          >
            <div>
              <h2 className="text-2xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-3 md:mb-4">
                Our Long-Term Direction
              </h2>
              <p className="text-gray-400 font-medium text-sm md:text-lg max-w-xl">
                The strategic engineering goals that guide our development architecture.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm border border-white/20 px-4 md:px-6 py-2 md:py-3 rounded-full">
              <p className="text-[#FA6A2E] font-bold tracking-widest uppercase text-xs">
                Active Goal: Standardized Deployment
              </p>
            </div>
          </motion.div>

          {/* Cards */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8"
          >
            {[
              "A builder of proprietary infrastructure management platforms", 
              "A developer of intelligent workflow automation tools", 
              "A provider of structured backend frameworks for emerging enterprises", 
              "A contributor to resilient, secure, and efficient digital ecosystems"
            ].map((item, index) => (
              <motion.div 
                key={index} 
                variants={cardVariants}
                whileHover={{ scale: 1.02 }}
                className="group flex items-center gap-4 md:gap-6 p-5 md:p-8 rounded-xl border border-white/10 bg-white/[0.02]"
              >
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <span className="text-[#FA6A2E] font-bold text-sm md:text-lg">
                    0{index + 1}
                  </span>
                </div>

                <p className="text-sm md:text-lg text-gray-200 font-medium leading-relaxed">
                  {item}
                </p>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </section>

    </div>
  );
};

export default OurStory;