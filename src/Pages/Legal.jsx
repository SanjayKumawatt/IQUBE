import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, Database, Lock, MapPin } from 'lucide-react';

const Legal = () => {
  // Simple fade-up animation for readable text blocks
  const blockVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="w-full font-sans bg-white pb-32">
      
      {/* Page Header */}
      <section className="py-20 px-6 lg:px-12 bg-gray-50 border-b border-gray-100">
        <div className="max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-[#222B52] font-bold tracking-[0.2em] uppercase text-xs mb-6 inline-flex items-center gap-2">
              <ShieldAlert size={16} className="text-[#FA6A2E]" />
              Regulatory & Compliance
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-[#222B52] leading-[1.1] tracking-tight mb-6">
              Structural Data Practices & Terms of Access.
            </h1>
            <p className="text-gray-600 text-lg leading-relaxed font-medium">
              IQUBE CONSULTING (OPC) PRIVATE LIMITED is a technology startup. This document outlines our engineering approach to data security, privacy intentions, and the terms of interacting with our upcoming platform.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Legal Content Body */}
      <section className="py-16 px-6 lg:px-12 bg-white">
        <div className="max-w-4xl mx-auto space-y-16">
          
          {/* Section 1: Data Collection Intentions */}
          <motion.div variants={blockVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }}>
            <div className="flex items-center gap-3 mb-6">
              <Database className="text-[#FA6A2E]" size={24} />
              <h2 className="text-2xl font-bold text-[#222B52]">1. Information Processing Intentions</h2>
            </div>
            <div className="space-y-4 text-gray-600 leading-relaxed font-medium text-base">
              <p>
                As we are currently in the development phase, the only data we actively collect is through our "Initiate Connection" forms. This includes basic contact parameters (Name, Email, Organization) strictly used to update you on our architectural progress and beta rollout.
              </p>
              <p>
                When our operational modules launch, the platform will be engineered to process and store your consulting workflows. All such data will remain strictly within your organizational environment. We will never sell, distribute, or leverage your client data for external advertising.
              </p>
            </div>
          </motion.div>

          {/* Section 2: Architectural Security */}
          <motion.div variants={blockVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }}>
            <div className="flex items-center gap-3 mb-6">
              <Lock className="text-[#FA6A2E]" size={24} />
              <h2 className="text-2xl font-bold text-[#222B52]">2. Architectural Security Principles</h2>
            </div>
            <div className="space-y-4 text-gray-600 leading-relaxed font-medium text-base">
              <p>
                Security is not a final step; it is our foundational requirement. We are building the backend framework with deep encryption standards.
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-4 text-gray-700">
                <li><strong className="text-[#222B52]">Data Isolation:</strong> Client architectures are being designed to prevent cross-contamination of database entries.</li>
                <li><strong className="text-[#222B52]">Access Control:</strong> Future deployments will utilize strict identity verification protocols.</li>
                <li><strong className="text-[#222B52]">No Black Boxes:</strong> We aim to provide total operational transparency regarding how your system logic is executed.</li>
              </ul>
            </div>
          </motion.div>

          {/* Section 3: Terms of Early Access */}
          <motion.div variants={blockVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }}>
            <h2 className="text-2xl font-bold text-[#222B52] mb-6">3. Terms of Platform Access</h2>
            <div className="space-y-4 text-gray-600 leading-relaxed font-medium text-base">
              <p>
                By registering your interest or requesting platform access, you acknowledge that IQUBE CONSULTING (OPC) PRIVATE LIMITED is actively engineering the software. 
              </p>
              <p>
                Any access granted during early rollout phases is provided on an "as-is" basis for testing and structural feedback. We reserve the right to modify the architecture, limit access, or update core functionalities as we stabilize the infrastructure for public launch.
              </p>
            </div>
          </motion.div>

          {/* Section 4: Contact & Jurisdiction */}
          <motion.div variants={blockVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} className="bg-gray-50 p-8 rounded-sm border border-gray-200">
            <div className="flex items-center gap-3 mb-6">
              <MapPin className="text-[#FA6A2E]" size={24} />
              <h2 className="text-xl font-bold text-[#222B52]">4. Corporate Jurisdiction & Contact</h2>
            </div>
            <p className="text-gray-600 leading-relaxed font-medium text-base mb-6">
              For any questions regarding our engineering practices, data compliance, or structural policies, please reach out to our team. These terms are governed by the applicable laws of our registered jurisdiction.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-[#222B52] font-bold uppercase tracking-widest text-xs mb-2">Registered Address</h3>
                <address className="text-gray-700 font-medium text-sm not-italic leading-relaxed">
                  No 18/2 Kamarajar Street,<br />
                  Krishnagiri Main Road,<br />
                  Tirupattur Bazaar, Vellore,<br />
                  Tirupattur, Tamil Nadu,<br />
                  India, 635602
                </address>
              </div>
              <div>
                <h3 className="text-[#222B52] font-bold uppercase tracking-widest text-xs mb-2">Direct Communications</h3>
                <p className="text-[#FA6A2E] font-bold text-sm">
                  contact@iqubeconsulting.in
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </section>
    </div>
  );
};

export default Legal;