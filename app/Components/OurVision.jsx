'use client'
import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const OurVision = () => {
  const highlights = [
    'Innovation-led engineering and software delivery',
    'Reliable execution from concept to deployment',
    'Cross-industry expertise with scalable solutions',
    'Long-term support and strategic partnerships',
  ];

  return (
    <section id="vision" className="w-full py-12 md:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-3">
            ABOUT US
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto">
            An engineering and technology company focused on practical, high-impact solutions for modern organizations.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="bg-[#dce9f8] border border-white/70 rounded-[2rem] p-6 md:p-8 lg:p-10 shadow-sm"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 items-center">
            <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=2070&auto=format&fit=crop"
                alt="Company engineering and project delivery"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            <div>
              <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-3">About FixNCode Innovations</h3>
              <p className="text-gray-700 mb-5 leading-relaxed">
                We deliver integrated engineering, IT, and digital solutions that help businesses move from concept
                to execution with confidence. Our team combines technical depth with practical field experience.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {highlights.map((item) => (
                  <div key={item} className="flex items-start gap-2">
                    <span className="mt-1 h-2.5 w-2.5 rounded-full bg-sky-500" />
                    <span className="text-sm text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <button className="px-6 py-2.5 rounded-full bg-sky-600 text-white font-semibold hover:bg-sky-700 transition-colors">
                  Learn More
                </button>
                <button className="px-6 py-2.5 rounded-full border border-sky-300 text-sky-700 font-semibold bg-white/70 hover:bg-white transition-colors">
                  View More
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-10 bg-sky-600 rounded-3xl p-8 lg:p-12 text-center text-white"
        >
          <h3 className="text-2xl lg:text-3xl font-bold mb-4">
            Ready to Transform Your Business?
          </h3>
          <p className="text-sky-100 mb-8 max-w-2xl mx-auto">
            Let's work together to bring your vision to life with cutting-edge technology solutions that drive real results.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-white text-sky-600 rounded-full font-semibold shadow-lg hover:bg-gray-50 hover:shadow-xl transition-all duration-300"
          >
            Get Started Today
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default OurVision; 