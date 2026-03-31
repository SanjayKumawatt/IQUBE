import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Mail, Send, CheckCircle2, Terminal } from 'lucide-react';

const ReachUs = () => {
  // Form States
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Handle Input Changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle Form Submission (Simulated API Call)
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate network delay (2 seconds)
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Reset form fields behind the scenes
      setFormData({ name: '', email: '', organization: '', message: '' });

      // Optional: Hide success message and show form again after 5 seconds
      setTimeout(() => setIsSuccess(false), 5000);
    }, 2000);
  };

  return (
    <div className="w-full font-sans bg-white overflow-hidden relative">
      
      {/* Background Tech Grid */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.02] z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      </div>

      {/* SECTION 1: Header */}
      <section className="py-20 px-6 lg:px-12 bg-gray-50 border-b border-gray-100 relative z-10">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-[#222B52] font-bold tracking-[0.2em] uppercase text-xs mb-6 inline-flex items-center gap-2">
              <Terminal size={16} className="text-[#FA6A2E]" />
              Platform Access & Inquiries
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-[#222B52] leading-[1.05] tracking-tight mb-8">
              Initiate A Connection.
            </h1>
            <p className="text-gray-600 text-lg leading-relaxed font-medium max-w-2xl mx-auto">
              Connect with the IQUBE startup team to register your early interest, discuss architectural requirements, or track our development progress.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: Contact Form & Info */}
      <section className="py-24 px-6 lg:px-12 bg-white relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* Left Column: Contact Details (Strict adherence to guidelines) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-5/12 flex flex-col justify-center"
          >
            <h2 className="text-3xl font-extrabold text-[#222B52] mb-8">
              Engineering Headquarters
            </h2>
            <p className="text-gray-600 font-medium leading-relaxed mb-12">
              We are currently engineering the core backend frameworks. Reach out directly through our official channels to establish a line of communication.
            </p>

            <div className="space-y-10">
              {/* Visible Email */}
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 bg-gray-50 rounded-sm border border-gray-200 flex items-center justify-center shrink-0 group-hover:bg-[#222B52] transition-colors duration-300">
                  <Mail className="text-[#FA6A2E] group-hover:text-white transition-colors duration-300" size={24} />
                </div>
                <div>
                  <h3 className="text-[#222B52] font-bold uppercase tracking-widest text-xs mb-2">Direct Email</h3>
                  <a href="mailto:contact@iqubeconsulting.in" className="text-gray-700 font-bold text-lg hover:text-[#FA6A2E] transition-colors">
                    contact@iqubeconsulting.in
                  </a>
                  <p className="text-gray-500 text-sm mt-1">For general inquiries and platform updates.</p>
                </div>
              </div>

              {/* Exact Address */}
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 bg-gray-50 rounded-sm border border-gray-200 flex items-center justify-center shrink-0 group-hover:bg-[#222B52] transition-colors duration-300">
                  <MapPin className="text-[#FA6A2E] group-hover:text-white transition-colors duration-300" size={24} />
                </div>
                <div>
                  <h3 className="text-[#222B52] font-bold uppercase tracking-widest text-xs mb-2">Registered Office</h3>
                  <address className="text-gray-700 font-medium text-base not-italic leading-relaxed">
                    No 18/2 Kamarajar Street,<br />
                    Krishnagiri Main Road,<br />
                    Tirupattur Bazaar, Vellore,<br />
                    Tirupattur, Tamil Nadu,<br />
                    India, 635602
                  </address>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: The Form with In-UI Success State */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:w-7/12"
          >
            <div className="bg-white p-8 md:p-12 rounded-sm border border-gray-200 shadow-xl relative overflow-hidden min-h-[500px] flex flex-col justify-center">
              
              <AnimatePresence mode="wait">
                {/* SUCCESS STATE (Shows when isSuccess is true) */}
                {isSuccess ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.5 }}
                    className="flex flex-col items-center justify-center text-center h-full absolute inset-0 bg-white z-20 px-8"
                  >
                    <motion.div 
                      initial={{ scale: 0 }} 
                      animate={{ scale: 1 }} 
                      transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                      className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mb-6"
                    >
                      <CheckCircle2 size={48} className="text-green-500" />
                    </motion.div>
                    <h3 className="text-3xl font-extrabold text-[#222B52] mb-4">Connection Logged.</h3>
                    <p className="text-gray-600 text-lg font-medium max-w-md">
                      Your request has been successfully recorded in our system. The engineering team will review your details and notify you upon platform rollout.
                    </p>
                  </motion.div>
                ) : (
                  
                  /* FORM STATE */
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6 relative z-10"
                  >
                    <div className="mb-8">
                      <h3 className="text-2xl font-bold text-[#222B52] mb-2">Request Access</h3>
                      <p className="text-gray-500 text-sm">Fill out the parameters below to register your interest.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="name" className="text-xs font-bold text-[#222B52] uppercase tracking-widest">Full Name</label>
                        <input 
                          type="text" 
                          id="name" 
                          name="name" 
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full bg-gray-50 border border-gray-200 text-gray-800 text-sm rounded-sm focus:ring-0 focus:border-[#FA6A2E] block p-4 transition-colors outline-none" 
                          placeholder="Your Name" 
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="email" className="text-xs font-bold text-[#222B52] uppercase tracking-widest">Email Address</label>
                        <input 
                          type="email" 
                          id="email" 
                          name="email" 
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full bg-gray-50 border border-gray-200 text-gray-800 text-sm rounded-sm focus:ring-0 focus:border-[#FA6A2E] block p-4 transition-colors outline-none" 
                          placeholder="john@organization.com" 
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="organization" className="text-xs font-bold text-[#222B52] uppercase tracking-widest">Organization Name (Optional)</label>
                      <input 
                        type="text" 
                        id="organization" 
                        name="organization" 
                        value={formData.organization}
                        onChange={handleChange}
                        className="w-full bg-gray-50 border border-gray-200 text-gray-800 text-sm rounded-sm focus:ring-0 focus:border-[#FA6A2E] block p-4 transition-colors outline-none" 
                        placeholder="Your Company Ltd." 
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="message" className="text-xs font-bold text-[#222B52] uppercase tracking-widest">System Requirements / Message</label>
                      <textarea 
                        id="message" 
                        name="message" 
                        rows="4" 
                        required
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full bg-gray-50 border border-gray-200 text-gray-800 text-sm rounded-sm focus:ring-0 focus:border-[#FA6A2E] block p-4 transition-colors outline-none resize-none" 
                        placeholder="Describe your current infrastructure bottlenecks..." 
                      ></textarea>
                    </div>

                    <button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="group relative w-full flex justify-center items-center gap-3 bg-[#0B1120] text-white font-bold text-sm py-5 px-8 rounded-sm overflow-hidden transition-all disabled:opacity-80 disabled:cursor-not-allowed"
                    >
                      {/* Button Hover Effect */}
                      <div className="absolute inset-0 w-0 bg-[#FA6A2E] transition-all duration-300 ease-out group-hover:w-full"></div>
                      
                      <span className="relative z-10 flex items-center gap-2">
                        {isSubmitting ? (
                          <>
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Processing Request...
                          </>
                        ) : (
                          <>
                            TRANSMIT DATA <Send size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                          </>
                        )}
                      </span>
                    </button>
                    
                    <p className="text-center text-xs text-gray-400 mt-4">
                      By submitting, you agree to our structural data practices.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>

            </div>
          </motion.div>

        </div>
      </section>
    </div>
  );
};

export default ReachUs;