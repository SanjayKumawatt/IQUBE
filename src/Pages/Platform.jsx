import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Database, Workflow, FileBarChart, Shield, ArrowRight } from 'lucide-react';

const Platform = () => {
  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const platformModules = [
    {
      id: "01",
      icon: <Database size={32} className="text-[#FA6A2E]" />,
      title: "Central Data Engine",
      desc: "Right now, consulting files are scattered. We are building a core database that will securely ingest and store all your fragmented project inputs into one single, organized structure."
    },
    {
      id: "02",
      icon: <Workflow size={32} className="text-[#FA6A2E]" />,
      title: "Logic & Automation",
      desc: "The platform will feature custom workflow engines. Once deployed, these tools aim to automate repetitive administrative steps, so your team can focus entirely on advisory work."
    },
    {
      id: "03",
      icon: <FileBarChart size={32} className="text-[#FA6A2E]" />,
      title: "Structured Output",
      desc: "Raw data is useless without structure. Our future modules are being engineered to automatically translate your centralized data into clear, readable internal reports."
    }
  ];

  return (
    <div className="w-full font-sans bg-white  overflow-hidden">
      
      {/* SECTION 1: Unique Opener (Focus on Architecture, not just "Services") */}
      <section className="py-24 px-6 lg:px-12 bg-white relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8 }} 
            className="w-full lg:w-1/2"
          >
            <span className="text-[#222B52] font-bold tracking-widest uppercase text-xs mb-6 flex items-center gap-2">
              The Core Architecture
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#222B52] leading-[1.1] tracking-tight mb-8">
              Engineered For Deep Operational Stability.
            </h1>
            <p className="text-gray-600 text-lg leading-relaxed font-medium mb-6">
              IQUBE CONSULTING (OPC) PRIVATE LIMITED is a startup that does not build surface-level apps. We are actively constructing a heavy-duty backend framework.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              When our system goes live, it will serve as the digital foundation for your daily management workflows, designed to handle complex data without breaking or slowing down.
            </p>
          </motion.div>

          <div className="w-full lg:w-1/2 relative">
            {/* Advanced Clip-Path Image Reveal */}
            <motion.div 
              initial={{ clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)" }}
              whileInView={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.77, 0, 0.175, 1] }}
              className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3] bg-gray-200"
            >
              <img 
                src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=1200" 
                alt="Server and infrastructure architecture" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#222B52] mix-blend-multiply opacity-30"></div>
            </motion.div>

            {/* Floating Tech Badge */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="absolute -top-6 -right-6 lg:-right-10 bg-white p-6 rounded-xl shadow-xl border border-gray-100 flex items-center gap-4 z-20"
            >
              <div className="bg-blue-50 text-blue-600 p-3 rounded-full">
                <Shield size={24} />
              </div>
              <div>
                <p className="text-[#222B52] font-extrabold text-sm uppercase tracking-wide">Secure Framework</p>
                <p className="text-gray-500 text-xs font-medium">In Development</p>
              </div>
            </motion.div>
          </div>

        </div>
      </section>

      {/* SECTION 2: The Modules (Numbered Architectural Blocks) */}
      <section className="py-24 px-6 lg:px-12 bg-gray-50 border-t border-gray-100 relative overflow-hidden">
        {/* Decorative Grid Background */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.02]">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-20"
          >
            <h2 className="text-3xl lg:text-5xl font-extrabold text-[#222B52] tracking-tight mb-6">
              Platform Modules Under Construction.
            </h2>
            <p className="text-gray-600 text-lg font-medium">
              We are breaking down the consulting process into three distinct technological layers.
            </p>
          </motion.div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
            {platformModules.map((module, index) => (
              <motion.div 
                key={index}
                variants={itemVariants}
                className="bg-white rounded-xl p-10 border border-gray-200 shadow-sm hover:shadow-2xl transition-all duration-500 relative group overflow-hidden"
              >
                {/* Background Hover Accent */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gray-50 rounded-bl-full -z-10 group-hover:bg-[#222B52]/5 transition-colors duration-500"></div>

                <div className="text-6xl font-black text-gray-100 mb-8 leading-none group-hover:text-gray-200 transition-colors">
                  {module.id}
                </div>
                
                <div className="mb-6 flex items-center justify-between">
                  <h3 className="text-2xl font-bold text-[#222B52]">{module.title}</h3>
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm border border-gray-100 group-hover:border-[#FA6A2E]/30 group-hover:scale-110 transition-all">
                    {module.icon}
                  </div>
                </div>
                
                <p className="text-gray-600 text-base leading-relaxed font-medium">
                  {module.desc}
                </p>

                {/* Bottom Active Line */}
                <div className="absolute bottom-0 left-0 w-0 h-1 bg-[#FA6A2E] group-hover:w-full transition-all duration-500 ease-out"></div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* SECTION 3: Technical Standards / Commitment */}
      <section className="py-24 px-6 lg:px-12 bg-white">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12 bg-[#222B52] p-10 lg:p-16 rounded-2xl shadow-2xl relative overflow-hidden">
          
          {/* Abstract Pulse Animation inside card */}
          <motion.div 
            animate={{ scale: [1, 1.5, 1], opacity: [0.1, 0.2, 0.1] }} 
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500 rounded-full blur-[100px] pointer-events-none"
          ></motion.div>

          <div className="w-full md:w-2/3 relative z-10">
            <span className="text-[#FA6A2E] font-bold tracking-widest uppercase text-xs mb-4 block">Our Engineering Promise</span>
            <h3 className="text-3xl md:text-4xl font-extrabold text-white mb-6 leading-tight">
              Strict Security Guidelines Before Launch.
            </h3>
            <p className="text-gray-300 text-lg leading-relaxed">
              We understand that management advisory involves highly sensitive data. We are committed to applying appropriate, enterprise-grade security measures and data encryption rules the moment this platform goes live. 
            </p>
          </div>

          <div className="w-full md:w-1/3 flex justify-center md:justify-end relative z-10">
            <div className="w-32 h-32 rounded-full border border-white/20 flex items-center justify-center p-4">
              <div className="w-full h-full rounded-full border border-white/40 border-t-transparent animate-spin"></div>
              <Shield size={40} className="text-white absolute" strokeWidth={1.5} />
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 4: Final CTA */}
      <section className="py-24 px-6 lg:px-12 bg-gray-50 border-t border-gray-200">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#222B52] tracking-tight mb-6">
            Help Shape The Architecture.
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-10 max-w-2xl mx-auto font-medium">
            Our startup is finalizing the core modules. Register your early interest to secure priority access to the platform upon our official rollout.
          </p>
          <Link 
            to="/reach-us"
            className="group inline-flex items-center justify-center gap-3 bg-[#222B52] text-white hover:bg-[#151a30] text-sm font-bold py-4 px-10 rounded-sm transition-all shadow-xl"
          >
            Register Early Interest
            <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

    </div>
  );
};

export default Platform;