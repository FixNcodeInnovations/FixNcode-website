"use client";

import React from 'react';
import { team } from '../../assets/assets';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from "motion/react";

const PlaceholderAvatar = ({ name, size = "w-40 h-40" }) => {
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

const MeetOurTeam = () => (
  <section className="min-h-screen w-full bg-white py-16 px-2 overflow-hidden">
    <div className="max-w-7xl mx-auto">
      <motion.h1 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-bold text-center text-sky-700 mb-12"
      >
        Meet Our Team
      </motion.h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {team.map((member, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
          >
            <Link href={`/meet-our-team/${idx}`} className="group" prefetch={false}>
              <div className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 p-8 md:p-12 flex flex-col items-center border border-gray-100 hover:border-sky-200 cursor-pointer group-hover:scale-[1.02]">
                <div className="flex-shrink-0 flex flex-col items-center">
                  {member.isAsset ? (
                    <Image
                      src={member.image}
                      alt={member.name}
                      width={180}
                      height={180}
                      className="w-44 h-44 rounded-full object-cover border-4 border-sky-100 shadow-lg mb-4"
                      priority={idx < 2}
                    />
                  ) : (
                    <PlaceholderAvatar name={member.name} size="w-44 h-44" />
                  )}
                  <span className="mt-2 px-4 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">Active</span>
                </div>
                <div className="flex-1 flex flex-col items-center text-center">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">{member.name}</h2>
                  <p className="text-sky-600 font-semibold mb-4 text-lg">{member.role}</p>
                  <div className="mb-4">
                    <h4 className="text-base font-semibold text-gray-700 mb-2">Skills & Expertise:</h4>
                    <div className="flex flex-wrap gap-2 justify-center">
                      {member.skills.split(',').map((skill, skillIdx) => (
                        <span key={skillIdx} className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full border border-gray-200 hover:bg-sky-100 hover:border-sky-300 hover:text-sky-700 transition-all duration-200">
                          {skill.trim()}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default MeetOurTeam;