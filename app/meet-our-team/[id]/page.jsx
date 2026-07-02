"use client";

import React from 'react';
import { team } from '../../../assets/assets';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '../../Components/Navbar';
import { motion } from "motion/react";

const PlaceholderAvatar = ({ name, size = "w-44 h-44" }) => {
  const initials = name.split(' ').map(n => n[0]).join('').toUpperCase();
  const colors = [
    'bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-pink-500', 
    'bg-indigo-500', 'bg-red-500', 'bg-yellow-500', 'bg-teal-500'
  ];
  const colorIndex = name.length % colors.length;
  return (
    <div className={`${size} rounded-full ${colors[colorIndex]} flex items-center justify-center text-white font-bold text-4xl shadow-lg`}>
      {initials}
    </div>
  );
};

const memberDescriptions = [
  "Sydeny is a visionary leader and expert developer with a passion for building robust, scalable solutions. With years of experience in both software and surveying, he brings a unique perspective to every project. As our CEO and Lead Developer, he oversees all technical operations and ensures the highest quality standards in our deliverables.",
  "Edward is a technology enthusiast and senior developer with deep expertise in full-stack development, machine learning, and cybersecurity. He is known for his innovative approach and dedication to quality. As our CTO, he leads our technical strategy and mentors the development team.",
  "Fahad is an IT specialist with a strong background in network administration, cybersecurity, and IT support. He ensures that all systems run smoothly and securely. His expertise in IT infrastructure and security protocols makes him an invaluable asset to our team.",
  "Norbet is an engineer and educator with a knack for curriculum development and mechanics. He is committed to fostering learning and technical excellence. His background in education and engineering brings a unique perspective to our projects.",
  "Chimwemwe is a highly skilled hardware and software technician with extensive experience in repairing laptops, phones, and various electronic gadgets. He specializes in both hardware maintenance and software troubleshooting, providing comprehensive device diagnostics and component replacement services. His expertise in data recovery and device optimization makes him the go-to expert for all gadget-related issues."
];

const teamPhones = {
  0: '0993698100', // Sydney
  1: '0990854388', // Edward
  2: '0991453044', // Fahad
  3: '0991640923', // Norbet
  4: '0991234567'  // Chimwemwe
};

const memberDetails = [
  {
    location: "Lilongwe, Malawi",
    languages: ["English", "Chichewa"],
    specialties: ["Software Development", "Surveying", "Project Management"]
  },
  {
    location: "Lilongwe, Malawi",
    languages: ["English", "Chichewa", "Spanish"],
    specialties: ["Full-Stack Development", "Machine Learning", "Cybersecurity"],
    portfolio: "https://my-portfolio-d7rs.onrender.com/"
  },
  {
    location: "Lilongwe, Malawi",
    languages: ["English", "Chichewa"],
    specialties: ["Network Administration", "Cybersecurity", "IT Support"]
  },
  {
    location: "Lilongwe, Malawi",
    languages: ["English", "Chichewa"],
    specialties: ["Mechanical Engineering", "Education", "Curriculum Development"]
  },
  {
    location: "Lilongwe, Malawi",
    languages: ["English", "Chichewa"],
    specialties: ["Hardware Repair", "Software Troubleshooting", "Device Diagnostics", "Data Recovery"]
  }
];

export default function TeamMemberPage({ params }) {
  const { id } = params;
  const member = team[parseInt(id, 10)];
  const details = memberDetails[parseInt(id, 10)];
  
  if (!member) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen flex items-center justify-center text-2xl text-red-600 px-4">Team member not found.</div>
      </>
    );
  }
  
  return (
    <>
      <Navbar />
      <section id="meet-our-team" className="min-h-screen w-full bg-white py-8 sm:py-12 md:py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-6 sm:mb-8 md:mb-10 flex items-center gap-3"
          >
            <Link href="/#meet-our-team" scroll={false} className="inline-flex items-center text-sky-600 hover:text-sky-800 font-semibold text-base sm:text-lg transition-colors">
              <svg className="w-5 h-5 sm:w-7 sm:h-7 mr-2" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              Back to Team
            </Link>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-2xl sm:rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 p-4 sm:p-6 md:p-8 lg:p-12 border border-gray-100 hover:border-sky-200"
          >
            {/* Header Section */}
            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-6 sm:gap-8 mb-6 sm:mb-8">
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-col items-center"
              >
                {member.isAsset ? (
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={180}
                    height={180}
                    className="w-32 h-32 sm:w-40 sm:h-40 md:w-44 md:h-44 rounded-full object-cover border-4 border-sky-100 shadow-lg"
                    priority
                  />
                ) : (
                  <PlaceholderAvatar name={member.name} size="w-32 h-32 sm:w-40 sm:h-40 md:w-44 md:h-44" />
                )}
                <span className="mt-3 sm:mt-4 px-3 sm:px-4 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">Active</span>
              </motion.div>
              
              <div className="flex-1 text-center lg:text-left">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-2">{member.name}</h2>
                <p className="text-sky-600 font-semibold mb-3 sm:mb-4 text-base sm:text-lg">{member.role}</p>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-4 sm:mb-6">
                  {memberDescriptions[parseInt(id, 10)]}
                </p>
                
                {/* Contact Information */}
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
                  <a 
                    href={`https://wa.me/265${teamPhones[parseInt(id, 10)]}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 text-green-600 hover:text-green-700 transition-colors font-semibold text-sm bg-green-50 px-3 sm:px-4 py-2 rounded-lg hover:bg-green-100"
                  >
                    <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                    </svg>
                    WhatsApp: {teamPhones[parseInt(id, 10)]}
                  </a>
                  
                  {details.portfolio && (
                    <a 
                      href={details.portfolio}
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 text-sky-600 hover:text-sky-700 transition-colors font-semibold text-sm bg-sky-50 px-3 sm:px-4 py-2 rounded-lg hover:bg-sky-100"
                    >
                      <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
                      </svg>
                      View Portfolio
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Skills Section */}
            <div className="mb-6 sm:mb-8">
              <h4 className="text-lg sm:text-xl font-semibold text-gray-700 mb-3 sm:mb-4">Skills & Expertise:</h4>
              <div className="flex flex-wrap gap-2">
                {member.skills.split(',').map((skill, skillIdx) => (
                  <span key={skillIdx} className="px-2 sm:px-3 py-1 bg-gray-100 text-gray-700 text-xs sm:text-sm font-medium rounded-full border border-gray-200 hover:bg-sky-100 hover:border-sky-300 hover:text-sky-700 transition-all duration-200">
                    {skill.trim()}
                  </span>
                ))}
              </div>
            </div>

            {/* Additional Details */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
              <div className="bg-gray-50 p-4 sm:p-6 rounded-xl">
                <h5 className="font-semibold text-gray-800 mb-3">Personal Details</h5>
                <div className="space-y-2 text-sm">
                  <p><span className="font-medium">Location:</span> {details.location}</p>
                  <p><span className="font-medium">Languages:</span> {details.languages.join(', ')}</p>
                </div>
              </div>
              
              <div className="bg-gray-50 p-4 sm:p-6 rounded-xl">
                <h5 className="font-semibold text-gray-800 mb-3">Specialties</h5>
                <div className="flex flex-wrap gap-2">
                  {details.specialties.map((specialty, idx) => (
                    <span key={idx} className="px-2 sm:px-3 py-1 bg-sky-100 text-sky-700 text-xs font-medium rounded-full border border-sky-200">
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex justify-center gap-4 sm:gap-6 pt-4 sm:pt-6 border-t border-gray-100">
              <a href="#" className="text-gray-400 hover:text-sky-600 transition-colors">
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-sky-600 transition-colors">
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.746-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001 12.017.001z"/>
                </svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-sky-600 transition-colors">
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
            </div>
          </motion.div>
        </motion.div>
      </section>
    </>
  );
} 