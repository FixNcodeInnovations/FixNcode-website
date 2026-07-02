'use client'
import React, { useState } from 'react';
import { assets } from '../../assets/assets';
import Image from 'next/image';
import { motion } from 'framer-motion';

// SVGs for project types
const EcommerceSVG = () => (
  <svg viewBox="0 0 64 64" fill="none" className="w-full h-full object-cover bg-orange-50">
    <rect x="8" y="16" width="48" height="32" rx="4" fill="#FDBA74"/>
    <rect x="16" y="24" width="32" height="16" rx="2" fill="#FFF"/>
    <circle cx="20" cy="48" r="4" fill="#F59E42"/>
    <circle cx="44" cy="48" r="4" fill="#F59E42"/>
    <rect x="24" y="32" width="16" height="4" rx="2" fill="#FDBA74"/>
  </svg>
);
const BankingSVG = () => (
  <svg viewBox="0 0 64 64" fill="none" className="w-full h-full object-cover bg-sky-50">
    <rect x="12" y="24" width="40" height="24" rx="4" fill="#38BDF8"/>
    <rect x="20" y="32" width="24" height="8" rx="2" fill="#FFF"/>
    <circle cx="32" cy="44" r="3" fill="#0EA5E9"/>
    <rect x="28" y="28" width="8" height="4" rx="2" fill="#38BDF8"/>
  </svg>
);
const ChatbotSVG = () => (
  <svg viewBox="0 0 64 64" fill="none" className="w-full h-full object-cover bg-blue-50">
    <rect x="12" y="20" width="40" height="24" rx="12" fill="#60A5FA"/>
    <ellipse cx="24" cy="32" rx="4" ry="5" fill="#FFF"/>
    <ellipse cx="40" cy="32" rx="4" ry="5" fill="#FFF"/>
    <rect x="28" y="40" width="8" height="4" rx="2" fill="#60A5FA"/>
  </svg>
);
const AnalyticsSVG = () => (
  <svg viewBox="0 0 64 64" fill="none" className="w-full h-full object-cover bg-indigo-50">
    <rect x="16" y="32" width="6" height="16" rx="2" fill="#6366F1"/>
    <rect x="28" y="24" width="6" height="24" rx="2" fill="#6366F1"/>
    <rect x="40" y="40" width="6" height="8" rx="2" fill="#6366F1"/>
    <rect x="10" y="50" width="44" height="4" rx="2" fill="#A5B4FC"/>
  </svg>
);
const HealthcareSVG = () => (
  <svg viewBox="0 0 64 64" fill="none" className="w-full h-full object-cover bg-green-50">
    <rect x="20" y="20" width="24" height="24" rx="8" fill="#34D399"/>
    <rect x="30" y="28" width="4" height="16" rx="2" fill="#FFF"/>
    <rect x="24" y="36" width="16" height="4" rx="2" fill="#FFF"/>
  </svg>
);

const projects = [
  {
    title: 'MCS SurveyPro',
    description: 'A comprehensive survey management system for data collection and analysis with advanced reporting features.',
    image: assets.survey_pro,
    progress: 100,
    accent: 'border-purple-400',
    bar: 'bg-purple-500',
    status: 'Completed',
    isAsset: true,
    tools: ['React', 'Node.js', 'MongoDB', 'Express', 'Chart.js'],
    siteUrl: 'https://www.mcssurveytool.org/'
  },
  {
    title: 'FixNCode',
    description: 'Our official company website, showcasing our services, projects, and team with a modern, responsive design.',
    image: assets.website,
    progress: 100,
    accent: 'border-sky-400',
    bar: 'bg-sky-500',
    status: 'Completed',
    isAsset: true,
    tools: ['Next.js', 'React', 'Tailwind CSS', 'JavaScript'],
    siteUrl: '#'
  },
  {
    title: 'MCS Geospatial Consultants',
    description: 'Professional geospatial consulting services with advanced mapping and spatial analysis capabilities.',
    image: assets.MCS,
    progress: 100,
    accent: 'border-green-400',
    bar: 'bg-green-500',
    status: 'Completed',
    isAsset: true,
    tools: ['React', 'Node.js', 'PostgreSQL', 'GIS Tools', 'Mapping APIs'],
    siteUrl: 'https://mcsgscmw.online/'
  },
  {
    title: 'Mobile Banking App',
    description: 'A cross-platform app for seamless banking and money transfers.',
    image: BankingSVG,
    progress: 80,
    accent: 'border-sky-500',
    bar: 'bg-sky-500',
    status: 'In Progress',
    isSVG: true,
    tools: ['React Native', 'Firebase', 'TypeScript', 'Redux Toolkit'],
    siteUrl: '#'
  },
  {
    title: 'AI Chatbot',
    description: 'An intelligent chatbot for customer support and automation.',
    image: ChatbotSVG,
    progress: 75,
    accent: 'border-blue-400',
    bar: 'bg-blue-500',
    status: 'In Progress',
    isSVG: true,
    tools: ['Python', 'TensorFlow', 'NLP', 'FastAPI', 'WebSocket'],
    siteUrl: '#'
  },
  {
    title: 'Analytics Dashboard',
    description: 'Real-time analytics and reporting dashboard for business intelligence.',
    image: AnalyticsSVG,
    progress: 90,
    accent: 'border-indigo-400',
    bar: 'bg-indigo-500',
    status: 'In Progress',
    isSVG: true,
    tools: ['React', 'D3.js', 'Node.js', 'MongoDB', 'Socket.io'],
    siteUrl: '#'
  },
  {
    title: 'Healthcare Management System',
    description: 'Comprehensive healthcare management solution for clinics and hospitals.',
    image: HealthcareSVG,
    progress: 60,
    accent: 'border-green-500',
    bar: 'bg-green-500',
    status: 'In Progress',
    isSVG: true,
    tools: ['React', 'Node.js', 'PostgreSQL', 'HIPAA Compliance', 'Telemedicine'],
    siteUrl: '#'
  }
];

const ProgressBar = ({ progress, bar }) => (
  <div className="w-full bg-gray-200 rounded-full h-3 mt-3">
    <motion.div
      initial={{ width: 0 }}
      whileInView={{ width: `${progress}%` }}
      transition={{ duration: 1, ease: "easeOut" }}
      viewport={{ once: true }}
      className={`h-3 rounded-full ${bar} transition-all duration-500`}
    />
  </div>
);

const OurProjects = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProjects = projects.filter(project =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.tools.some(tool => tool.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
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
      scale: 1.02,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  };

  const imageVariants = {
    hover: {
      scale: 1.1,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  };

  return (
    <section id="projects" className="w-full bg-gray-50 py-16">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-sky-600 mb-4">Our Projects</h2>
          <div className="w-24 h-1 bg-sky-600 mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Explore our portfolio of successful projects that showcase our expertise in delivering innovative solutions.
          </p>
        </motion.div>
        
        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <div className="max-w-md mx-auto">
            <div className="relative">
              <input
                type="text"
                placeholder="Search projects, tools, or descriptions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-3 pl-12 pr-4 text-gray-700 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent shadow-sm"
              />
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover="hover"
              className={`bg-white rounded-2xl shadow-lg hover:shadow-xl border-l-4 ${project.accent} transition-all duration-300 group cursor-pointer overflow-hidden`}
            >
              <motion.div
                variants={imageVariants}
                className="relative h-48 overflow-hidden flex items-center justify-center bg-gray-50"
              >
                {project.isAsset ? (
                  <Image
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    priority={idx === 0}
                  />
                ) : project.isSVG ? (
                  <div className="w-full h-full flex items-center justify-center">{project.image()}</div>
                ) : (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                )}
                <div className="absolute top-3 right-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    project.status === 'Completed' 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-blue-100 text-blue-700'
                  }`}>
                    {project.status}
                  </span>
                </div>
              </motion.div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-sky-600 transition-colors duration-300">{project.title}</h3>
                <p className="text-sm text-gray-600 mb-4 leading-relaxed">{project.description}</p>
                
                {/* Tools Used */}
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">Tools Used:</h4>
                  <div className="flex flex-wrap gap-1">
                    {project.tools.map((tool, toolIdx) => (
                      <motion.span
                        key={toolIdx}
                        whileHover={{ scale: 1.05 }}
                        className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md border border-gray-200 group-hover:bg-sky-100 group-hover:border-sky-300 group-hover:text-sky-700 transition-all duration-200"
                      >
                        {tool}
                      </motion.span>
                    ))}
                  </div>
                </div>

                <ProgressBar progress={project.progress} bar={project.bar} />
                <div className="flex justify-between items-center mt-2 mb-4">
                  <span className="text-xs text-gray-500">{project.progress}% Complete</span>
                  {project.progress === 100 && (
                    <span className="text-xs text-green-600 font-semibold">✓ Finished</span>
                  )}
                </div>

                {/* View Site Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    window.open(project.siteUrl, '_blank');
                  }}
                  className="w-full bg-sky-600 text-white py-2 px-4 rounded-lg hover:bg-sky-700 transition-colors duration-300 text-sm font-semibold"
                >
                  View Site
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default OurProjects; 