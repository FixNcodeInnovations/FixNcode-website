'use client'
import React from 'react';
import { motion } from 'framer-motion';

const services = [
  {
    title: 'Web Development',
    description: 'Modern, scalable websites and web apps using the latest technologies.',
    icon: (
      <svg className="w-16 h-16 text-sky-600" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
      </svg>
    ),
    badge: 'Popular',
    badgeColor: 'bg-sky-100 text-sky-700',
  },
  {
    title: 'Mobile App Development',
    description: 'Cross-platform and native mobile apps for iOS and Android.',
    icon: (
      <svg className="w-16 h-16 text-green-600" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17 1.01L7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14z"/>
        <path d="M9 6h6v2H9z"/>
      </svg>
    ),
    badge: 'Trending',
    badgeColor: 'bg-green-100 text-green-700',
  },
  {
    title: 'NSSC Automotive',
    description: 'Professional car services including ECU remapping, basic and advanced maintenance.',
    icon: (
      <svg className="w-16 h-16 text-red-600" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.22.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/>
      </svg>
    ),
    badge: 'Automotive',
    badgeColor: 'bg-red-100 text-red-700',
  },
  {
    title: 'Graphic Design',
    description: 'Creative designs using Photoshop, Illustrator, and Figma for branding and marketing.',
    icon: (
      <svg className="w-16 h-16 text-purple-600" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
      </svg>
    ),
    badge: 'Creative',
    badgeColor: 'bg-purple-100 text-purple-700',
  },
  {
    title: 'UI/UX Design',
    description: 'User-centered design for delightful and effective digital experiences.',
    icon: (
      <svg className="w-16 h-16 text-pink-600" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
      </svg>
    ),
    badge: 'Design',
    badgeColor: 'bg-pink-100 text-pink-600',
  },
  {
    title: 'Cloud Solutions',
    description: 'Cloud migration, hosting, and scalable infrastructure for your business.',
    icon: (
      <svg className="w-16 h-16 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z"/>
      </svg>
    ),
    badge: 'Reliable',
    badgeColor: 'bg-blue-100 text-blue-700',
  },
  {
    title: 'E-commerce Development',
    description: 'Custom online stores and payment solutions to grow your business.',
    icon: (
      <svg className="w-16 h-16 text-yellow-600" fill="currentColor" viewBox="0 0 24 24">
        <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12L8.1 13h7.45c.75 0 1.41-.41 1.75-1.03L21.7 4H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/>
      </svg>
    ),
    badge: 'Trusted',
    badgeColor: 'bg-yellow-100 text-yellow-700',
  },
  {
    title: 'API Development',
    description: 'Robust and secure APIs for seamless integrations and automation.',
    icon: (
      <svg className="w-16 h-16 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
        <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z"/>
      </svg>
    ),
    badge: 'Secure',
    badgeColor: 'bg-gray-100 text-gray-700',
  },
  {
    title: 'DevOps & Automation',
    description: 'CI/CD, infrastructure as code, and workflow automation for efficiency.',
    icon: (
      <svg className="w-16 h-16 text-indigo-600" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
      </svg>
    ),
    badge: 'Efficient',
    badgeColor: 'bg-indigo-100 text-indigo-700',
  },
  {
    title: 'QA & Testing',
    description: 'Manual and automated testing to ensure quality and reliability.',
    icon: (
      <svg className="w-16 h-16 text-green-600" fill="currentColor" viewBox="0 0 24 24">
        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
      </svg>
    ),
    badge: 'Quality',
    badgeColor: 'bg-green-100 text-green-700',
  },
  {
    title: 'IT Consulting',
    description: 'Expert advice to help you make the best technology decisions.',
    icon: (
      <svg className="w-16 h-16 text-purple-600" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
      </svg>
    ),
    badge: 'Expert',
    badgeColor: 'bg-purple-100 text-purple-700',
  },
  {
    title: 'AI & Machine Learning',
    description: 'Intelligent solutions powered by artificial intelligence and data science.',
    icon: (
      <svg className="w-16 h-16 text-sky-600" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
      </svg>
    ),
    badge: 'Innovative',
    badgeColor: 'bg-sky-100 text-sky-700',
  },
];

const OurServices = () => {
  const featuredService = services.find((service) => service.title === 'NSSC Automotive') || services[0];
  const sideServices = services.filter((service) => service.title !== featuredService.title).slice(0, 4);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.9
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const hoverVariants = {
    hover: {
      y: -10,
      scale: 1.05,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  };

  const iconVariants = {
    hover: {
      rotate: 360,
      scale: 1.1,
      transition: {
        duration: 0.6,
        ease: "easeInOut"
      }
    }
  };

  return (
    <section id="services" className="w-full max-w-6xl mx-auto my-12 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-8"
      >
        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3">OUR SERVICES</h2>
        <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto">
          From concept to completion, we deliver reliable and innovative services that improve performance and efficiency.
        </p>
      </motion.div>
      
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="bg-[#dce9f8] border border-white/70 rounded-[2rem] p-5 md:p-7 lg:p-8 grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        <motion.div
          variants={itemVariants}
          whileHover="hover"
          className="bg-white/75 rounded-2xl border border-white shadow-sm p-6"
        >
          <motion.div variants={iconVariants} className="mb-4">
            {featuredService.icon}
          </motion.div>
          <h3 className="text-2xl font-extrabold text-slate-900 mb-2">{featuredService.title}</h3>
          <p className="text-sm md:text-base text-gray-700 mb-4">{featuredService.description}</p>
          <div className="space-y-2 text-sm text-gray-700 mb-6">
            <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-sky-500" />Ensuring energy efficiency</div>
            <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-sky-500" />Automating systems and remote monitoring</div>
            <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-sky-500" />Fault detection and advanced reporting</div>
          </div>
          <div className="flex gap-3">
            <button className="px-5 py-2.5 rounded-full bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 transition-colors">Learn More</button>
            <button className="px-5 py-2.5 rounded-full border border-sky-300 bg-white text-sky-700 text-sm font-semibold hover:bg-sky-50 transition-colors">View More</button>
          </div>
        </motion.div>

        <div className="space-y-4">
        {sideServices.map((service, idx) => (
          <motion.div
            key={service.title}
            variants={itemVariants}
            whileHover="hover"
            className={`border transition-all duration-300 p-5 rounded-2xl ${
              idx === 0
                ? 'bg-sky-600 text-white border-sky-500 shadow-md'
                : 'bg-white/90 border-white shadow-sm hover:shadow-md'
            }`}
          >
            <h3 className={`text-base font-bold mb-1 ${idx === 0 ? 'text-white' : 'text-slate-900'}`}>{service.title}</h3>
            <p className={`text-sm ${idx === 0 ? 'text-sky-100' : 'text-gray-600'}`}>{service.description}</p>
            <button className={`mt-3 text-sm font-semibold ${idx === 0 ? 'text-white' : 'text-sky-700'}`}>
              Learn More →
            </button>
          </motion.div>
        ))}
        </div>
      </motion.div>
    </section>
  );
};

export default OurServices; 