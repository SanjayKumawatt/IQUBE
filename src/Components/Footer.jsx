import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import logo2 from '../assets/logo2.png'

const Footer = () => {
  // Staggered animation for grid items
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] } }
  };

  // Line drawing animation
  const lineVariants = {
    hidden: { scaleX: 0 },
    visible: { scaleX: 1, transition: { duration: 1.5, ease: "easeInOut" } }
  };

  return (
    <footer className="w-full bg-[#0B1120] font-sans pt-24 pb-12 px-6 lg:px-12 relative overflow-hidden">

      {/* Subtle Background Grid Pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Top Section: Large Brand Statement */}
        <div className="mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight max-w-4xl leading-tight"
          >
            Architecting The Foundation Of Modern Workflows.
          </motion.h2>
        </div>

        {/* Animated Divider */}
        <motion.div
          variants={lineVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="w-full h-[1px] bg-white/10 origin-left mb-20"
        ></motion.div>

        {/* Middle Section: Info & Links Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-20"
        >
          {/* Brand & Identity */}
          <motion.div variants={itemVariants} className="flex flex-col">
            <div className='flex items-center gap-2'>
              <img src={logo2} className='h-13 mb-5' alt="" />
              <div className="flex items-baseline space-x-1 mb-6">
                <span className="text-3xl font-extrabold text-white tracking-tight">IQUBE</span>
                <span className="w-2 h-2 rounded-full bg-[#FA6A2E] mb-1"></span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed font-medium">
              IQUBE CONSULTING (OPC) PRIVATE LIMITED is a technology startup engineering structured, scalable, and resilient digital environments for complex workflows.
            </p>
          </motion.div>

          {/* Registered Address */}
          <motion.div variants={itemVariants} className="flex flex-col">
            <h3 className="text-white font-bold tracking-[0.2em] uppercase text-xs mb-6">
              Registered Office
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed font-medium">
              No 18/2 Kamarajar Street,<br />
              Krishnagiri Main Road,<br />
              Tirupattur Bazaar, Vellore,<br />
              Tirupattur, Tamil Nadu,<br />
              India, 635602
            </p>
          </motion.div>

          {/* Contact Info (No Socials, Visible Email) */}
          <motion.div variants={itemVariants} className="flex flex-col">
            <h3 className="text-white font-bold tracking-[0.2em] uppercase text-xs mb-6">
              Direct Contact
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed font-medium mb-4">
              Connect with our startup team to discuss architectural requirements or request platform access.
            </p>
            {/* Email explicitly visible as per strict guidelines */}
            <div className="inline-block px-4 py-2 bg-white/5 border border-white/10 rounded-sm">
              <p className="text-white text-sm font-bold">
                Email: contact@iqubeconsulting.in
              </p>
            </div>
          </motion.div>

          {/* Navigation Links */}
          <motion.div variants={itemVariants} className="flex flex-col lg:items-end">
            <h3 className="text-white font-bold tracking-[0.2em] uppercase text-xs mb-6">
              Platform Architecture
            </h3>
            <nav className="flex flex-col space-y-4 lg:text-right">
              {['Home', 'Our Story', 'Platform', 'Reach Us'].map((item) => (
                <Link
                  key={item}
                  to={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '-')}`}
                  className="group relative text-gray-400 hover:text-white text-sm font-bold transition-colors w-fit lg:ml-auto block"
                >
                  <span className="relative z-10">{item}</span>
                  {/* Hover animated underline */}
                  <span className="absolute -bottom-1 left-0 lg:right-0 lg:left-auto w-0 h-[2px] bg-[#FA6A2E] transition-all duration-300 group-hover:w-full"></span>
                </Link>
              ))}
            </nav>
          </motion.div>
        </motion.div>

        {/* Animated Divider */}
        <motion.div
          variants={lineVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="w-full h-[1px] bg-white/10 origin-left mb-8"
        ></motion.div>

        {/* Bottom Section: Legal & Copyright (NO DATES) */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="flex flex-col md:flex-row justify-between items-center gap-6"
        >
          <p className="text-gray-500 text-xs font-medium text-center md:text-left uppercase tracking-wider">
            © IQUBE CONSULTING (OPC) PRIVATE LIMITED. All rights reserved.
          </p>

          <div className="flex items-center">
            <Link to="/legal" className="text-gray-400 hover:text-white text-xs font-bold uppercase tracking-[0.1em] transition-colors hover:underline underline-offset-4 decoration-[#FA6A2E]">
              Data Practices & Terms
            </Link>
          </div>
        </motion.div>

      </div>
    </footer>
  );
};

export default Footer;