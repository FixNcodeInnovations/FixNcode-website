'use client'
import React, { useEffect, useState } from 'react'
import { assets } from '../../assets/assets'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'

const Header = () => {
  const sliderData = [
    {
      id: 1,
      title: 'Professional Business Consulting',
      subtitle: 'Custom software and digital systems for modern businesses.',
      offer: 'Web Apps | Mobile Apps | Cloud Platforms',
      description:
        'We build scalable and secure solutions that help organizations digitize operations, reduce manual work, and improve service delivery.',
      features: ['Solution Design', 'Custom Development', 'Reliable Support'],
      buttonText1: 'Read More',
      buttonText2: 'Contact us',
      imgSrc: assets.Header_1,
    },
    {
      id: 2,
      title: 'Modern Websites That Drive Results',
      subtitle: 'Conversion-focused websites with strong performance.',
      offer: 'UI/UX Design | SEO | Fast Delivery',
      description:
        'We design and launch websites that are responsive, fast, and optimized to turn visitors into paying customers.',
      features: ['SEO Ready', 'Mobile First', 'High Performance'],
      buttonText1: 'Read More',
      buttonText2: 'Contact us',
      imgSrc: assets.Header_2,
    },
    {
      id: 3,
      title: 'Expert Hardware Repair & IT Support',
      subtitle: 'Professional diagnostics and repair for critical devices.',
      offer: 'Diagnostics | Upgrades | Fast Turnaround',
      description:
        'Our technicians deliver dependable repair services and preventive maintenance to keep your systems stable and productive.',
      features: ['Certified Team', 'Quick Turnaround', 'Warranty Support'],
      buttonText1: 'Read More',
      buttonText2: 'Contact us',
      imgSrc: assets.Header_3,
    },
  ]

  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderData.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [sliderData.length])

  const handleSlideChange = (index) => {
    setCurrentSlide(index)
  }

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact')
    if (contactSection) {
      contactSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }
  }

  return (
    <section id="top" className="relative mt-20 sm:mt-24 w-full px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-2xl bg-[#2f5779] min-h-[230px] md:min-h-[280px] border border-white/40">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
              className="relative z-10 flex min-h-[230px] md:min-h-[280px] flex-col lg:flex-row items-stretch"
            >
              <div className="absolute inset-0 bg-[#19324b]/80" />

              <div className="relative z-20 flex-[1.1] flex items-center px-5 py-8 sm:px-8 lg:px-10">
                <div className="max-w-md text-white">
                  <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.1 }}
                    className="mb-2 text-[10px] sm:text-xs font-medium tracking-[0.2em] uppercase text-sky-100/80"
                  >
                    Crafting Tomorrow's Living Spaces
                  </motion.p>

                  <motion.h1
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.2 }}
                    className="text-2xl sm:text-3xl lg:text-[2.15rem] font-semibold leading-tight tracking-tight"
                  >
                    Set New Standards
                    <span className="block font-light italic text-sky-100">in Modern Home</span>
                    <span className="block">Construction</span>
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.3 }}
                    className="mt-3 text-xs sm:text-sm text-slate-100/90 max-w-sm"
                  >
                    {sliderData[currentSlide].subtitle}
                  </motion.p>

                  <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.35 }}
                    className="mt-2 text-[11px] sm:text-xs font-medium text-sky-200"
                  >
                    {sliderData[currentSlide].offer}
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.45 }}
                    className="mt-5 flex flex-col sm:flex-row gap-2"
                  >
                    <button
                      onClick={scrollToContact}
                      className="px-5 py-2 rounded-full bg-white text-slate-700 text-xs sm:text-sm font-semibold hover:bg-slate-100 transition-colors"
                    >
                      View Services
                    </button>
                    <button
                      onClick={scrollToContact}
                      className="px-5 py-2 rounded-full bg-blue-500 text-white text-xs sm:text-sm font-semibold hover:bg-blue-600 transition-colors"
                    >
                      Get a Quote
                    </button>
                  </motion.div>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative z-10 flex-1 min-h-[210px] lg:min-h-full"
              >
                <Image
                  src={sliderData[currentSlide].imgSrc}
                  alt={sliderData[currentSlide].title}
                  fill
                  priority={currentSlide === 0}
                  className="object-cover object-center lg:object-right"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-black/10" />
              </motion.div>
            </motion.div>
          </AnimatePresence>

          <div className="absolute left-6 sm:left-8 lg:left-10 bottom-4 flex gap-2 z-30">
            {sliderData.map((slide, index) => (
              <button
                key={slide.id}
                onClick={() => handleSlideChange(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentSlide === index ? 'w-7 bg-white' : 'w-2 bg-white/55 hover:bg-white/80'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Header