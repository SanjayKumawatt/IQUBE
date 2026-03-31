import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const ProcessAndCTA = () => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const competencies = [
    {
      num: "01",
      title: "System Architecture",
      desc: "We are translating complex advisory processes into structured system blueprints to minimize failure points."
    },
    {
      num: "02",
      title: "Data Engineering",
      desc: "The platform will feature pipelines designed to derive actionable insights efficiently from raw inputs."
    },
    {
      num: "03",
      title: "Automation Frameworks",
      desc: "We are engineering rule-driven logic to reduce manual intervention and dramatically enhance execution speed."
    }
  ];

  return (
    <div className="w-full font-sans bg-white">

      {/* Process Section */}
      <section
        ref={containerRef}
        className="py-20 md:py-32 px-4 md:px-12 bg-white"
      >
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 md:gap-16">

          {/* Left Content */}
          <div className="w-full lg:w-1/3 lg:sticky lg:top-32 h-fit">
            <span className="text-[#222B52] font-bold tracking-widest uppercase text-xs mb-4 block">
              Engineering Capabilities
            </span>

            <h2 className="text-3xl md:text-5xl font-extrabold text-[#222B52] leading-tight">
              What We Are Building.
            </h2>
          </div>

          {/* Right Content */}
          <div className="w-full lg:w-2/3 relative pl-6 md:pl-12">

            {/* Progress Line */}
            <div className="absolute top-0 bottom-0 left-2 md:left-4 w-[2px] bg-gray-200 rounded-full">
              <motion.div
                style={{ height: lineHeight }}
                className="w-full bg-[#222B52] rounded-full origin-top"
              />
            </div>

            <div className="space-y-12 md:space-y-20">
              {competencies.map((comp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="relative"
                >

                  {/* Dot */}
                  <div className="absolute left-[-6px] md:left-[-10px] top-2 w-4 h-4 rounded-full bg-white border-2 border-[#222B52] z-10"></div>

                  <div className="text-4xl md:text-6xl font-black text-gray-100 mb-2">
                    {comp.num}
                  </div>

                  <h3 className="text-xl md:text-2xl font-bold text-[#222B52] mb-3">
                    {comp.title}
                  </h3>

                  <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-xl">
                    {comp.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 px-4 md:px-12 bg-[#0B1120] relative overflow-hidden flex items-center justify-center">

        {/* Animated Rings */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <motion.div
            animate={{ scale: [1, 2], opacity: [0.5, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute w-48 h-48 md:w-64 md:h-64 border border-blue-500/30 rounded-full"
          />
          <motion.div
            animate={{ scale: [1, 2.5], opacity: [0.3, 0] }}
            transition={{ duration: 3, repeat: Infinity, delay: 1 }}
            className="absolute w-72 h-72 md:w-96 md:h-96 border border-blue-500/20 rounded-full"
          />
        </div>

        <div className="max-w-3xl mx-auto text-center relative z-10">

          <h2 className="text-3xl md:text-6xl font-extrabold text-white mb-6">
            Ready to Scale?
          </h2>

          <p className="text-gray-300 text-base md:text-lg mb-10">
            Build digital infrastructure designed for durability, security, and the next decade of growth.
          </p>

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              to="/reach-us"
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-white text-[#0B1120] text-sm font-bold py-4 px-8 rounded shadow-lg"
            >
              START YOUR PROJECT
              <ArrowRight className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </motion.div>

        </div>
      </section>

    </div>
  );
};

export default ProcessAndCTA;