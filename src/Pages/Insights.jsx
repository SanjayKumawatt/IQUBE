import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, FileText } from 'lucide-react';
import img1 from "../assets/platform.webp"

const Insights = () => {
  // Advanced Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  // Fresh Insight Data - NO past clients, NO dates, strictly perspective-led
  const insightsData = [
    {
      tag: "Industry Observation",
      title: "The Hidden Cost of Fragmented Advisory Data.",
      desc: "An analysis of why traditional spreadsheets fail to capture the complex relationships within modern management workflows.",
      // New Image: Abstract structured data
      img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800"
    },
    {
      tag: "Architecture",
      title: "Why We Are Building A Relational Foundation.",
      desc: "Our engineering perspective on moving away from flat file storage towards interconnected database environments for operational clarity.",
      // New Image: Abstract architectural lines/tech
      img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800"
    },
    {
      tag: "Workflow Logic",
      title: "Automating The Mundane: A Structural Approach.",
      desc: "Exploring the theory behind rule-driven automation and how our future modules aim to free up teams from repetitive administrative tasks.",
      // New Image: Digital networks/nodes
      img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <div className="w-full font-sans bg-white overflow-hidden relative">
      
      {/* Animated Blueprint Background Trace (Subtle Engineering Vibe) */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-[0.03]">
        <svg className="w-full h-full" preserveAspectRatio="none">
          <motion.path 
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 3, ease: "easeInOut" }}
            d="M 0,100 L 300,300 L 600,100 L 900,400 L 1200,200 L 1500,500"
            stroke="#222B52" strokeWidth="2" fill="none"
          />
          <motion.path 
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 3.5, ease: "easeInOut", delay: 0.5 }}
            d="M 0,400 L 400,200 L 800,600 L 1200,100 L 1600,300"
            stroke="#FA6A2E" strokeWidth="1" fill="none" strokeDasharray="5,5"
          />
        </svg>
      </div>

      {/* SECTION 1: Insights Hero (Authoritative & Clean) */}
      <section className="py-24 px-6 lg:px-12 bg-gray-50 border-b border-gray-100 relative z-10">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#222B52] font-bold tracking-[0.2em] uppercase text-xs mb-6 inline-flex items-center gap-2">
              <BookOpen size={16} className="text-[#FA6A2E]" />
              Engineering Perspectives
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-[#222B52] leading-[1.05] tracking-tight mb-8 max-w-4xl mx-auto">
              Observations Shaping Our Architecture.
            </h1>
            <p className="text-gray-600 text-lg leading-relaxed font-medium max-w-3xl mx-auto">
              IQUBE CONSULTING (OPC) PRIVATE LIMITED is an engineering startup actively building a new digital foundation. Read our thoughts on industry bottlenecks and the structural logic driving our software development.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: Featured Insight (Clip-Path Reveal & Unique Image) */}
      <section className="py-24 px-6 lg:px-12 bg-white relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16 group cursor-pointer">
            
            <div className="w-full lg:w-3/5 relative overflow-hidden rounded-sm shadow-2xl aspect-[16/9] lg:aspect-[4/3]">
              <motion.div 
                initial={{ clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)" }}
                whileInView={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: [0.77, 0, 0.175, 1] }}
                className="w-full h-full"
              >
                {/* New Image: Dark, abstract structural blocks */}
                <img 
                  src={img1} 
                  alt="Abstract engineering blocks" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-[#222B52] mix-blend-multiply opacity-30 transition-opacity duration-500 group-hover:opacity-10"></div>
              </motion.div>
            </div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="w-full lg:w-2/5"
            >
              <span className="inline-block px-3 py-1 bg-gray-50 text-[#FA6A2E] font-bold text-xs uppercase tracking-[0.2em] rounded-sm mb-6 border border-gray-200">
                Core Philosophy
              </span>
              <h2 className="text-3xl lg:text-4xl font-extrabold text-[#222B52] leading-tight mb-6 group-hover:text-[#FA6A2E] transition-colors duration-300">
                The Shift From Patchwork Tools To Engineered Environments.
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed font-medium mb-8">
                A deep dive into why relying on disconnected software creates operational drag, and how a unified, purpose-built architecture plans to solve this structural deficit.
              </p>
             
            </motion.div>

          </div>
        </div>
      </section>

      {/* SECTION 3: Insights Grid */}
      <section className="py-24 px-6 lg:px-12 bg-gray-50 border-t border-gray-100 relative z-10">
        <div className="max-w-7xl mx-auto">
          
          <div className="mb-16 border-b border-gray-200 pb-6 flex items-center justify-between">
            <h3 className="text-2xl font-extrabold text-[#222B52] tracking-tight">Recent Observations</h3>
            <FileText size={24} className="text-[#FA6A2E]" />
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
          >
            {insightsData.map((post, index) => (
              <motion.div 
                key={index}
                variants={itemVariants}
                className="group cursor-pointer bg-white rounded-sm border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden flex flex-col h-full"
              >
                {/* Image Wrapper */}
                <div className="w-full aspect-[16/10] overflow-hidden relative">
                  <img 
                    src={post.img} 
                    alt={post.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out grayscale-[20%] group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-[#222B52] opacity-10 group-hover:opacity-0 transition-opacity duration-500"></div>
                </div>
                
                {/* Content Wrapper */}
                <div className="p-8 flex flex-col flex-grow">
                  <span className="text-[#FA6A2E] font-bold text-xs uppercase tracking-[0.2em] mb-4 block">
                    {post.tag}
                  </span>
                  <h4 className="text-xl font-bold text-[#222B52] leading-snug mb-4 group-hover:text-[#FA6A2E] transition-colors duration-300">
                    {post.title}
                  </h4>
                  <p className="text-gray-600 text-sm leading-relaxed mb-8 flex-grow font-medium">
                    {post.desc}
                  </p>
                  
                  {/* Decorative read link */}
                  <div className="w-full h-[1px] bg-gray-100 mb-4 relative">
                    <div className="absolute top-0 left-0 w-0 h-full bg-[#222B52] group-hover:w-full transition-all duration-500 ease-out"></div>
                  </div>
                  
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </section>

      {/* SECTION 4: Dark Radar Pulse CTA */}
      <section className="py-32 px-6 lg:px-12 bg-[#0B1120] relative overflow-hidden flex items-center justify-center min-h-[50vh]">
        {/* Animated Radar/Pulse Rings */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
          <motion.div animate={{ scale: [1, 2], opacity: [0.3, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeOut" }} className="absolute w-64 h-64 border border-[#FA6A2E]/30 rounded-full"></motion.div>
          <motion.div animate={{ scale: [1, 2.5], opacity: [0.1, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeOut", delay: 1 }} className="absolute w-96 h-96 border border-[#FA6A2E]/20 rounded-full"></motion.div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-6">
            Follow The Development.
          </h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-10 max-w-2xl mx-auto font-medium">
            Register your early interest to receive direct updates on our architectural progress, engineering insights, and future platform testing phases.
          </p>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="inline-block">
            <Link 
              to="/reach-us"
              className="group flex items-center justify-center gap-3 bg-white text-[#0B1120] text-sm font-bold py-5 px-12 rounded-sm shadow-[0_0_30px_rgba(255,255,255,0.1)] hover:shadow-[0_0_40px_rgba(250,106,46,0.3)] transition-all duration-300"
            >
              REQUEST PLATFORM ACCESS
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-2" />
            </Link>
          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default Insights;