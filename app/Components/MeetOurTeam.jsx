'use client'
import React from 'react';
import { team } from '../../assets/assets';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

// Facebook-style placeholder avatar component
const PlaceholderAvatar = ({ name, size = "w-32 h-32" }) => {
  const initials = name.split(' ').map(n => n[0]).join('').toUpperCase();
  const colors = [
    'bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-pink-500', 
    'bg-indigo-500', 'bg-red-500', 'bg-yellow-500', 'bg-teal-500'
  ];
  const colorIndex = name.length % colors.length;
  
  return (
    <div className={`${size} rounded-full ${colors[colorIndex]} flex items-center justify-center text-white font-bold text-2xl shadow-lg`}>
      {initials}
    </div>
  );
};

// Team member phone numbers
const teamPhones = {
  0: '0993698100', // Sydney
  1: '0990854388', // Edward
  2: '0991453044', // Fahad
  3: '0991640923', // Norbet
  4: '0991234567'  // Chimwemwe
};

const MeetOurTeam = () => {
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
    <section id="meet-our-team" className="w-full bg-white py-20">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-sky-600 mb-4">Meet Our Team</h2>
          <div className="w-24 h-1 bg-sky-600 mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Our talented team of experts is dedicated to delivering exceptional solutions and driving innovation in every project we undertake.
          </p>
        </motion.div>
        
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {team.map((member, idx) => (
            <motion.div 
              key={idx}
              variants={itemVariants}
              whileHover="hover"
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl p-8 flex flex-col items-center text-center transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 hover:border-sky-200"
            >
              <Link href={`/meet-our-team/${idx}`} className="block w-full" prefetch={false} tabIndex={-1} aria-label={`View details for ${member.name}`}>
                <div className="flex flex-col items-center">
                  <motion.div
                    variants={imageVariants}
                    className="relative mb-6"
                  >
                    {member.isAsset ? (
                      <Image
                        src={member.image}
                        alt={member.name}
                        width={128}
                        height={128}
                        className="w-32 h-32 rounded-full object-cover border-4 border-sky-100 group-hover:border-sky-300 transition-all duration-300 shadow-lg group-hover:shadow-xl"
                        priority={idx < 2}
                      />
                    ) : (
                      <PlaceholderAvatar name={member.name} />
                    )}
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-white flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </motion.div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-sky-600 transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-sky-600 font-semibold mb-4 text-sm">
                    {member.role}
                  </p>
                  <div className="w-full">
                    <h4 className="text-sm font-semibold text-gray-700 mb-3 text-left">Skills & Expertise:</h4>
                    <div className="flex flex-wrap gap-2 justify-start">
                      {member.skills.split(',').map((skill, skillIdx) => (
                        <motion.span 
                          key={skillIdx}
                          whileHover={{ scale: 1.05 }}
                          className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full border border-gray-200 hover:bg-sky-100 hover:border-sky-300 hover:text-sky-700 transition-all duration-200"
                        >
                          {skill.trim()}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
              <div className="mt-6 pt-6 border-t border-gray-100 w-full">
                <div className="flex justify-center">
                  <motion.a 
                    href={`https://wa.me/265${teamPhones[idx]}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 text-green-600 hover:text-green-700 transition-colors font-semibold text-sm"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                    </svg>
                    WhatsApp
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default MeetOurTeam; 